import Document from "../models/Document.js";

import { extractPdfPages } from "../services/documents/pdf.service.js";
import { extractTopics } from "../services/ai/groq.service.js";

const saveDocument = async ({
  title,
  originalName,
  inputType,
  totalPages,
  pageTexts,
}) => {
  const topics = await extractTopics(pageTexts);

  if (!topics.length) {
    throw new Error("No verifiable topics found in the material");
  }

  const document = await Document.create({
    title,
    originalName,
    inputType,
    totalPages,
    pageTexts,
    topics,
  });

  return document;
};

export const uploadPdf = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a PDF file",
      });
    }

    const extracted = await extractPdfPages(req.file.buffer);

    const title =
      req.body.title || req.file.originalname.replace(/\.pdf$/i, "");

    const document = await saveDocument({
      title,
      originalName: req.file.originalname,
      inputType: "pdf",
      totalPages: extracted.totalPages,
      pageTexts: extracted.pageTexts,
    });

    res.status(201).json({
      success: true,
      message: "Document processed successfully",
      document,
    });
  } catch (error) {
    next(error);
  }
};

export const createTextDocument = async (req, res, next) => {
  try {
    const { title, text } = req.body;

    if (!title?.trim() || !text?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Title and study notes are required",
      });
    }

    if (text.length > 500000) {
      return res.status(413).json({
        success: false,
        message: "Text exceeds the 500,000 character limit",
      });
    }

    const document = await saveDocument({
      title,
      originalName: title,
      inputType: "text",
      totalPages: 1,
      pageTexts: [
        {
          pageNumber: 1,
          text,
        },
      ],
    });

    res.status(201).json({
      success: true,
      message: "Study notes processed successfully",
      document,
    });
  } catch (error) {
    next(error);
  }
};

export const getDocuments = async (req, res, next) => {
  try {
    const documents = await Document.find()
      .select("-pageTexts")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: documents.length,
      documents,
    });
  } catch (error) {
    next(error);
  }
};

export const getDocumentById = async (req, res, next) => {
  try {
    const document = await Document.findById(req.params.id);

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found",
      });
    }

    res.json({
      success: true,
      document,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteDocument = async (req, res, next) => {
  try {
    const document = await Document.findByIdAndDelete(req.params.id);

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found",
      });
    }

    res.json({
      success: true,
      message: "Document deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
