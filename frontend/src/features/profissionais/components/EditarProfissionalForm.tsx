
import { FormProvider } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { LoaderCircle } from "lucide-react";

import { useEditarProfissional } from "../hooks/useEditarProfissional";
import { InformacoesProfissionais } from "./InformacoesProfissionais";
import { ContatoProfissional } from "./ContatoProfissional";
import { SelecaoCategorias } from "./SelecaoCategorias";

export function EditarProfissionalForm() {
  const navigate = useNavigate();

  const {
    form,
    carregando,
    erroCarregamento,
    erroAtualizacao,
    onSubmit,
  } = useEditarProfissional();

  if (carregando) {
    return (
      <div
        role="status"
        className="flex items-center justify-center gap-3 py-12 text-achaqui-muted"
      >
        <LoaderCircle size={20} className="animate-spin" />
        Carregando informações profissionais...
      </div>
    );
  }

  if (erroCarregamento) {
    return (
      <div className="space-y-5 py-6 text-center">
        <p role="alert" className="text-sm text-red-700">
          {erroCarregamento}
        </p>

        <Link
          to="/meu-perfil"
          className="inline-flex rounded-xl bg-achaqui-green px-6 py-3 text-sm font-semibold text-white transition hover:bg-achaqui-dark"
        >
          Voltar para minha conta
        </Link>
      </div>
    );
  }

  return (
    <FormProvider {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-8"
      >
        <InformacoesProfissionais />

        <div className="border-t border-achaqui-border pt-8">
          <ContatoProfissional />
        </div>

        <div className="border-t border-achaqui-border pt-8">
          <SelecaoCategorias />
        </div>

        {erroAtualizacao && (
          <p
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            {erroAtualizacao}
          </p>
        )}

        <div className="flex flex-col-reverse gap-3 border-t border-achaqui-border pt-6 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => navigate("/meu-perfil")}
            disabled={form.formState.isSubmitting}
            className="rounded-xl border border-achaqui-border px-6 py-3 text-sm font-semibold text-achaqui-text transition hover:bg-achaqui-cream disabled:opacity-60"
          >
            Cancelar
          </button>

          <button
            type="submit"
            disabled={form.formState.isSubmitting}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-achaqui-green px-6 py-3 text-sm font-semibold text-white transition hover:bg-achaqui-dark disabled:cursor-not-allowed disabled:opacity-60"
          >
            {form.formState.isSubmitting && (
              <LoaderCircle
                size={16}
                className="animate-spin"
              />
            )}

            {form.formState.isSubmitting
              ? "Salvando alterações..."
              : "Salvar alterações"}
          </button>
        </div>
      </form>
    </FormProvider>
  );
}
