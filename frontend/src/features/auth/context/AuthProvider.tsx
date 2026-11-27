
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

import { AuthContext } from "./AuthContext";
import { loginUser } from "../api/auth.api";
import type { LoginRequest, Usuario } from "../api/auth.api";
import { renovarSessao, encerrarSessao } from "../api/session.api";
import { api } from "../../../lib/axios";
import {
  setAccessToken,
  invalidarAutenticacao,
} from "../api/token";
import { observarSessaoExpirada } from "../api/auth-events";

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [carregandoSessao, setCarregandoSessao] = useState(true);

  const versaoSessao = useRef(0);

  useEffect(() => {
    return observarSessaoExpirada(() => {
      ++versaoSessao.current;

      limparSessaoLocal();
      setCarregandoSessao(false);
    });
  }, []);

  function limparSessaoLocal() {
    invalidarAutenticacao();
    setUsuario(null);
  }

  async function login(data: LoginRequest) {
    const versao = ++versaoSessao.current;

    const response = await loginUser(data);

    if (versao !== versaoSessao.current) return;

    setAccessToken(response.accessToken);
    setUsuario(response.usuario);
    setCarregandoSessao(false);
  }

  async function logout() {
    ++versaoSessao.current;

    limparSessaoLocal();
    setCarregandoSessao(false);

    try {
      await encerrarSessao();
    } catch (error) {
      console.error("Não foi possível encerrar a sessão:", error);
    }
  }

  function atualizarUsuario(dados: Usuario) {
    setUsuario((usuarioAtual) => {
      if (!usuarioAtual || usuarioAtual.id !== dados.id) {
        return usuarioAtual;
      }

      return {
        ...usuarioAtual,
        ...dados,
      };
    });
  }

  useEffect(() => {
    let ativo = true;
    const versao = ++versaoSessao.current;

    async function recuperarSessao() {
      try {
        // 1. Renova a sessão e recupera o access token.
        const response = await renovarSessao();

        if (!ativo || versao !== versaoSessao.current) {
          return;
        }

        setAccessToken(response.accessToken);

        // 2. Busca os dados completos do usuário.
        const { data } = await api.get<{ usuario: Usuario }>(
          "/auth/me"
        );

        if (!ativo || versao !== versaoSessao.current) {
          return;
        }

        // 3. Restaura o estado com WhatsApp e cidade.
        setUsuario(data.usuario);
      } catch (error) {
        if (!ativo || versao !== versaoSessao.current) {
          return;
        }

        console.error(
          "Não foi possível recuperar a sessão:",
          error
        );

        limparSessaoLocal();
      } finally {
        if (ativo && versao === versaoSessao.current) {
          setCarregandoSessao(false);
        }
      }
    }

    void recuperarSessao();

    return () => {
      ativo = false;
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{
        usuario,
        isAuthenticated: usuario !== null,
        carregandoSessao,
        login,
        logout,
        atualizarUsuario,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
