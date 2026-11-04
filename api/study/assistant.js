
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      error: "Method not allowed. Use POST."
    });
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    console.error("GEMINI_API_KEY is missing.");

    return res.status(500).json({
      success: false,
      error: "GEMINI_API_KEY is not configured in Vercel."
    });
  }

  try {
    const body =
      typeof req.body === "string"
        ? JSON.parse(req.body)
        : req.body || {};

    const {
      question = "",
      context = "",
      discipline = "General Engineering",
      subject = ""
    } = body;

    if (
      typeof question !== "string" ||
      !question.trim()
    ) {
      return res.status(400).json({
        success: false,
        error: "Please enter a question."
      });
    }

    if (question.length > 5000) {
      return res.status(400).json({
        success: false,
        error: "Your question is too long. Maximum is 5,000 characters."
      });
    }

    const model =
      process.env.GEMINI_MODEL || "gemini-3.8-flash";

    const prompt = `
STUDENT QUESTION:
${question.trim()}

SUBJECT:
${String(subject || discipline).slice(0, 300)}

DISCIPLINE:
${String(discipline).slice(0, 300)}

OPTIONAL SOURCE CONTEXT:
${String(context || "").slice(0, 12000)}

Provide a clear, accurate, student-friendly answer.

Follow these guidelines:
- Explain concepts step by step.
- Define technical terms in simple language.
- Show formulas and explain every symbol.
- Include correct units in calculations.
- Give practical engineering examples when useful.
- Use headings and organized lists.
- State assumptions when information is incomplete.
- Never invent facts, standards, or references.
- Distinguish estimates from verified results.
- Never claim to be a licensed engineer.
- For safety-critical engineering decisions,
  recommend review by a qualified professional.
`;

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
                text: "You are StudyHub AI, a reliable educational assistant for college engineering students. Your goal is to help students understand engineering subjects through accurate, clear, and organized explanations."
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
            }],
          generationConfig: {
            maxOutputTokens: 8192
          }
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API error:", {
        status: response.status,
        details: data
      });

      return res.status(502).json({
        success: false,
        error:
          data.error?.message ||
          "Gemini could not process your request."
      });
    }

    const answer = (
      data.candidates?.[0]?.content?.parts || []
    )
      .map(part => part.text || "")
      .join("\n")
      .trim();

    if (!answer) {
      console.error(
        "Gemini returned no text:",
        data
      );

      return res.status(502).json({
        success: false,
        error: "Gemini returned an empty response. Please try again."
      });
    }

    return res.status(200).json({
      success: true,
      answer,
      result: answer,
      text: answer,
      model
    });

  } catch (error) {
    console.error("StudyHub Assistant API error:", error);

    return res.status(500).json({
      success: false,
      error:
        error.message ||
        "An unexpected error occurred in StudyHub AI."
    });
  }
}
