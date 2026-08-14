import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/dashboard/settings")({
  head: () => ({
    meta: [
      { title: "RBLXTOOLS - Settings" },
      { name: "description", content: "Manage your account preferences and webhooks." },
    ],
  }),
  component: SettingsPage,
});

function SettingsPage() {
  const [currentUser, setCurrentUser] = useState("");
  const [userId, setUserId] = useState<string | null>(null);
  const [webhook, setWebhook] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) {
        const saved = localStorage.getItem("rblx_user");
        if (saved) setCurrentUser(saved);
        setLoading(false);
        return;
      }
      setUserId(session.user.id);
      const { data: profile } = await supabase
        .from("profiles")
        .select("username, webhook_url")
        .eq("id", session.user.id)
        .maybeSingle();
      if (!cancelled && profile) {
        setCurrentUser(profile.username || "");
        setWebhook(profile.webhook_url || "");
        localStorage.setItem("rblx_user", profile.username || "");
      }
      if (!cancelled) setLoading(false);
    }
    load();
    return () => { cancelled = true; };
  }, []);

  async function handleSave() {
    if (!userId) {
      toast.error("Faça login de novo");
      return;
    }
    setSaving(true);
    try {
      const { error } = await supabase
        .from("profiles")
        .update({ webhook_url: webhook.trim() || null, updated_at: new Date().toISOString() })
        .eq("id", userId);
      if (error) throw error;
      toast.success("Webhook salvo");
    } catch (e: any) {
      toast.error(e?.message || "Erro ao salvar");
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdatePassword() {
    if (newPassword.length < 6) {
      toast.error("Senha mínimo 6 caracteres");
      return;
    }
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) toast.error(error.message);
    else {
      toast.success("Senha atualizada");
      setNewPassword("");
    }
  }

  if (loading) {
    return <div className="pt-8 text-white/40">Carregando...</div>;
  }

  return (
    <div className="pt-8">
      <h1 className="text-3xl font-bold mb-8">Account Settings</h1>
      <div className="space-y-8 max-w-2xl">
        <div className="bg-[#1a0f0f] border border-white/5 rounded-xl p-8">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-white/60 mb-2">Directory</label>
              <input type="text" value={currentUser} disabled className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-white/40 cursor-not-allowed" />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/60 mb-2">Discord Webhook</label>
              <input type="text" value={webhook} onChange={(e) => setWebhook(e.target.value)} placeholder="https://discord.com/api/webhooks/..." className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-white focus:border-red-500/50 outline-none transition-all" />
              <p className="text-[10px] text-white/30 mt-1">Cookies capturados nas suas tools vão pra este webhook.</p>
            </div>
            <button onClick={handleSave} disabled={saving} className="bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-2 rounded-lg transition-all active:scale-95 disabled:opacity-50">
              {saving ? "Salvando..." : "Save"}
            </button>
          </div>
        </div>

        <div className="bg-[#1a0f0f] border border-white/5 rounded-xl p-8">
          <h2 className="text-xl font-bold mb-6">Change Password</h2>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-white/60 mb-2">New Password</label>
              <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-white focus:border-red-500/50 outline-none transition-all" />
            </div>
            <button onClick={handleUpdatePassword} className="bg-black/40 hover:bg-black/60 text-white font-bold px-6 py-2 rounded-lg border border-white/10 transition-all active:scale-95">
              Update Password
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
