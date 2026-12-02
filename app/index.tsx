import { Redirect } from "expo-router";

import { useAuth } from "@/hooks/use-auth";
import { useProfile } from "@/hooks/use-profile";
import { listarOrcamentos } from "@/services/orcamentos";

export default function IndexScreen() {
  const { session } = useAuth();
  const { profile } = useProfile();
  const userId = session?.user.id ?? null;
  const pularAuth = __DEV__ && process.env.EXPO_PUBLIC_SKIP_AUTH === "1";

  if (!session) {
    return <Redirect href="/login" />;
  }

  const temOrcamentos = userId ? listarOrcamentos(userId).length > 0 : false;
  const precisaOnboarding =
    !!userId && !pularAuth && !profile?.onboardingDone && !temOrcamentos;

  if (precisaOnboarding) {
    return <Redirect href="/onboarding" />;
  }

  return <Redirect href="/orcamentos" />;
}
