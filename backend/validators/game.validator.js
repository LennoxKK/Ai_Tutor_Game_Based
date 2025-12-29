export function validateGenerateRequest(body) {
    const { subject, proficiency } = body;

    if (!subject || typeof subject !== "string") {
        throw new Error("Invalid or missing subject");
    }

    const valid = ["beginner", "moderate", "advanced"];
    if (!valid.includes(proficiency)) {
        throw new Error("Invalid proficiency");
    }
}
