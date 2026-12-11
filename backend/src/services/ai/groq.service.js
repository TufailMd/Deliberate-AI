import Groq from "groq-sdk";
import { z } from "zod";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const TopicSchema = z.object({
  topics: z.array(
    z.object({
      name: z.string().min(1),
      description: z.string(),
      sourcePages: z.array(z.number().int().positive()),
      evidence: z.string(),
    }),
  ),
});

export const extractTopics = async (pageTexts) => {
  if (!process.env.GROQ_API_KEY) {
    throw new Error("Groq API key is not configured");
  }

  const content = pageTexts
    .map((page) => `PAGE ${page.pageNumber}:\n${page.text}`)
    .join("\n\n");

  const completion = await groq.chat.completions.create({
    model: process.env.GROQ_MODEL,
    temperature: 0.1,
    response_format: {
      type: "json_object",
    },
    messages: [
      {
        role: "system",
        content: `
You are a study material topic extraction engine.

Use ONLY the supplied document.

Tasks:
1. Identify distinct educational topics.
2. Write short descriptions based only on the material.
3. Include actual source page numbers.
4. Provide a short exact evidence quote from the source.
5. Never invent topics, page numbers or evidence.
6. If the material is insufficient, return fewer topics.

Return valid JSON:
{
  "topics": [
    {
      "name": "Topic name",
      "description": "Description",
      "sourcePages": [1],
      "evidence": "Exact source quote"
    }
  ]
}
`,
      },
      {
        role: "user",
        content: content.slice(0, 50000),
      },
    ],
  });

  const raw = completion.choices[0]?.message?.content;

  if (!raw) {
    throw new Error("Groq returned an empty response");
  }

  const parsed = TopicSchema.parse(JSON.parse(raw));

  // Never accept invented page numbers or evidence.
  const validTopics = parsed.topics.filter((topic) => {
    const validPages = topic.sourcePages.every((page) =>
      pageTexts.some((p) => p.pageNumber === page),
    );

    const sourceText = pageTexts
      .filter((p) => topic.sourcePages.includes(p.pageNumber))
      .map((p) => p.text)
      .join("\n");

    return (
      validPages &&
      topic.evidence.length > 0 &&
      sourceText.toLowerCase().includes(topic.evidence.toLowerCase())
    );
  });

  return validTopics;
};
