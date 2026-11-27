import axios from "axios";

import { api } from "../../../lib/axios";

const TAMANHO_MAXIMO = 2 * 1024 * 1024;

const TIPOS_PERMITIDOS = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

interface AssinaturaUploadResponse {
  mensagem: string;
  signature: string;
  timestamp: number;
  uploadPreset: string;
  publicId: string;
  cloudName: string;
  apiKey: string;
}

interface CloudinaryUploadResponse {
  secure_url: string;
  public_id: string;
  resource_type: string;
}

export async function enviarFotoProfissional(
  arquivo: File
): Promise<string> {
  if (!TIPOS_PERMITIDOS.includes(arquivo.type)) {
    throw new Error(
      "Formato inválido. Utilize JPG, PNG ou WebP."
    );
  }

  if (arquivo.size > TAMANHO_MAXIMO) {
    throw new Error(
      "A imagem deve ter no máximo 2 MB."
    );
  }

  if (arquivo.size === 0) {
    throw new Error("O arquivo selecionado está vazio.");
  }

  const { data: assinatura } =
    await api.post<AssinaturaUploadResponse>(
      "/uploads/assinatura"
    );

  const formData = new FormData();

  formData.append("file", arquivo);
  formData.append("api_key", assinatura.apiKey);
  formData.append(
    "timestamp",
    String(assinatura.timestamp)
  );
  formData.append("signature", assinatura.signature);
  formData.append(
    "upload_preset",
    assinatura.uploadPreset
  );
  formData.append("public_id", assinatura.publicId);

  const { data: resultado } =
    await axios.post<CloudinaryUploadResponse>(
      `https://api.cloudinary.com/v1_1/${encodeURIComponent(
        assinatura.cloudName
      )}/image/upload`,
      formData,
      {
        timeout: 60000,
      }
    );

  if (
    resultado.resource_type !== "image" ||
    !resultado.secure_url.startsWith("https://")
  ) {
    throw new Error(
      "O Cloudinary retornou uma resposta inválida."
    );
  }

  return resultado.secure_url;
}
