
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  LoaderCircle,
} from "lucide-react";

import { useMeuPerfilProfissional } from "../../profissionais/hooks/useMeuPerfilProfissional";

export function PerfilProfissionalCard() {
  const {
    possuiPerfil,
    carregando,
    erro,
  } = useMeuPerfilProfissional();

  return (
    <section className="flex flex-col justify-between gap-4 rounded-2xl border border-achaqui-border bg-achaqui-cream p-6 sm:flex-row sm:items-center">
      <div className="flex items-start gap-3">
        <BriefcaseBusiness
          size={22}
          className="mt-1 shrink-0 text-[#C96B2C]"
        />

        <div>
          <h2 className="font-semibold text-achaqui-text">
            {possuiPerfil
              ? "Seu perfil profissional"
              : "Você também oferece serviços?"}
          </h2>

          <p className="mt-1 text-sm text-achaqui-muted">
            {possuiPerfil
              ? "Atualize suas informações e mantenha seus serviços em destaque."
              : "Cadastre seus serviços e conecte-se com clientes da sua região."}
          </p>

          {erro && (
            <p
              role="alert"
              className="mt-2 text-sm text-red-700"
            >
              {erro}
            </p>
          )}
        </div>
      </div>

      {carregando ? (
        <div
          role="status"
          className="flex items-center gap-2 text-sm text-achaqui-muted"
        >
          <LoaderCircle
            size={18}
            className="animate-spin"
          />
          Carregando...
        </div>
      ) : !erro ? (
        <Link
          to={
            possuiPerfil
              ? "/profissional/editar"
              : "/cadastro-profissional"
          }
          className="shrink-0 rounded-xl bg-white px-5 py-3 text-center text-sm font-semibold text-achaqui-green transition hover:bg-white/80"
        >
          {possuiPerfil
            ? "Editar perfil profissional"
            : "Cadastrar como profissional"}
        </Link>
      ) : null}
    </section>
  );
}
