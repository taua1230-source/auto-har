import { createFileRoute, Link } from "@tanstack/react-router";
import logoAsset from "@/assets/logo-rblx.png.asset.json";
import { useCustomization } from "@/lib/customization-hook";
import founderAsset from "@/assets/founder-photo.jpg.asset.json";
import { ChevronRight } from "lucide-react";

export const Route = createFileRoute("/limitedchecker/$user")({
  head: () => ({
    meta: [
      { title: "RBLX Tools - Limited Checker" },
      { name: "description", content: "Check the real-time market value and rarity of any limited item instantly." },
    ],
  }),
  component: LimitedCheckerPage,
});

function LimitedCheckerPage() {
  const { user } = Route.useParams();
  const { customization } = useCustomization();
  const general = customization?.general;
  const primaryColor = general?.primaryColor || "#dc2626";
  const secondaryColor = general?.secondaryColor || "#110a0a";

  return (
    <div className="min-h-screen bg-[#0a0505] text-white font-sans selection:bg-red-500/30 flex flex-col items-center">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[80%] h-[40%] bg-red-900/10 blur-[120px] rounded-full" />
      </div>

      <header className="w-full relative z-10 p-6 flex items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-red-600 rounded-md flex items-center justify-center">
             <span className="text-white font-black italic text-[10px]">R</span>
          </div>
          <span className="text-lg font-black tracking-tighter uppercase text-white/90">{general?.title !== undefined ? general.title : "RBLX Tools"}</span>
        </div>
      </header>

      <main className="relative z-10 flex flex-col items-center justify-center px-6 py-12 w-full max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-5xl md:text-6xl font-black mb-2 text-white">Limited Checker</h1>
          <div className="text-white/40 font-bold uppercase tracking-widest text-xs">
            <div className="text-white/40 font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2">
              {(general?.avatarUrl || founderAsset.url) && <img src={general?.avatarUrl || founderAsset.url} className="w-5 h-5 rounded-full border border-white/10" />}
              @{user}
            </div>
          </div>
        </div>

        <div className="w-full max-w-2xl bg-[#110a0a] border border-white/5 rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center shrink-0">
               <div className="w-8 h-8 border-2 border-white/20 rounded-lg flex items-center justify-center">
                  <div className="w-4 h-4 bg-white rounded-sm opacity-80" />
               </div>
            </div>
            <div>
              <h2 className="text-2xl font-black text-white italic uppercase">Limited Item Checker</h2>
              <div className="text-[10px] font-bold text-red-500 uppercase tracking-[0.2em]">Limited Checker</div>
            </div>
          </div>

          <p className="text-white/50 text-sm font-medium mb-6 leading-relaxed">
            Enter the name or ID of any limited item below to check its current market value, RAP, and rarity.
          </p>

          <input 
            type="text"
            placeholder="Item Name or ID"
            className="w-full bg-black/40 border border-white/5 rounded-xl px-4 py-4 text-sm text-white/80 placeholder:text-white/10 focus:outline-none focus:border-red-500/30 transition-colors mb-6"
          />

          <button className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-black uppercase italic tracking-widest py-4 rounded-xl shadow-[0_0_30px_rgba(234,88,12,0.3)] transition-all">
            Check Value
          </button>
        </div>

        <div className="w-full max-w-2xl mt-16">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black italic uppercase">More tools</h3>
            <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest">@{user}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { label: 'Game Copier', sub: 'COPY GAMES', path: `/copygames/${user}` },
              { label: 'Clothing Copier', sub: 'COPY CLOTHES', path: `/copyclothes/${user}` },
              { label: 'Voice Chat Unlocker', sub: 'VC ENABLER', path: `/vcenabler/${user}` },
              { label: 'Shaders Enabler', sub: 'ENABLE SHADERS', path: `/enablershaders/${user}` }
            ].map((tool) => (
              <Link 
                key={tool.label}
                to={tool.path}
                className="bg-[#110a0a] border border-white/5 p-6 rounded-2xl flex items-center justify-between group hover:border-red-500/20 transition-all"
              >
                <div>
                  <div className="text-sm font-black uppercase text-white/90 group-hover:text-white">{tool.label}</div>
                  <div className="text-[9px] font-bold text-white/20 uppercase tracking-widest">{tool.sub}</div>
                </div>
                <ChevronRight size={16} className="text-white/20 group-hover:text-red-500 transition-colors" />
              </Link>
            ))}
          </div>
        </div>

        <div className="w-full max-w-2xl mt-8 bg-[#110a0a] border border-white/5 p-6 rounded-2xl flex items-center gap-4">
          <img 
            src={general?.avatarUrl || founderAsset.url} 
            alt="Founder" 
            className="w-12 h-12 rounded-xl object-cover border border-white/10"
          />
          <div>
            <div className="text-[10px] font-bold text-red-500 uppercase tracking-widest">Fundador</div>
            <div className="text-lg font-black uppercase italic leading-none mb-1">teteus</div>
            <div className="text-[11px] font-medium text-white/30">A melhor ferramenta autohar de 2026.</div>
          </div>
        </div>
      </main>
    </div>
  );
}
