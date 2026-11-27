import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import {
  Camera,
  ImagePlus,
  LoaderCircle,
  UploadCloud,
} from "lucide-react";

import { enviarFotoProfissional } from "../api/upload.api";
import type { CadastroProfissionalFormData } from "../schemas/cadastro-profissional.schema";

const TAMANHO_MAXIMO = 2 * 1024 * 1024;

const TIPOS_PERMITIDOS = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

export function FotoProfissionalUpload() {
  const inputRef = useRef<HTMLInputElement>(null);
  const uploadEmAndamento = useRef(false);

  const { control, setValue, formState } =
    useFormContext<CadastroProfissionalFormData>();

  const fotoUrl = useWatch({
    control,
    name: "fotoUrl",
  });

  const [arrastando, setArrastando] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const [previewLocal, setPreviewLocal] = useState<string | null>(
    null
  );

  useEffect(() => {
    return () => {
      if (previewLocal) {
        URL.revokeObjectURL(previewLocal);
      }
    };
  }, [previewLocal]);

  async function processarArquivo(arquivo?: File) {
    if (!arquivo || uploadEmAndamento.current) return;

    setErro(null);

    if (!TIPOS_PERMITIDOS.includes(arquivo.type)) {
      setErro("Selecione uma imagem JPG, PNG ou WebP.");
      return;
    }

    if (arquivo.size === 0 || arquivo.size > TAMANHO_MAXIMO) {
      setErro("A imagem deve ter até 2 MB e não pode estar vazia.");
      return;
    }

    uploadEmAndamento.current = true;
    setEnviando(true);

    const urlTemporaria = URL.createObjectURL(arquivo);
    setPreviewLocal(urlTemporaria);

    try {
      const url = await enviarFotoProfissional(arquivo);

      setValue("fotoUrl", url, {
        shouldDirty: true,
        shouldValidate: true,
      });

      setPreviewLocal(null);
    } catch (error) {
      setPreviewLocal(null);

      setErro(
        error instanceof Error
          ? error.message
          : "Não foi possível enviar a imagem."
      );
    } finally {
      uploadEmAndamento.current = false;
      setEnviando(false);

      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  }

  function selecionarArquivo(evento: ChangeEvent<HTMLInputElement>) {
    void processarArquivo(evento.target.files?.[0]);
  }

  function soltarArquivo(evento: DragEvent<HTMLDivElement>) {
    evento.preventDefault();
    setArrastando(false);

    void processarArquivo(evento.dataTransfer.files?.[0]);
  }

  const imagemExibida = previewLocal || fotoUrl;

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-achaqui-text">
        Foto profissional
      </label>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={selecionarArquivo}
        className="sr-only"
        aria-label="Selecionar foto profissional"
        disabled={enviando || formState.isSubmitting}
      />

      <div
        onDragOver={(evento) => {
          evento.preventDefault();
          if (!enviando) setArrastando(true);
        }}
        onDragLeave={(evento) => {
          evento.preventDefault();
          setArrastando(false);
        }}
        onDrop={soltarArquivo}
        className={`rounded-2xl border-2 border-dashed p-6 text-center transition ${
          arrastando
            ? "border-achaqui-green bg-[#E8F0EA]"
            : "border-achaqui-border bg-white"
        }`}
      >
        {imagemExibida ? (
          <div className="flex flex-col items-center gap-3">
            <img
              src={imagemExibida}
              alt="Prévia da foto profissional"
              className="h-28 w-28 rounded-full border border-achaqui-border object-cover"
            />

            {enviando ? (
              <div
                role="status"
                className="flex items-center gap-2 text-sm text-achaqui-muted"
              >
                <LoaderCircle
                  size={17}
                  className="animate-spin"
                />
                Enviando imagem...
              </div>
            ) : (
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                disabled={formState.isSubmitting}
                className="inline-flex items-center gap-2 text-sm font-semibold text-achaqui-green hover:underline disabled:opacity-50"
              >
                <Camera size={17} />
                Alterar foto
              </button>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <div className="rounded-full bg-achaqui-cream p-3 text-achaqui-green">
              <ImagePlus size={24} />
            </div>

            <p className="text-sm font-medium text-achaqui-text">
              Arraste sua imagem até aqui
            </p>

            <p className="text-xs text-achaqui-muted">
              ou selecione uma imagem do computador
            </p>

            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={enviando || formState.isSubmitting}
              className="inline-flex items-center gap-2 rounded-xl bg-achaqui-green px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-achaqui-dark disabled:opacity-50"
            >
              {enviando ? (
                <LoaderCircle
                  size={17}
                  className="animate-spin"
                />
              ) : (
                <UploadCloud size={17} />
              )}

              {enviando ? "Enviando..." : "Selecionar imagem"}
            </button>
          </div>
        )}
      </div>

      <p className="text-xs text-achaqui-muted">
        Formatos aceitos: JPG, PNG e WebP. Tamanho máximo: 2 MB.
      </p>

      {erro && (
        <p
          role="alert"
          className="text-sm text-red-600"
        >
          {erro}
        </p>
      )}

      {formState.errors.fotoUrl && (
        <p role="alert" className="text-sm text-red-600">
          {formState.errors.fotoUrl.message}
        </p>
      )}
    </div>
  );
}
