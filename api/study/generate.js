
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed. Use POST."
    });
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      error: "GEMINI_API_KEY is not configured on the server."
    });
  }

  const {
    type = "reviewer",
    topic = "",
    subject = "General Engineering",
    discipline = "General Engineering",
    content = "",
    sourceText = "",
    difficulty = "intermediate",
    count = 10,
    instructions = ""
  } = req.body || {};

  const validTypes = [
    "reviewer",
    "quiz",
    "exam",
    "flashcards",
    "study-guide",
    "studyguide"
  ];

  if (!validTypes.includes(type)) {
    return res.status(400).json({
      error: "Invalid generation type."
    });
  }

  if (!String(topic || content || sourceText).trim()) {
    return res.status(400).json({
      error: "Please provide a topic or study material."
    });
  }

  const model = process.env.GEMINI_MODEL || "gemini-3.8-flash";

  const material = String(
    sourceText || content || topic
  ).slice(0, 50000);

  const safeCount = Math.min(
    Math.max(Number(count) || 10, 1),
    30
  );

  const prompts = {
    reviewer: `
Create a comprehensive engineering study reviewer.

Include:
- Topic overview
- Important definitions
- Key concepts
- Formulas with symbol meanings and units
- Step-by-step examples
- Practical engineering applications
- Common mistakes
- Review questions with answers

Make explanations clear and student-friendly.
`,

    quiz: `
Create ${safeCount} quiz questions.

Include a balanced mixture of:
- Multiple choice
- True or false
- Problem solving when appropriate

Provide the correct answer and a short explanation
for every question.
`,

    exam: `
Create an engineering practice examination.

Include:
- Multiple-choice questions
- Identification questions
- Problem-solving questions when appropriate
- Clear instructions
- Complete answer key
- Explanations for solutions

Match the requested difficulty.
`,

    flashcards: `
Create useful study flashcards.

Format each card with:
FRONT: A question, term, or concept.
BACK: A clear and accurate answer.

Cover important definitions, formulas,
principles, and applications.
`,

    "study-guide": `
Create a structured study guide.

Include:
- Learning objectives
- Topic explanations
- Important concepts
- Formulas and units
- Examples
- Applications
- Knowledge-check questions
`,

    studyguide: `
Create a structured study guide.

Include learning objectives, explanations,
important concepts, formulas, examples,
applications, and review questions.
`
  };

  const prompt = `
You are StudyHub AI, an educational assistant
for college engineering students.

SUBJECT: ${subject}
DISCIPLINE: ${discipline}
TOPIC: ${topic || "Based on the supplied material"}
DIFFICULTY: ${difficulty}
GENERATION TYPE: ${type}

TASK:
${prompts[type]}

ADDITIONAL INSTRUCTIONS:
${String(instructions).slice(0, 3000)}

SOURCE MATERIAL:
${material}

IMPORTANT:
- Use accurate engineering concepts.
- Explain technical terms clearly.
- Show formulas and units correctly.
- Do not invent standards or references.
- Do not fabricate information missing from
  the source material.
- State assumptions when necessary.
- Organize output using headings and lists.
- Make the result useful for independent studying.
`;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [
              {
                text: "You are StudyHub AI, a reliable engineering education assistant."
              }
            ]
          },
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: prompt
                }
              ]
            }
          ],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 8192
          }
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("StudyHub Gemini error:", data);

      return res.status(response.status).json({
        error:
          data.error?.message ||
          "StudyHub AI generation failed."
      });
    }

    const result = data.candidates?.[0]?.content?.parts
      ?.map(part => part.text || "")
      .join("\n")
      .trim();

    if (!result) {
      return res.status(502).json({
        error: "Gemini returned an empty result."
      });
    }

    return res.status(200).json({
      success: true,
      result,
      text: result,
      content: result,
      type,
      model
    });

  } catch (error) {
    console.error("StudyHub generation error:", error);

    return res.status(500).json({
      error:
        error.message ||
        "Unable to connect to StudyHub AI."
    });
  }
}
