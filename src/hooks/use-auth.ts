import { useCallback, useEffect, useState } from "react";
import type { Session, User } from "@supabase/supabase-js";

import {
  getSession,
  onAuthStateChange,
  resetPassword as resetPasswordRequest,
  signIn as signInRequest,
  signOut as signOutRequest,
  signUp as signUpRequest,
  type SignUpParams,
} from "@/services/auth";

const PULAR_AUTH = __DEV__ && process.env.EXPO_PUBLIC_SKIP_AUTH === "1";

const USUARIO_DEV = {
  id: "00000000-0000-4000-8000-000000000001",
  aud: "authenticated",
  role: "authenticated",
  email: "dev@orcamentopro.local",
  app_metadata: {},
  user_metadata: { nome: "Usuário de teste" },
  created_at: "2026-01-01T00:00:00.000Z",
  confirmed_at: "2026-01-01T00:00:00.000Z",
} as unknown as User;

const SESSAO_DEV = {
  access_token: "dev-token",
  refresh_token: "dev-refresh-token",
  expires_in: 3600,
  token_type: "bearer",
  user: USUARIO_DEV,
} as unknown as Session;

export function useAuth() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (PULAR_AUTH) {
      return;
    }

    let active = true;
    let receivedAuthEvent = false;

    getSession()
      .then((nextSession) => {
        if (active && !receivedAuthEvent) {
          setSession(nextSession);
        }
      })
      .catch(() => {
        if (active && !receivedAuthEvent) {
          setSession(null);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    const unsubscribe = onAuthStateChange((nextSession) => {
      if (!active) {
        return;
      }

      receivedAuthEvent = true;
      setSession(nextSession);
      setLoading(false);
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const signIn = useCallback(async (email: string, senha: string) => {
    await signInRequest(email, senha);
  }, []);

  const signUp = useCallback(async (params: SignUpParams) => {
    return signUpRequest(params);
  }, []);

  const signOut = useCallback(async () => {
    await signOutRequest();
  }, []);

  const resetPassword = useCallback(async (email: string) => {
    await resetPasswordRequest(email);
  }, []);

  if (PULAR_AUTH) {
    return {
      user: USUARIO_DEV,
      session: SESSAO_DEV,
      loading: false,
      signIn: async () => undefined,
      signUp: async () => ({ user: USUARIO_DEV, session: SESSAO_DEV }),
      signOut: async () => undefined,
      resetPassword: async () => undefined,
    };
  }

  return {
    user: session?.user ?? null,
    session,
    loading,
    signIn,
    signUp,
    signOut,
    resetPassword,
  };
}
