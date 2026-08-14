import { createFileRoute } from "@tanstack/react-router";
import { Activity, Trophy } from "lucide-react";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/dashboard/")({
  component: DashboardIndex,
});

function DashboardIndex() {
  const [currentUser, setCurrentUser] = useState("rimuro12");
  
  useEffect(() => {
    const savedUser = localStorage.getItem("rblx_user");
    if (savedUser) {
      setCurrentUser(savedUser);
    }
  }, []);

  const topUsers = [
    { name: currentUser, hits: 0 },
  ].sort((a, b) => b.hits - a.hits);

  return (
    <>
      <h1 className="text-6xl font-black tracking-tighter uppercase italic mb-1 bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
        Dashboard
      </h1>
      <p className="text-white/40 font-medium mb-12">Your real-time analytics overview.</p>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[
          { label: "Total Hits", value: "0", icon: Activity },
          { label: "Total Clicks", value: "0", icon: Activity },
          { label: "Total Submissions", value: "0", icon: Activity },
        ].map((stat, i) => (
          <div key={i} className="bg-gradient-to-br from-red-600/10 to-transparent border border-white/5 rounded-2xl p-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-40 transition-opacity">
               <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                  <stat.icon size={18} className="text-white" />
               </div>
            </div>
            <div className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4">{stat.label}</div>
            <div className="text-5xl font-black italic">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8">
        {/* Top 10 Users */}
        <div className="bg-white/[0.02] border border-white/5 rounded-3xl p-8 backdrop-blur-md">
          <div className="flex items-center gap-3 mb-8 text-red-500">
            <Trophy size={20} />
            <h2 className="text-xl font-black italic uppercase text-white">Top 10 Users</h2>
          </div>
          <div className="space-y-2">
            {topUsers.slice(0, 10).map((user, index) => {
              const rank = index + 1;
              return (
                <div key={`${user.name}-${index}`} className="flex items-center justify-between p-4 rounded-xl hover:bg-white/[0.03] transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black ${rank <= 3 ? 'bg-red-600 text-white shadow-[0_0_15px_rgba(220,38,38,0.3)]' : 'bg-white/5 text-white/40'}`}>
                      {rank}
                    </div>
                  <span className="font-bold text-sm tracking-tight text-white/80 group-hover:text-white">{user.name}</span>
                </div>
                  <span className="text-white/40 text-xs font-medium">{user.hits.toLocaleString()} hits</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}