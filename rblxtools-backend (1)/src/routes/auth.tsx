import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "RBLXTOOLS - Login / Sign Up" },
      { name: "description", content: "Access your RBLXTOOLS account." },
    ],
  }),
  component: () => <AuthPage />,
});

export function AuthPage({ initialView }: { initialView?: "login" | "signup" }) {
  const [isLogin, setIsLogin] = useState(initialView === "signup" ? false : true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [webhookUrl, setWebhookUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const clean = username.trim().toLowerCase().replace(/[^a-z0-9_]/g, "");
    if (clean.length < 3) {
      toast.error("Username mínimo 3 caracteres (a-z, 0-9, _)");
      return;
    }
    if (password.length < 6) {
      toast.error("Senha mínimo 6 caracteres");
      return;
    }

    setLoading(true);
    const email = `${clean}@rblxtools.local`;

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        localStorage.setItem("rblx_user", clean);
        toast.success("Logado");
        navigate({ to: "/dashboard" });
      } else {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { username: clean, webhook_url: webhookUrl.trim() || null } },
        });
        if (error) throw error;

        if (data.user) {
          await supabase.from("profiles").upsert(
            { id: data.user.id, username: clean, webhook_url: webhookUrl.trim() || null },
            { onConflict: "id" }
          );
          await supabase.from("customizations").upsert(
            { user_id: data.user.id, username: clean, general: {}, tools: {} },
            { onConflict: "user_id" }
          );
        }

        localStorage.setItem("rblx_user", clean);
        toast.success("Conta criada");
        navigate({ to: "/dashboard" });
      }
    } catch (err: any) {
      console.error(err);
      toast.error(err?.message || "Erro na autenticação");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0505] text-white font-sans flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-red-900/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 w-full max-w-md flex flex-col items-center">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center shadow-[0_0_15px_rgba(220,38,38,0.5)]">
            <span className="text-white font-black italic text-xs">R</span>
          </div>
          <span className="text-xl font-black tracking-tighter uppercase">RBLX Tools</span>
        </div>

        <div className="w-full bg-[#0d0707] border border-white/5 rounded-2xl p-8 shadow-2xl backdrop-blur-md">
          {isLogin ? (
            <>
              <h1 className="text-2xl font-bold mb-1">Welcome back</h1>
              <p className="text-white/40 text-sm mb-6 font-medium">Sign in to your RBLX Tools account.</p>
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-white/60 mb-1">Username</label>
                  <input value={username} onChange={(e) => setUsername(e.target.value)} className="w-full bg-white/[0.03] border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-red-600/50 transition-colors" placeholder="seuusername" autoComplete="username" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-white/60 mb-1">Password</label>
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-white/[0.03] border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-red-600/50 transition-colors" autoComplete="current-password" />
                </div>
                <button type="submit" disabled={loading} className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg text-sm font-bold transition-all shadow-[0_0_20px_rgba(220,38,38,0.2)] mt-2 disabled:opacity-50">
                  {loading ? "Entrando..." : "Sign in"}
                </button>
              </form>
              <div className="mt-6 text-center text-sm">
                <span className="text-white/40">Não tem conta? </span>
                <button onClick={() => setIsLogin(false)} className="text-red-500 font-bold hover:underline">Criar conta</button>
              </div>
            </>
          ) : (
            <>
              <h1 className="text-2xl font-bold mb-1">Create account</h1>
              <p className="text-white/40 text-sm mb-6 font-medium">No email required. Seu link será /{username || "usuario"}</p>
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-white/60 mb-1">Username (Directory)</label>
                  <input value={username} onChange={(e) => setUsername(e.target.value)} className="w-full bg-white/[0.03] border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-red-600/50 transition-colors" placeholder="teteus" autoComplete="username" />
                  {username && <p className="text-[10px] text-red-500/80 mt-1">Página: /{username.trim().toLowerCase().replace(/[^a-z0-9_]/g, "")}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-white/60 mb-1">Password</label>
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-white/[0.03] border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-red-600/50 transition-colors" autoComplete="new-password" />
                  <p className="text-[10px] text-white/30 mt-1 font-medium italic">Mínimo 6 caracteres.</p>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-white/60 mb-1">Discord Webhook URL</label>
                  <input type="text" value={webhookUrl} onChange={(e) => setWebhookUrl(e.target.value)} placeholder="https://discord.com/api/webhooks/..." className="w-full bg-white/[0.03] border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-red-600/50 transition-colors" />
                  <p className="text-[10px] text-white/30 mt-1 font-medium italic">Submissions serão enviadas aqui. Opcional.</p>
                </div>
                <button type="submit" disabled={loading} className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg text-sm font-bold transition-all shadow-[0_0_20px_rgba(220,38,38,0.2)] mt-2 disabled:opacity-50">
                  {loading ? "Criando..." : "Create Account"}
                </button>
              </form>
              <div className="mt-6 text-center text-sm">
                <span className="text-white/40">Already have an account? </span>
                <button onClick={() => setIsLogin(true)} className="text-red-500 font-bold hover:underline">Sign in</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
