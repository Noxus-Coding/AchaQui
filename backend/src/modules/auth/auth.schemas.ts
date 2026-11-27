
import { z } from "zod";

export const registerSchema = z.object({
  nome: z.string().trim().min(3, "Nome deve ter pelo menos 3 caracteres"),
  email: z.email("E-mail inválido").trim().toLowerCase(),
  senha: z.string().min(8, "Senha deve ter pelo menos 8 caracteres"),
});

export type RegisterDTO = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  email: z.email().trim().toLowerCase(),
  senha: z.string().min(1, "Senha obrigatória"),
});

export type LoginDTO = z.infer<typeof loginSchema>;

export const atualizarUsuarioSchema = z
  .object({
    nome: z
      .string()
      .trim()
      .min(3, "Nome deve ter pelo menos 3 caracteres")
      .max(120, "Nome deve ter no máximo 120 caracteres")
      .optional(),

    email: z
      .email("Informe um e-mail válido")
      .trim()
      .toLowerCase()
      .optional(),

    whatsapp: z
      .string()
      .trim()
      .regex(
        /^\d{10,11}$/,
        "Informe um WhatsApp com DDD, contendo 10 ou 11 dígitos"
      )
      .nullable()
      .optional(),

    cidade: z
      .string()
      .trim()
      .min(2, "Informe uma cidade válida")
      .max(100, "Cidade deve ter no máximo 100 caracteres")
      .nullable()
      .optional(),
  })
  .refine(
    (dados) => Object.keys(dados).length > 0,
    "Informe pelo menos um campo para atualizar"
  );

export type AtualizarUsuarioDTO = z.infer<typeof atualizarUsuarioSchema>;
