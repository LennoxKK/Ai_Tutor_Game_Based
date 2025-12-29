import axios from "axios";

export async function generateGame(subject, difficultyCode) {
    const difficultyText =
        difficultyCode === 99 ? "HARD" : "EASY";

    const prompt = `
Generate a STORY-BASED INTERACTIVE GAME.

Subject: ${subject}
Difficulty: ${difficultyText}

Rules:
- This must be a GAME (not a tutorial)
- Use a unique storyline
- Player makes decisions
- No explanations or teaching
- Do NOT repeat previous games
- Output STRICT JSON only

JSON format:
{
  "title": "",
  "storyline": "",
  "objectives": [],
  "playerActions": [],
  "rules": {},
  "scoring": {}
}
`;

    try {
        const response = await axios.post(
            "https://api.openai.com/v1/responses",
            {
                model: "gpt-4.1-mini",
                input: prompt,
                temperature: 0.8
            },
            {
                headers: {
                    "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
                    "Content-Type": "application/json"
                }
            }
        );

        const output = response.data.output_text;

        return JSON.parse(output);

    } catch (err) {
        if (err.response?.status === 429) {
            console.error("⚠ OpenAI rate limited");
            throw new Error("AI rate limit reached. Try again shortly.");
        }

        console.error("LLM ERROR:", err.response?.data || err.message);
        throw new Error("AI generation failed");
    }
}
