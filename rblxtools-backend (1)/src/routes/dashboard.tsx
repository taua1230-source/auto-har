import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { LogOut, LayoutDashboard, Link as LinkIcon, Database, FileCode, Settings } from "lucide-react";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "RBLXTOOLS - Dashboard" },
      { name: "description", content: "Your real-time analytics overview." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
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
    <div className="min-h-screen bg-[#0a0505] text-white font-sans flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 flex flex-col bg-black/20">
        <div className="p-6 flex items-center gap-2 mb-4">
          <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center shadow-[0_0_15px_rgba(220,38,38,0.5)]">
            <span className="text-white font-black italic text-xs">R</span>
          </div>
          <span className="text-xl font-black tracking-tighter uppercase">RBLX Tools</span>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          <Link to="/dashboard" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/50 hover:text-white hover:bg-white/5 font-bold text-sm transition-all">
            <LayoutDashboard size={18} />
            Dashboard
          </Link>
          <Link to="/dashboard/links" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/50 hover:text-white hover:bg-white/5 font-bold text-sm transition-all">
            <LinkIcon size={18} />
            Links
          </Link>
          <Link to="/dashboard/storage" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/50 hover:text-white hover:bg-white/5 font-bold text-sm transition-all">
            <Database size={18} />
            Storage
          </Link>
          <Link to="/dashboard/customize" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/50 hover:text-white hover:bg-white/5 font-bold text-sm transition-all">
            <FileCode size={18} />
            Custom Pages
          </Link>
          <Link to="/dashboard/settings" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/50 hover:text-white hover:bg-white/5 font-bold text-sm transition-all">
            <Settings size={18} />
            Account Settings
          </Link>
        </nav>

        <div className="p-4 border-t border-white/5">
          <Link to="/" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/50 hover:text-white font-bold text-sm transition-all">
            <LogOut size={18} />
            Sign out
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <header className="px-8 py-6 flex items-center justify-between border-b border-white/5 bg-black/10 backdrop-blur-sm">
          <div className="flex items-center gap-2 text-white/60 text-sm font-medium">
            Welcome, <span className="text-white font-bold italic">{currentUser}</span>
          </div>
          <Link to="/" className="flex items-center gap-2 text-white/60 hover:text-white text-sm font-medium transition-colors">
            <LogOut size={16} />
            Logout
          </Link>
        </header>

        <div className="p-12 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}