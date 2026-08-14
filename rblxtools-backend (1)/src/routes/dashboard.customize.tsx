import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, useCallback } from "react";
import { toast } from "sonner";
import logoAsset from "@/assets/logo-rblx.png.asset.json";
import founderPhotoAsset from "@/assets/founder-photo.jpg.asset.json";

export const Route = createFileRoute("/dashboard/customize")({
  head: () => ({
    meta: [
      { title: "RBLXTOOLS - Customize" },
      { name: "description", content: "Customize your tool landing pages." },
    ],
  }),
  component: CustomizePage,
});

function CustomizePage() {
  const [currentUser, setCurrentUser] = useState("rimuro12");
  const [activeTab, setActiveTab] = useState<"general" | "per-tool">("general");
  const [activeTool, setActiveTool] = useState("Copy Games");

  // General Settings State
  const [title, setTitle] = useState("RBLX Tools");
  const [description, setDescription] = useState("O melhor autohar da atualidade, sem flag, um painel completo.");
  const [logoUrl, setLogoUrl] = useState(logoAsset.url);
  const [avatarUrl, setAvatarUrl] = useState(founderPhotoAsset.url);
  const [bannerUrl, setBannerUrl] = useState(founderPhotoAsset.url);
  const [primaryColor, setPrimaryColor] = useState("#ff0000");
  const [secondaryColor, setSecondaryColor] = useState("#000000");
  const [footerText, setFooterText] = useState("");
  const [tutorialTitle, setTutorialTitle] = useState("How to use this tool");
  const [youtubeUrl, setYoutubeUrl] = useState("https://www.youtube.com/watch?v=...");

  // Per-Tool Settings State
  const [toolSettings, setToolSettings] = useState<Record<string, { description: string; tutorialTitle: string; youtubeUrl: string }>>({
    "Copy Games": { 
      description: "Clone any Roblox game in seconds with our advanced extraction engine.",
      tutorialTitle: "How to use Copy Games",
      youtubeUrl: "https://www.youtube.com/watch?v=..."
    }
  });

  const tools = ["Copy Games", "Copy Clothes", "VC Enabler", "Enable Shaders", "Limited Checker"];

  useEffect(() => {
    const savedUser = localStorage.getItem("rblx_user");
    if (savedUser) {
      setCurrentUser(savedUser);
    }
    
    // Load saved customization
    const savedCustomization = localStorage.getItem("rblx_customization");
    if (savedCustomization) {
      try {
        const data = JSON.parse(savedCustomization);
        if (data.general) {
          setTitle(data.general.title !== undefined ? data.general.title : "RBLX Tools");
          setDescription(data.general.description !== undefined ? data.general.description : "O melhor autohar da atualidade, sem flag, um painel completo.");
          setLogoUrl(data.general.logoUrl !== undefined ? data.general.logoUrl : logoAsset.url);
          setAvatarUrl(data.general.avatarUrl !== undefined ? data.general.avatarUrl : founderPhotoAsset.url);
          setBannerUrl(data.general.bannerUrl !== undefined ? data.general.bannerUrl : founderPhotoAsset.url);
          setPrimaryColor(data.general.primaryColor || "#ff0000");
          setSecondaryColor(data.general.secondaryColor || "#000000");
          setFooterText(data.general.footerText || "");
          setTutorialTitle(data.general.tutorialTitle || "How to use this tool");
          setYoutubeUrl(data.general.youtubeUrl || "https://www.youtube.com/watch?v=...");
        }
        if (data.tools) {
          setToolSettings(data.tools);
        }
      } catch (e) {
        console.error("Failed to parse customization data", e);
      }
    }
  }, []);

  const handleSave = () => {
    const data = {
      general: {
        title, description, logoUrl, avatarUrl, bannerUrl,
        primaryColor, secondaryColor, footerText, tutorialTitle, youtubeUrl
      },
      tools: toolSettings
    };
    localStorage.setItem("rblx_customization", JSON.stringify(data));
    toast.success("Changes saved successfully!");
  };

  const handleReset = () => {
    if (confirm("Are you sure you want to reset all customizations to defaults?")) {
      localStorage.removeItem("rblx_customization");
      window.location.reload();
    }
  };

  const updateToolSetting = (field: string, value: string) => {
    setToolSettings(prev => ({
      ...prev,
      [activeTool]: {
        ...(prev[activeTool] || { description: "", tutorialTitle: `How to use ${activeTool}`, youtubeUrl: "" }),
        [field]: value
      }
    }));
  };

  return (
    <div className="flex gap-8 items-start">
      {/* Settings Form */}
      <div className="flex-1 max-w-2xl bg-[#1a0f0f] border border-white/5 rounded-2xl p-8">
        <h2 className="text-2xl font-bold mb-6">Customize</h2>

        {/* Tabs */}
        <div className="flex bg-black/40 p-1 rounded-xl mb-8 border border-white/5">
          <button
            onClick={() => setActiveTab("general")}
            className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${
              activeTab === "general" ? "bg-red-600 text-white" : "text-white/40 hover:text-white/60"
            }`}
          >
            General
          </button>
          <button
            onClick={() => setActiveTab("per-tool")}
            className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${
              activeTab === "per-tool" ? "bg-red-600 text-white" : "text-white/40 hover:text-white/60"
            }`}
          >
            Per-Tool Content
          </button>
        </div>

        {activeTab === "general" ? (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-white/60 mb-2">Title</label>
              <input 
                type="text" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:border-red-500/50" 
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white/60 mb-2">Default Description</label>
              <textarea 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:border-red-500/50 h-24 resize-none" 
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-white/60 mb-2">Logo URL</label>
                <input 
                  type="text" 
                  value={logoUrl}
                  onChange={(e) => setLogoUrl(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:border-red-500/50" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white/60 mb-2">Avatar URL</label>
                <input 
                  type="text" 
                  value={avatarUrl}
                  onChange={(e) => setAvatarUrl(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:border-red-500/50" 
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-white/60 mb-2">Banner URL</label>
              <input 
                type="text" 
                value={bannerUrl}
                onChange={(e) => setBannerUrl(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:border-red-500/50" 
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-white/60 mb-2">Primary Color</label>
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <input 
                      type="color" 
                      value={primaryColor || "#ff0000"}
                      onChange={(e) => setPrimaryColor(e.target.value)}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                    />
                    <div className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-white h-10 flex items-center justify-between">
                      <span className="text-xs font-mono uppercase">{primaryColor || "#ff0000"}</span>
                      <div className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: primaryColor || "#ff0000" }} />
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-white/60 mb-2">Secondary Color</label>
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <input 
                      type="color" 
                      value={secondaryColor || "#000000"}
                      onChange={(e) => setSecondaryColor(e.target.value)}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                    />
                    <div className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-white h-10 flex items-center justify-between">
                      <span className="text-xs font-mono uppercase">{secondaryColor || "#000000"}</span>
                      <div className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: secondaryColor || "#000000" }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-white/60 mb-2">Footer Text</label>
              <input 
                type="text" 
                value={footerText}
                onChange={(e) => setFooterText(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:border-red-500/50" 
              />
            </div>

            <div className="pt-6 border-t border-white/5">
              <h3 className="font-bold mb-4">Default Tutorial</h3>
              <p className="text-xs text-white/40 mb-4 text-left">Used as a fallback when a tool has no specific tutorial.</p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-white/60 mb-2">Tutorial Title</label>
                  <input 
                    type="text" 
                    value={tutorialTitle}
                    onChange={(e) => setTutorialTitle(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:border-red-500/50" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/60 mb-2">YouTube Video URL</label>
                  <input 
                    type="text" 
                    value={youtubeUrl}
                    onChange={(e) => setYoutubeUrl(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:border-red-500/50" 
                  />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <p className="text-xs text-white/40 text-left">Add a unique description and tutorial video for each tool. Leave fields empty to use defaults.</p>
            
            <div className="flex flex-wrap gap-2">
              {tools.map(tool => (
                <button
                  key={tool}
                  onClick={() => setActiveTool(tool)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border border-white/5 ${
                    activeTool === tool ? "bg-white/10 text-white" : "bg-transparent text-white/40 hover:text-white/60"
                  }`}
                >
                  {tool}
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-white/5">
              <h4 className="text-red-500 font-bold mb-4">{activeTool === "Copy Games" ? "Game Copier" : activeTool}</h4>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-white/60 mb-2">Description for {activeTool}</label>
                  <textarea 
                    className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:border-red-500/50 h-24 resize-none"
                    value={toolSettings[activeTool]?.description || ""}
                    onChange={(e) => updateToolSetting('description', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/60 mb-2">Tutorial Title</label>
                  <input 
                    type="text" 
                    value={toolSettings[activeTool]?.tutorialTitle || `How to use ${activeTool}`}
                    onChange={(e) => updateToolSetting('tutorialTitle', e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:border-red-500/50" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/60 mb-2">Tutorial YouTube URL</label>
                  <input 
                    type="text" 
                    value={toolSettings[activeTool]?.youtubeUrl || ""}
                    onChange={(e) => updateToolSetting('youtubeUrl', e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-white outline-none focus:border-red-500/50" 
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="flex gap-4 mt-8">
          <button
            onClick={handleSave}
            className="flex-1 bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white font-bold py-3 rounded-lg transition-all active:scale-[0.98]"
          >
            Save Changes
          </button>
          <button
            onClick={handleReset}
            className="px-6 bg-white/5 hover:bg-white/10 text-white/60 hover:text-white font-bold py-3 rounded-lg transition-all"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Preview Section */}
      <div className="w-96 sticky top-0">
        <h3 className="text-white/40 font-bold text-sm mb-4 uppercase tracking-widest">Live Preview</h3>
        <div 
          className="border border-white/5 rounded-2xl overflow-hidden backdrop-blur-sm"
          style={{ backgroundColor: secondaryColor || '#1c213166' }}
        >
          <div className="aspect-video bg-black/40 flex items-center justify-center border-b border-white/5 relative overflow-hidden">
             {/* Mock Banner */}
             {bannerUrl ? (
               <img src={bannerUrl} className="absolute inset-0 w-full h-full object-cover" />
             ) : (
               <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60" />
             )}
             <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/40" />
             {!bannerUrl && (
               <div className="w-12 h-12 border border-white/10 flex items-center justify-center text-white/10">
                 <span className="text-[8px] uppercase font-bold">Banner</span>
               </div>
             )}
          </div>
          
          <div className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 overflow-hidden">
                <img src={avatarUrl || founderPhotoAsset.url} className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-white font-bold text-sm italic">{title || currentUser}</span>
                <span className="text-[10px] text-white/40 leading-none">
                  {description || (activeTab === "per-tool" ? "quero que faça igual a esses ai" : "Customize your page")}
                </span>
              </div>
            </div>

            <p className="text-[10px] text-white/60 mb-4 line-clamp-2 text-left">
              {(activeTab === "per-tool" ? toolSettings[activeTool]?.description : description) || "Clone any Roblox game in seconds with our advanced extraction engine."}
            </p>

            <button 
              className="w-full py-2.5 rounded-lg text-xs font-bold border border-white/10 mb-4 transition-colors"
              style={{ 
                backgroundColor: primaryColor || '#000000',
                color: '#ffffff'
              }}
            >
              Sample Button
            </button>

            <div className="text-center">
              <span className="text-[10px] text-white/40">
                {footerText || (activeTab === "per-tool" ? "quero que faça igual a esses ai" : "© 2026 RBLXTOOLS")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
