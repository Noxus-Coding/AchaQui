
import { useEffect, useState } from "react";
import { isAxiosError } from "axios";
import { Mail, MapPin, Phone, UserRound, Pencil } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { useAuth } from "../../auth/hooks/useAuth";
import { atualizarDadosUsuario } from "../../auth/api/auth.api";

const schema = z.object({
  nome: z
    .string()
    .trim()
    .min(3, "O nome deve ter pelo menos 3 caracteres")
    .max(120, "O nome deve ter no máximo 120 caracteres"),

  email: z
    .email("Informe um e-mail válido")
    .trim()
    .toLowerCase(),

  whatsapp: z
    .string()
    .trim()
    .refine(
      (valor) => valor === "" || /^\d{10,11}$/.test(valor),
      "Informe um WhatsApp com DDD, de 10 ou 11 dígitos"
    ),

  cidade: z
    .string()
    .trim()
    .refine(
      (valor) => valor === "" || (valor.length >= 2 && valor.length <= 100),
      "Informe uma cidade com 2 a 100 caracteres"
    ),
});

type FormData = z.infer<typeof schema>;

export function InformacoesPessoais() {
  const { usuario, atualizarUsuario } = useAuth();

  const [editando, setEditando] = useState(false);
  const [mensagemSucesso, setMensagemSucesso] = useState("");
  const [mensagemErro, setMensagemErro] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      nome: "",
      email: "",
      whatsapp: "",
      cidade: "",
    },
  });

  useEffect(() => {
    if (!editando) {
      reset({
        nome: usuario?.nome ?? "",
        email: usuario?.email ?? "",
        whatsapp: usuario?.whatsapp ?? "",
        cidade: usuario?.cidade ?? "",
      });
    }
  }, [usuario, editando, reset]);

  function iniciarEdicao() {
    setMensagemSucesso("");
    setMensagemErro("");
    setEditando(true);
  }

  function cancelarEdicao() {
    reset({
      nome: usuario?.nome ?? "",
      email: usuario?.email ?? "",
      whatsapp: usuario?.whatsapp ?? "",
      cidade: usuario?.cidade ?? "",
    });

    setMensagemErro("");
    setEditando(false);
  }

  async function onSubmit(data: FormData) {
    setMensagemErro("");
    setMensagemSucesso("");

    try {
      const response = await atualizarDadosUsuario({
        nome: data.nome,
        email: data.email,
        whatsapp: data.whatsapp || null,
        cidade: data.cidade || null,
      });

      atualizarUsuario(response.usuario);

      reset({
        nome: response.usuario.nome,
        email: response.usuario.email,
        whatsapp: response.usuario.whatsapp ?? "",
        cidade: response.usuario.cidade ?? "",
      });

      setEditando(false);
      setMensagemSucesso("Dados pessoais atualizados com sucesso!");
    } catch (error) {
      if (isAxiosError(error)) {
        if (error.response?.status === 409) {
          setMensagemErro("Este e-mail já está cadastrado.");
          return;
        }

        if (error.response?.status === 400) {
          setMensagemErro("Verifique os dados informados.");
          return;
        }
      }

      setMensagemErro(
        "Não foi possível atualizar seus dados. Tente novamente."
      );
    }
  }

  const campo =
    "w-full rounded-xl border border-[#E8DED1] bg-[#F8F3EA] px-4 py-3 text-sm text-[#2D2A26] outline-none transition focus:border-achaqui-green focus:ring-2 focus:ring-achaqui-green/10 disabled:cursor-not-allowed disabled:opacity-70";

  const label =
    "mb-2 flex items-center gap-2 text-sm font-medium text-achaqui-text";

  const erro = "mt-1 text-xs text-red-600";

  return (
    <section className="overflow-hidden rounded-2xl border border-achaqui-border bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-achaqui-border bg-[#FCFAF7] px-6 py-5">
        <div className="flex items-center gap-3">
          <UserRound size={20} className="text-achaqui-green" />

          <div>
            <h2 className="font-semibold text-achaqui-text">
              Informações pessoais
            </h2>

            <p className="text-xs text-achaqui-muted">
              Gerencie os dados básicos da sua conta.
            </p>
          </div>
        </div>

        {!editando && (
          <button
            type="button"
            onClick={iniciarEdicao}
            className="flex items-center gap-2 rounded-lg border border-achaqui-border bg-white px-3 py-2 text-sm font-medium text-achaqui-green transition hover:bg-achaqui-cream"
          >
            <Pencil size={15} />
            Editar informações
          </button>
        )}
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid gap-5 p-6"
      >
        <div>
          <label htmlFor="nome" className={label}>
            <UserRound size={15} />
            Nome completo
          </label>

          <input
            id="nome"
            type="text"
            disabled={!editando || isSubmitting}
            className={campo}
            {...register("nome")}
          />

          {errors.nome && (
            <p className={erro}>{errors.nome.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className={label}>
            <Mail size={15} />
            E-mail
          </label>

          <input
            id="email"
            type="email"
            disabled={!editando || isSubmitting}
            className={campo}
            {...register("email")}
          />

          {errors.email && (
            <p className={erro}>{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="whatsapp" className={label}>
            <Phone size={15} />
            WhatsApp
          </label>

          <input
            id="whatsapp"
            type="tel"
            placeholder="88999999999"
            disabled={!editando || isSubmitting}
            className={campo}
            {...register("whatsapp")}
          />

          {errors.whatsapp && (
            <p className={erro}>{errors.whatsapp.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="cidade" className={label}>
            <MapPin size={15} />
            Cidade
          </label>

          <input
            id="cidade"
            type="text"
            placeholder="Quixadá"
            disabled={!editando || isSubmitting}
            className={campo}
            {...register("cidade")}
          />

          {errors.cidade && (
            <p className={erro}>{errors.cidade.message}</p>
          )}
        </div>

        {mensagemSucesso && (
          <p role="status" className="text-sm text-green-700">
            {mensagemSucesso}
          </p>
        )}

        {mensagemErro && (
          <p role="alert" className="text-sm text-red-600">
            {mensagemErro}
          </p>
        )}

        {editando && (
          <div className="flex flex-wrap justify-end gap-3 border-t border-achaqui-border pt-5">
            <button
              type="button"
              onClick={cancelarEdicao}
              disabled={isSubmitting}
              className="rounded-lg border border-achaqui-border px-5 py-2.5 text-sm font-medium text-achaqui-text transition hover:bg-achaqui-cream disabled:opacity-50"
            >
              Cancelar
            </button>

            <button
              type="submit"
              disabled={isSubmitting || !isDirty}
              className="rounded-lg bg-achaqui-green px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? "Salvando..." : "Salvar alterações"}
            </button>
          </div>
        )}
      </form>
    </section>
  );
}
