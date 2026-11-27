
import { z } from "zod";

export const cadastroProfissionalSchema = z.object({
  nomeProfissional: z
    .string()
    .trim()
    .min(3, "O nome deve ter pelo menos 3 caracteres.")
    .max(100, "O nome deve ter no máximo 100 caracteres."),

  descricao: z
    .string()
    .trim()
    .min(10, "A descrição deve ter pelo menos 10 caracteres.")
    .max(1000, "A descrição deve ter no máximo 1000 caracteres."),

  whatsapp: z
    .string()
    .trim()
    .min(10, "Informe um WhatsApp válido.")
    .max(15, "O WhatsApp deve ter no máximo 15 caracteres."),

  bairro: z
    .string()
    .trim()
    .min(2, "Informe seu bairro.")
    .max(100, "O bairro deve ter no máximo 100 caracteres."),

  fotoUrl: z
    .union([
      z.url("Informe uma URL válida."),
      z.literal(""),
    ])
    .optional(),

  experiencia: z
    .string()
    .trim()
    .max(500, "A experiência deve ter no máximo 500 caracteres.")
    .optional(),

  categoriaIds: z
    .array(z.uuid())
    .min(1, "Selecione pelo menos uma categoria.")
    .refine((ids) => new Set(ids).size === ids.length, {
      message: "Não é permitido repetir categorias.",
    }),
});

export type CadastroProfissionalFormData = z.infer<
  typeof cadastroProfissionalSchema
>;
