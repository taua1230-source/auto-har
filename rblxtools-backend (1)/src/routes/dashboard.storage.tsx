import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard/storage")({
  component: StoragePage,
});

function StoragePage() {
  const stats = [
    { label: "Total Summary", value: "0 R$", icon: "🚀" },
    { label: "Total Robux", value: "0", icon: "✨" },
    { label: "Total RAP", value: "0", icon: "💎" },
    { label: "Total Hits", value: "0", icon: "🔥" },
    { label: "Big Hits", value: "0", icon: "🌟" },
    { label: "Recent", value: "0", icon: "⚡" },
  ];

  return (
    <div className="animate-fade-in-up">
      <h1 className="text-7xl font-black tracking-tighter uppercase italic mb-2 bg-gradient-to-r from-white via-white to-red-500/50 bg-clip-text text-transparent drop-shadow-2xl">
        Storage
      </h1>
      <p className="text-white/40 font-medium mb-12 max-w-2xl">
        Codes submitted to your directory with full account details — only you can see them.
      </p>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="group relative bg-[#1a0f0f] border border-red-950/20 rounded-2xl p-8 overflow-hidden transition-all duration-300 hover:border-red-500/30 hover:shadow-[0_0_30px_rgba(239,68,68,0.1)]"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 blur-[80px] group-hover:bg-red-500/10 transition-colors" />
            <div className="relative flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
                  {stat.label}
                </span>
                <div className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.2)]">
                  {stat.icon}
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-4xl font-black text-white group-hover:text-red-500 transition-colors duration-300">
                  {stat.value}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Search and Table Area */}
      <div className="bg-[#1a0f0f] border border-red-950/20 rounded-3xl overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-red-950/20 flex flex-col md:flex-row gap-4 items-center bg-gradient-to-b from-red-500/[0.02] to-transparent">
          <div className="relative flex-1 w-full">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20">🔍</span>
            <input
              type="text"
              placeholder="Search by tool, directory, IP, username, or content..."
              className="w-full bg-black/40 border border-white/5 rounded-xl py-3 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-red-500/30 transition-all"
            />
          </div>
          <button className="px-8 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-bold transition-all text-white w-full md:w-auto">
            Refresh
          </button>
        </div>
        <div className="p-20 text-center flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-white/10 text-2xl mb-2">
            📂
          </div>
          <p className="text-white/20 font-bold uppercase tracking-widest text-sm">
            No codes stored yet. Submissions to your tools will appear here.
          </p>
        </div>
      </div>
    </div>
  );
}
