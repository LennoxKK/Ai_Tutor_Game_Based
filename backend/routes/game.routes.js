import express from "express";
import { generateGame } from "../services/llm.service.js";
import { decideDifficulty } from "../services/difficulty.service.js";
import { validateGenerateRequest } from "../validators/game.validator.js";

const router = express.Router();

/**
 * Generate NEW dynamic game
 */
router.post("/generate", async (req, res) => {
    try {
        validateGenerateRequest(req.body);

        const { subject, proficiency } = req.body;

        const { difficultyCode, difficultyLabel } =
            decideDifficulty(proficiency);

        const game = await generateGame(subject, difficultyCode);

        return res.json({
            subject,
            proficiency: difficultyLabel,
            difficultyCode,
            game
        });

    } catch (err) {
        console.error(err.message);
        res.status(400).json({ error: err.message });
    }
});

/**
 * Submit game result → get NEXT difficulty
 */
router.post("/result", (req, res) => {
    const { score, mistakes } = req.body;

    if (score === undefined || mistakes === undefined) {
        return res.status(400).json({ error: "Missing score or mistakes" });
    }

    const next =
        score >= 70 && mistakes <= 1
            ? { proficiency: "hard", difficultyCode: 99 }
            : { proficiency: "easy", difficultyCode: 101 };

    return res.json(next);
});

export default router;
