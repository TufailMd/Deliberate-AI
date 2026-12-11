import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";

export const extractPdfPages = async (buffer) => {
  const loadingTask = getDocument({
    data: new Uint8Array(buffer),
    useSystemFonts: true,
    isEvalSupported: false,
  });

  const pdfDocument = await loadingTask.promise;
  const pageTexts = [];

  try {
    for (let pageNumber = 1; pageNumber <= pdfDocument.numPages; pageNumber++) {
      const page = await pdfDocument.getPage(pageNumber);
      const content = await page.getTextContent();

      const lines = [];
      let currentLine = "";
      let lastY = null;

      for (const item of content.items) {
        if (!item.str) continue;

        const currentY = item.transform?.[5];

        if (
          lastY !== null &&
          currentY !== undefined &&
          Math.abs(lastY - currentY) > 3
        ) {
          lines.push(currentLine.trim());
          currentLine = "";
        }

        currentLine += item.str + " ";
        lastY = currentY;
      }

      if (currentLine.trim()) {
        lines.push(currentLine.trim());
      }

      pageTexts.push({
        pageNumber,
        text: lines.join("\n"),
      });

      page.cleanup();
    }

    const fullText = pageTexts.map((page) => page.text).join("\n\n");

    if (!fullText.trim()) {
      throw new Error("No selectable text found. This PDF may require OCR.");
    }

    return {
      totalPages: pdfDocument.numPages,
      pageTexts,
      fullText,
    };
  } finally {
    await pdfDocument.destroy();
  }
};
