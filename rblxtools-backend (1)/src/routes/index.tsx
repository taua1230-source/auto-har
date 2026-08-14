import { createFileRoute, Link } from "@tanstack/react-router";
import founderAsset from "@/assets/founder-photo.jpg.asset.json";
import logoAsset from "@/assets/logo-rblx.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RBLXTOOLS - O melhor autohar da atualidade" },
      { name: "description", content: "O melhor autohar da atualidade, sem flag, um painel completo." },
      { property: "og:title", content: "RBLXTOOLS" },
      { property: "og:description", content: "O melhor autohar da atualidade, sem flag, um painel completo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-[#0a0505] text-white font-sans selection:bg-red-500/30 overflow-x-hidden">
      {/* Background Glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-red-900/15 blur-[160px] rounded-full animate-pulse-slow" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-red-900/10 blur-[160px] rounded-full animate-pulse-slow delay-1000" />
      </div>

      <header className="relative z-10 border-b border-white/5 bg-black/40 backdrop-blur-md sticky top-0 animate-fade-in-down">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 overflow-hidden rounded group-hover:scale-110 transition-transform duration-500 shadow-[0_0_20px_rgba(220,38,38,0.4)]">
              <img src={logoAsset.url} alt="Logo" className="w-full h-full object-contain bg-red-600 p-1.5" />
            </div>
            <span className="text-xl font-black tracking-tighter uppercase group-hover:text-red-500 transition-colors duration-500">RBLX Tools</span>
          </div>
          <div className="flex items-center gap-6">
            <Link to="/auth" className="text-sm font-medium text-white/70 hover:text-white transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-red-500 hover:after:w-full after:transition-all">Login</Link>
            <Link to="/auth" className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded text-sm font-bold transition-all shadow-[0_0_25px_rgba(220,38,38,0.4)] hover:shadow-[0_0_35px_rgba(220,38,38,0.6)] hover:scale-105 active:scale-95">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="pt-32 pb-24 px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-[0.2em] text-white/60 mb-8 animate-fade-in shadow-inner">
            <span className="text-red-500 animate-pulse">✦</span> desde 2021 fornecendo os melhores serviços phishing.
          </div>
          
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter mb-8 bg-gradient-to-b from-white via-white to-white/30 bg-clip-text text-transparent uppercase italic animate-fade-in-up">
            RBLXTOOLS
          </h1>
          
          <p className="text-lg md:text-2xl text-white/40 max-w-2xl mx-auto mb-12 font-medium leading-relaxed animate-fade-in-up delay-200">
            O melhor autohar da atualidade, sem flag, um painel completo.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in-up delay-400">
            <Link 
              to="/auth"
              className="bg-red-600 hover:bg-red-700 text-white px-12 py-5 rounded-md text-sm font-black uppercase tracking-widest transition-all shadow-[0_0_40px_rgba(220,38,38,0.4)] hover:shadow-[0_0_60px_rgba(220,38,38,0.6)] flex items-center gap-3 group relative overflow-hidden"
            >
              <span className="relative z-10">começar</span>
              <span className="group-hover:translate-x-2 transition-transform duration-500 relative z-10">→</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </Link>
            <Link 
              to="/auth"
              className="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-12 py-5 rounded-md text-sm font-black uppercase tracking-widest transition-all hover:border-white/20 hover:scale-105 active:scale-95"
            >
              aprender mais
            </Link>
          </div>
        </section>

        {/* Founder Section */}
        <section className="py-12 px-6">
          <Link to="/auth" className="block max-w-3xl mx-auto group animate-fade-in-up delay-600">
            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-8 flex items-center gap-8 backdrop-blur-xl group-hover:bg-white/[0.04] group-hover:border-white/10 transition-all duration-500 shadow-2xl group-hover:shadow-red-900/10">
              <div className="w-20 h-20 rounded-xl overflow-hidden border border-white/10 flex-shrink-0 group-hover:scale-105 transition-transform duration-500 shadow-lg">
                <img src={founderAsset.url} alt="teteus" className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-red-500 uppercase tracking-[0.3em] mb-2">Fundador</div>
                <div className="text-2xl font-black italic uppercase mb-1 tracking-tight group-hover:text-red-500 transition-colors">teteus</div>
                <p className="text-white/40 text-sm font-medium leading-relaxed">A melhor ferramenta autohar de 2026. Qualidade inigualável e performance extrema.</p>
              </div>
            </div>
          </Link>
        </section>

        {/* FAQ Section */}
        <section className="py-20 px-6">
          <div className="max-w-2xl mx-auto bg-white/[0.02] border border-white/5 rounded-2xl p-8 backdrop-blur-md">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-10 rounded-lg bg-red-600/20 border border-red-600/30 flex items-center justify-center text-red-500">
                <span className="font-bold">?</span>
              </div>
              <div>
                <h2 className="text-2xl font-black italic uppercase">Perguntas Frequentes</h2>
                <p className="text-white/40 text-sm">Tudo o que você precisa saber.</p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { 
                  q: "O que é o RBLXTOOLS?", 
                  a: "Somos uma plataforma de auto har, reconhecida como uma das melhores e mais completas da atualidade." 
                },
                { 
                  q: "É seguro usar?", 
                  a: "Com certeza. Contamos com uma das melhores proteções do mercado, garantindo total segurança e discrição em suas operações." 
                },
                { 
                  q: "Como faço para começar?", 
                  a: "É simples: basta se cadastrar em nossa plataforma e começar a criar seus sites agora mesmo." 
                }
              ].map((faq, i) => (
                <div key={i} className="border-b border-white/5 pb-4 group cursor-pointer">
                  <details className="group">
                    <summary className="flex items-center justify-between text-white/60 group-hover:text-white transition-colors list-none">
                      <span className="font-bold text-sm uppercase italic">{faq.q}</span>
                      <span className="text-white/20 group-hover:text-red-500 transition-colors group-open:rotate-180 duration-300">↓</span>
                    </summary>
                    <p className="mt-3 text-white/40 text-sm leading-relaxed animate-fade-in">
                      {faq.a}
                    </p>
                  </details>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 px-6 text-center">
          <div className="animate-fade-in-up delay-700">
            <h2 className="text-3xl font-black italic uppercase mb-2">Avaliações</h2>
            <p className="text-white/40 text-sm mb-12">O que nossos usuários dizem.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              { user: "toolsks", text: "uma ferramenta ótima, domínio bom e não dá aviso no Discord. Gostei muito.", delay: "delay-800" },
              { user: "paulo", text: "Bom, sobre o link de referência, eu peço que vocês renovam a mensagem de indicação que aparece na tela de login.", delay: "delay-900" },
              { user: "secrettools", text: "Ferramenta ótima, nunca tive problema usando esse painel.", delay: "delay-1000" }
            ].map((t, i) => (
              <div key={i} className={`bg-white/[0.02] border border-white/5 rounded-2xl p-8 text-left backdrop-blur-md hover:bg-white/[0.04] transition-all group animate-fade-in-up ${t.delay} hover:border-red-500/30 hover:scale-105 duration-500`}>
                <div className="text-red-500 mb-6 text-2xl font-serif">""</div>
                <p className="text-white/60 text-sm leading-relaxed mb-8 min-h-[60px]">{t.text}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-black italic uppercase text-sm group-hover:text-red-500 transition-colors">{t.user}</div>
                    <div className="text-[10px] text-white/30 uppercase tracking-widest">usuário</div>
                  </div>
                  <div className="flex gap-0.5 text-red-500">
                    {"★★★★★".split("").map((s, j) => <span key={j} className="text-xs">{s}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="relative z-10 py-12 border-t border-white/5 bg-black/40">
        <div className="container mx-auto px-6 text-center">
          <p className="text-white/20 text-[10px] font-bold uppercase tracking-[0.2em]">
            © 2026 RBLXTOOLS. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
