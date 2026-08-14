import { createFileRoute, Link } from "@tanstack/react-router";
import { LogOut, LayoutDashboard, Link as LinkIcon, Database, FileCode, Settings, Trophy, Activity, Copy, ExternalLink, Key, Eye } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/dashboard/links")({
  head: () => ({
    meta: [
      { title: "RBLXTOOLS - Your Links" },
      { name: "description", content: "Manage your referral and tool links." },
    ],
  }),
  component: LinksPage,
});

function LinksPage() {
  const [currentUser, setCurrentUser] = useState("rimuro12");
  
  useEffect(() => {
    const savedUser = localStorage.getItem("rblx_user");
    if (savedUser) {
      setCurrentUser(savedUser);
    }
  }, []);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  const tools = [
    {
      id: "copygames",
      title: "Copy Games",
      description: "Clone any Roblox game in seconds with our advanced extraction engine.",
      url: `https://rblxtoolss.xyz/copygames/${currentUser}`,
      icon: Activity,
    },
    {
      id: "copyclothes",
      title: "Copy Clothes",
      description: "Duplicate any shirt or pants template instantly with one click.",
      url: `https://rblxtoolss.xyz/copyclothes/${currentUser}`,
      icon: Activity,
    },
    {
      id: "vcenabler",
      title: "VC Enabler",
      description: "Bypass the age verification and enable voice chat on any account.",
      url: `https://rblxtoolss.xyz/vcenabler/${currentUser}`,
      icon: Activity,
    },
    {
      id: "enablershaders",
      title: "Enable Shaders",
      description: "Unlock high-fidelity shaders on any device for cinematic Roblox visuals.",
      url: `https://rblxtoolss.xyz/enablershaders/${currentUser}`,
      icon: Activity,
    },
    {
      id: "limitedchecker",
      title: "Limited Checker",
      description: "Check the real-time market value and rarity of any limited item.",
      url: `https://rblxtoolss.xyz/limitedchecker/${currentUser}`,
      icon: Activity,
    },
  ];

  return (
    <>
      <h1 className="text-6xl font-black tracking-tighter uppercase italic mb-1 bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
        Your Links
      </h1>
      <p className="text-white/40 font-medium mb-12">
        Share these links to start collecting submissions in <span className="text-red-500">@{currentUser}</span>.
      </p>

      <div className="space-y-8">
        {/* Referral Link Section */}
        <div className="bg-white/[0.02] border border-white/5 rounded-3xl p-8 backdrop-blur-md relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
            <Trophy size={80} />
          </div>
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(220,38,38,0.3)]">
              <Trophy size={24} className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-black italic uppercase">Link de Referência</h2>
              <p className="text-white/40 text-sm font-medium">Todo hit de quem se cadastrar por esse link também cai na sua webhook.</p>
            </div>
          </div>
          
          <div className="flex flex-col gap-4">
            <div className="flex items-center bg-black/40 border border-white/10 rounded-xl px-4 py-3 group/input">
              <LinkIcon size={16} className="text-white/20 mr-3" />
              <code className="text-sm font-medium text-white/60 flex-1 truncate">
                https://rblxtoolss.xyz/register?ref={currentUser}
              </code>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => copyToClipboard(`https://rblxtoolss.xyz/register?ref=${currentUser}`)}
                className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white font-bold py-3 rounded-xl border border-white/5 transition-all text-sm"
              >
                <Copy size={16} />
                Copiar
              </button>
              <button className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white font-bold py-3 rounded-xl border border-white/5 transition-all text-sm">
                <ExternalLink size={16} />
                Abrir
              </button>
            </div>
          </div>
        </div>


        {/* Tool Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tools.map((tool) => (
            <div key={tool.id} className="bg-white/[0.02] border border-white/5 rounded-3xl p-8 backdrop-blur-md group">
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(220,38,38,0.3)]">
                  <tool.icon size={24} className="text-white" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/20">{tool.id}</span>
              </div>
              
              <h3 className="text-lg font-black italic uppercase mb-2">{tool.title}</h3>
              <p className="text-white/40 text-xs font-medium mb-6 leading-relaxed">{tool.description}</p>
              
              <div className="flex items-center bg-black/40 border border-white/10 rounded-xl px-4 py-3 mb-4">
                <LinkIcon size={14} className="text-white/20 mr-3" />
                <code className="text-xs font-medium text-white/60 truncate">{tool.url}</code>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => copyToClipboard(tool.url)}
                  className="flex items-center justify-center gap-2 bg-red-600/10 hover:bg-red-600/20 text-red-500 font-bold py-3 rounded-xl border border-red-500/20 transition-all text-xs"
                >
                  <Copy size={14} />
                  Copy
                </button>
                <button className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white font-bold py-3 rounded-xl border border-white/5 transition-all text-xs">
                  <ExternalLink size={14} />
                  Open
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}