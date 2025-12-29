export function decideDifficulty(proficiency) {
    if (proficiency === "beginner") {
        return { difficultyCode: 101, difficultyLabel: "easy" };
    }

    if (proficiency === "moderate" || proficiency === "advanced") {
        return { difficultyCode: 99, difficultyLabel: "hard" };
    }

    throw new Error("Invalid proficiency value");
}
