import z from "zod";

export const SoftSkillItemSchema = z.object({
    titulo: z.string().min(1, "El título es requerido"),
    descripcion: z.string().min(1, "La descripción es requerida.")
});

export const TechSkillItemSchema = z.object({
    titulo: z.string().min(1, "El título es requerido"),
    items: z.array(z.string()),
});

export const SoftSkillSchema = z.array(SoftSkillItemSchema);
export type SoftSkillItem = z.infer<typeof SoftSkillItemSchema>;

export const TechSkillSchema = z.array(TechSkillItemSchema);
export type TechSkillItem = z.infer<typeof TechSkillItemSchema>;