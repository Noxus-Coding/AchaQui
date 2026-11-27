import { randomUUID } from "node:crypto";

import { cloudinary } from "../../lib/cloudinary.js";

const UPLOAD_PRESET = "achaqui_perfil_profissional";

export function gerarAssinaturaUpload(usuarioId: string) {
  const timestamp = Math.floor(Date.now() / 1000);

  const publicId = `${usuarioId}/${randomUUID()}`;

  const parametros = {
    timestamp,
    upload_preset: UPLOAD_PRESET,
    public_id: publicId,
  };

  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;

  if (!apiSecret || !cloudName || !apiKey) {
    throw new Error(
      "Credenciais do Cloudinary não configuradas."
    );
  }

  const signature = cloudinary.utils.api_sign_request(
    parametros,
    apiSecret
  );

  return {
    signature,
    timestamp,
    uploadPreset: UPLOAD_PRESET,
    publicId,
    cloudName,
    apiKey,
  };
}
