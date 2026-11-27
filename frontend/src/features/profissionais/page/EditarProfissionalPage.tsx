
import { Link } from "react-router-dom";
import { ArrowLeft, BriefcaseBusiness } from "lucide-react";

import { AuthenticatedHeader } from "../../home/components/AuthenticatedHeader";
import { EditarProfissionalForm } from "../components/EditarProfissionalForm";

export function EditarProfissionalPage() {
  return (
    <div className="min-h-screen bg-achaqui-cream">
      <AuthenticatedHeader />

      <main className="mx-auto max-w-5xl px-5 py-10 lg:px-8">
        <Link
          to="/meu-perfil"
          className="inline-flex items-center gap-2 text-sm font-medium text-achaqui-green hover:underline"
        >
          <ArrowLeft size={16} />
          Voltar para minha conta
        </Link>

        <div className="mt-8">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8F0EA] text-achaqui-green">
            <BriefcaseBusiness size={28} />
          </div>

          <h1 className="mt-5 text-3xl font-bold text-achaqui-text">
            Editar perfil profissional
          </h1>

          <p className="mt-3 max-w-2xl text-achaqui-muted">
            Mantenha suas informações profissionais atualizadas
            para que os clientes de Quixadá conheçam melhor seus
            serviços e saibam como entrar em contato.
          </p>
        </div>

        <section className="mt-8 rounded-2xl border border-achaqui-border bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-semibold text-achaqui-text">
            Informações profissionais
          </h2>

          <p className="mt-2 text-sm text-achaqui-muted">
            As alterações realizadas aqui serão exibidas no seu
            perfil público após serem salvas.
          </p>

          <div className="mt-8 rounded-xl border border-dashed border-achaqui-border bg-achaqui-cream p-6 sm:p-10">
            <EditarProfissionalForm />
          </div>
        </section>
      </main>
    </div>
  );
}
