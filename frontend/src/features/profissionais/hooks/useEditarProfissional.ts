
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";

import {
  atualizarMeuPerfilProfissional,
  buscarMeuPerfilProfissional,
} from "../api/profissionais.api";

import {
  cadastroProfissionalSchema,
  type CadastroProfissionalFormData,
} from "../schemas/cadastro-profissional.schema";

export function useEditarProfissional() {
  const navigate = useNavigate();

  const [carregando, setCarregando] = useState(true);
  const [erroCarregamento, setErroCarregamento] = useState<string | null>(null);
  const [erroAtualizacao, setErroAtualizacao] = useState<string | null>(null);

  const form = useForm<CadastroProfissionalFormData>({
    resolver: zodResolver(cadastroProfissionalSchema),
    defaultValues: {
      nomeProfissional: "",
      descricao: "",
      whatsapp: "",
      bairro: "",
      fotoUrl: "",
      experiencia: "",
      categoriaIds: [],
    },
  });

  const { reset } = form;

  useEffect(() => {
    let ativo = true;

    async function carregarPerfil() {
      try {
        const perfil = await buscarMeuPerfilProfissional();

        if (!ativo) return;

        if (!perfil) {
          setErroCarregamento(
            "Você ainda não possui um perfil profissional cadastrado."
          );
          return;
        }

        reset({
          nomeProfissional: perfil.nomeProfissional,
          descricao: perfil.descricao,
          whatsapp: perfil.whatsapp,
          bairro: perfil.bairro,
          fotoUrl: perfil.fotoUrl ?? "",
          experiencia: perfil.experiencia ?? "",
          categoriaIds: perfil.categorias.map(
            (categoria) => categoria.id
          ),
        });
      } catch {
        if (!ativo) return;

        setErroCarregamento(
          "Não foi possível carregar seu perfil profissional."
        );
      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    void carregarPerfil();

    return () => {
      ativo = false;
    };
  }, [reset]);

  async function onSubmit(dados: CadastroProfissionalFormData) {
    setErroAtualizacao(null);

    try {
      await atualizarMeuPerfilProfissional(dados);

      navigate("/meu-perfil", { replace: true });
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 400) {
          setErroAtualizacao(
            "Confira os dados informados e tente novamente."
          );
          return;
        }

        if (error.response?.status === 404) {
          setErroAtualizacao(
            "Seu perfil profissional não foi encontrado."
          );
          return;
        }
      }

      setErroAtualizacao(
        "Não foi possível atualizar seu perfil profissional."
      );
    }
  }

  return {
    form,
    carregando,
    erroCarregamento,
    erroAtualizacao,
    onSubmit,
  };
}
