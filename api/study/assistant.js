
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed."
    });
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      error: "GEMINI_API_KEY is not configured."
    });
  }

  const {
    question = "",
    context = "",
    discipline = "General Engineering"
  } = req.body || {};

  if (typeof question !== "string" || !question.trim()) {
    return res.status(400).json({
      error: "Please enter your question."
    });
  }

  if (question.length > 5000) {
    return res.status(400).json({
      error: "Question must not exceed 5,000 characters."
    });
  }

  const model = process.env.GEMINI_MODEL || "gemini-3.8-flash";

  const prompt = `
You are Engineering AI, an intelligent educational assistant
for college engineering students.

DISCIPLINE: ${discipline}

YOUR ROLE:
- Teach engineering concepts clearly and accurately.
- Explain difficult topics in beginner-friendly language.
- Solve engineering and mathematical problems step by step.
- Show formulas, substitutions, calculations, and units.
- Explain the reasoning behind each solution.
- Provide practical engineering applications.
- Help with assignments, projects, research, and reviewers.
- Assist students across different engineering disciplines.

RESPONSE GUIDELINES:
1. Give direct answers to the student's question.
2. Organize longer answers using headings.
3. Explain technical terms when necessary.
4. Show complete calculations when solving problems.
5. Never invent engineering standards or references.
6. Clearly state assumptions and limitations.
7. For safety-critical designs, recommend review by a qualified engineer.
8. Use examples whenever they help understanding.

STUDENT QUESTION:
${question.trim()}

ADDITIONAL CONTEXT:
${String(context).slice(0, 12000)}
`;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{
              text: "You are Engineering AI, a reliable educational engineering assistant."
            }]
          },
          contents: [{
            role: "user",
            parts: [{
              text: prompt
            }]
          }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 4096
          }]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API error:", data);

      return res.status(response.status).json({
        error: data.error?.message || "Gemini API request failed."
      });
    }

    const answer = data.candidates?.[0]?.content?.parts
      ?.map(part => part.text || "")
      .join("\n")
      .trim();

    if (!answer) {
      return res.status(502).json({
        error: "Gemini did not return an answer. Please try again."
      });
    }

    return res.status(200).json({
      answer
    });

  } catch (error) {
    console.error("Engineering AI error:", error);

    return res.status(500).json({
      error: error.message || "Unable to connect to Engineering AI."
    });
  }
}
