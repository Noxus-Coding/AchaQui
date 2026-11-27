import type { Request, Response } from "express";

import { gerarAssinaturaUpload } from "./uploads.service.js";

export async function gerarAssinaturaUploadController(
  _req: Request,
  res: Response
) {
  try {
    const usuarioId = res.locals.usuarioId as string | undefined;

    if (!usuarioId) {
      return res.status(401).json({
        mensagem: "Usuário não autenticado.",
      });
    }

    const assinatura = gerarAssinaturaUpload(usuarioId);

    return res.status(200).json({
      mensagem: "Assinatura de upload gerada com sucesso.",
      ...assinatura,
    });
  } catch (error) {
    console.error(
      "Erro ao gerar assinatura de upload:",
      error
    );

    return res.status(500).json({
      mensagem: "Não foi possível autorizar o upload da imagem.",
    });
  }
}
