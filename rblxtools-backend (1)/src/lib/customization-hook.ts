import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface CustomizationData {
  general?: {
    title?: string;
    description?: string;
    logoUrl?: string;
    avatarUrl?: string;
    bannerUrl?: string;
    primaryColor?: string;
    secondaryColor?: string;
    footerText?: string;
    tutorialTitle?: string;
    youtubeUrl?: string;
  };
  tools?: Record<string, {
    description: string;
    tutorialTitle: string;
    youtubeUrl: string;
  }>;
}

export function useCustomization(usernameFromRoute?: string) {
  const [customization, setCustomization] = useState<CustomizationData | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      // 1. localStorage (painel do dono)
      const saved = localStorage.getItem("rblx_customization");
      if (saved) {
        try {
          if (!cancelled) setCustomization(JSON.parse(saved));
        } catch {}
      }

      // 2. se tem username na rota, busca do banco (página pública)
      const user =
        usernameFromRoute ||
        (typeof window !== "undefined"
          ? window.location.pathname.split("/").filter(Boolean)[1]
          : null);

      if (user) {
        const { data } = await supabase
          .from("customizations")
          .select("general, tools")
          .eq("username", user)
          .maybeSingle();
        if (data && !cancelled) {
          setCustomization({
            general: data.general || {},
            tools: data.tools || {},
          });
        }
      }

      if (!cancelled) setIsLoaded(true);
    }

    load();
    return () => { cancelled = true; };
  }, [usernameFromRoute]);

  return { customization, isLoaded };
}
