import React, { useState, useEffect } from 'react';
import { 
  ChevronRight, Wine, Crown, ScrollText, Users, Award, 
  CheckCircle2, Menu, X, Instagram, Linkedin, MessageCircle,
  Play, ShieldCheck, Star, HelpCircle
} from 'lucide-react';

// Cores Oficiais da Identidade Visual
const THEME = {
  bordo: '#370C0C',
  ouro: '#B08F45',
  sombra: '#0C0C0C',
  pergaminho: '#F4F1E6',
  verde: '#2A3905'
};

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});

  // Configuração da Triagem (Seção 6)
  const questions = [
    {
      id: 'perfil',
      title: "Como deseja ser lembrado por quem recebe o presente?",
      options: [
        { label: "Parceiro estratégico e sólido", icon: <Award className="w-6 h-6" /> },
        { label: "Líder sofisticado e detalhista", icon: <Crown className="w-6 h-6" /> },
        { label: "Guardião de história e legado", icon: <ScrollText className="w-6 h-6" /> }
      ]
    },
    {
      id: 'relacao',
      title: "Qual o peso da aliança que estamos a selar?",
      options: [
        { label: "Contrato decisivo", icon: <Users className="w-6 h-6" /> },
        { label: "Reconhecimento de longo prazo", icon: <CheckCircle2 className="w-6 h-6" /> },
        { label: "Marco histórico da empresa", icon: <Wine className="w-6 h-6" /> }
      ]
    }
  ];

  const handleNext = (option) => {
    setAnswers({ ...answers, [questions[step].id]: option });
    setStep(step + 1);
  };

  return (
    <div className="min-h-screen bg-[#0C0C0C] text-[#F4F1E6] font-['Montserrat'] selection:bg-[#B08F45] selection:text-[#0C0C0C]">
      
      {/* HEADER / NAVIGATION */}
      <nav className="fixed w-full z-50 bg-[#0C0C0C]/90 backdrop-blur-md border-b border-[#B08F45]/20">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 border border-[#B08F45] flex items-center justify-center font-['Cormorant_Garamond'] text-xl font-bold text-[#B08F45]">AR</div>
            <span className="font-['Cormorant_Garamond'] text-xl tracking-[0.2em] font-semibold hidden md:block uppercase">Adega Real</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-xs uppercase tracking-widest font-semibold">
            <a href="#proposta" className="hover:text-[#B08F45] transition-colors">O Conceito</a>
            <a href="#triagem" className="hover:text-[#B08F45] transition-colors">O Ritual</a>
            <a href="#niveis" className="hover:text-[#B08F45] transition-colors">Coleções</a>
            <a href="https://wa.me/seunumeroaqui" className="bg-[#B08F45] text-[#0C0C0C] px-6 py-2 hover:bg-[#F4F1E6] transition-colors">Consultoria VIP</a>
          </div>

          <button className="md:hidden text-[#B08F45]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#0C0C0C] flex flex-col items-center justify-center gap-8 text-xl font-['Cormorant_Garamond'] uppercase tracking-widest">
          <a href="#proposta" onClick={() => setIsMenuOpen(false)}>O Conceito</a>
          <a href="#triagem" onClick={() => setIsMenuOpen(false)}>O Ritual</a>
          <a href="#niveis" onClick={() => setIsMenuOpen(false)}>Coleções</a>
          <a href="https://wa.me/seunumeroaqui" className="text-[#B08F45]">Consultoria VIP</a>
        </div>
      )}

      {/* SECTION 1: HERO */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
            {/* Placeholder for Luxury Background Image */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0C0C0C] via-transparent to-transparent z-10"></div>
            <img src="https://images.unsplash.com/photo-1510850463344-d9cd1835435d?auto=format&fit=crop&q=80" alt="Vinho de Luxo" className="w-full h-full object-cover" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div className="animate-in fade-in slide-in-from-left-8 duration-1000">
            <h2 className="text-[#B08F45] uppercase tracking-[0.4em] text-sm mb-6 block font-bold">Adega Real — Herança e Poder</h2>
            <h1 className="font-['Cormorant_Garamond'] text-6xl md:text-8xl leading-[0.9] mb-8">
                Símbolos de Poder para <span className="italic">Alianças Eternas.</span>
            </h1>
            <p className="text-lg md:text-xl text-[#F4F1E6]/80 max-w-lg mb-10 leading-relaxed">
                O mercado entrega brindes descartáveis. Nós selamos a autoridade da sua marca em rituais de exclusividade que permanecem.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#triagem" className="bg-[#B08F45] text-[#0C0C0C] px-10 py-5 font-bold uppercase tracking-widest hover:bg-[#F4F1E6] transition-all text-center">Agendar Reunião Estratégica</a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: VSL */}
      <section className="py-24 bg-[#370C0C]/10 border-y border-[#B08F45]/10">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-['Cormorant_Garamond'] text-4xl md:text-5xl mb-4 text-[#B08F45]">A Narrativa do Legado</h2>
            <p className="text-[#F4F1E6]/60 uppercase tracking-widest text-xs">Entenda como transformamos Enologia em Posicionamento</p>
          </div>
          <div className="aspect-video bg-black/40 border border-[#B08F45]/20 relative group cursor-pointer overflow-hidden">
             <div className="absolute inset-0 flex items-center justify-center z-10 group-hover:scale-110 transition-transform duration-500">
                <div className="w-20 h-20 bg-[#B08F45] rounded-full flex items-center justify-center text-[#0C0C0C]">
                    <Play fill="currentColor" size={32} />
                </div>
             </div>
             <img src="https://images.unsplash.com/photo-1506377247377-2a5b3b0ca7ef?auto=format&fit=crop&q=80" alt="Video Thumbnail" className="w-full h-full object-cover opacity-50" />
          </div>
        </div>
      </section>

      {/* SECTION 3: O INIMIGO */}
      <section id="proposta" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-['Cormorant_Garamond'] text-4xl md:text-6xl mb-8 leading-tight">
                O Banimento para o <span className="text-[#B08F45] italic">Esquecimento.</span>
            </h2>
            <div className="space-y-6 text-[#F4F1E6]/70 text-lg">
                <p>Logos coladas em caixas sem alma são ignoradas minutos após o recebimento. Elas são banidas para o fundo de gavetas ou prateleiras escondidas.</p>
                <p className="border-l-2 border-[#B08F45] pl-6 italic text-[#F4F1E6]">"É um investimento que vira estorvo visual para quem recebe."</p>
                <p>A Adega Real constrói símbolos que exigem ser expostos. Criamos o objeto que ocupa o lugar de honra na estante, tornando a sua marca onipresente.</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div className="bg-[#370C0C]/20 p-8 border border-[#B08F45]/10 flex flex-col justify-end h-64 group hover:border-[#B08F45] transition-colors">
                <span className="text-[#B08F45] font-['Cormorant_Garamond'] text-4xl mb-4">01</span>
                <p className="uppercase tracking-tighter text-xs font-bold">Sem Identidade</p>
             </div>
             <div className="bg-[#B08F45]/10 p-8 border border-[#B08F45]/10 flex flex-col justify-end h-64 mt-12 group hover:border-[#B08F45] transition-colors">
                <span className="text-[#B08F45] font-['Cormorant_Garamond'] text-4xl mb-4">02</span>
                <p className="uppercase tracking-tighter text-xs font-bold">Invisibilidade</p>
             </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: TRIAGEM INTERATIVA */}
      <section id="triagem" className="py-24 bg-[#0C0C0C] relative">
        <div className="max-w-4xl mx-auto px-6 border border-[#B08F45]/30 p-12 relative z-10 bg-[#0C0C0C]/50 backdrop-blur-sm">
          {step < questions.length ? (
            <div className="animate-in fade-in duration-700">
               <div className="flex justify-center gap-2 mb-12">
                  {[0, 1].map((i) => (
                    <div key={i} className={`h-1 w-12 transition-all duration-500 ${step >= i ? 'bg-[#B08F45]' : 'bg-gray-800'}`} />
                  ))}
               </div>
               <h2 className="font-['Cormorant_Garamond'] text-4xl md:text-5xl text-[#B08F45] mb-12 text-center leading-tight">
                 {questions[step].title}
               </h2>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 {questions[step].options.map((opt, idx) => (
                   <button
                     key={idx}
                     onClick={() => handleNext(opt.label)}
                     className="group p-8 border border-[#B08F45]/20 bg-white/5 hover:bg-[#370C0C]/40 hover:border-[#B08F45] transition-all duration-300 flex flex-col items-center text-center gap-6"
                   >
                     <div className="text-[#B08F45] group-hover:scale-110 transition-transform duration-300">
                       {opt.icon}
                     </div>
                     <span className="text-xs uppercase tracking-[0.2em] font-bold">{opt.label}</span>
                   </button>
                 ))}
               </div>
            </div>
          ) : (
            <div className="animate-in zoom-in-95 duration-1000 text-center">
              <h2 className="font-['Cormorant_Garamond'] text-5xl md:text-7xl text-[#B08F45] mb-6">Seu Ritual de Legado</h2>
              <p className="text-lg mb-12 opacity-80 max-w-2xl mx-auto">
                Para o perfil <span className="text-[#B08F45] font-bold">"{answers.perfil}"</span>, desenhámos uma jornada de impacto irreversível:
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 text-left">
                  {[
                    { s: "01", t: "Curadoria", d: "Diagnóstico da história que a aliança exige contar." },
                    { s: "02", t: "Alquimia", d: "A escolha do vinho com a densidade exata da sua marca." },
                    { s: "03", t: "Símbolos", d: "Construção da narrativa visual em rótulos barrocos." },
                    { s: "04", t: "Instalação", d: "O ritual de entrega que garante a imortalidade do gesto." }
                  ].map((item, i) => (
                    <div key={i} className="p-4 bg-white/5 border border-[#B08F45]/10">
                        <span className="font-['Cormorant_Garamond'] text-[#B08F45] text-xl mb-1 block">{item.s}</span>
                        <h4 className="text-[10px] uppercase font-black tracking-tighter mb-1">{item.t}</h4>
                        <p className="text-[9px] leading-tight opacity-50">{item.d}</p>
                    </div>
                  ))}
              </div>
              <a href="https://wa.me/seunumeroaqui" className="inline-flex items-center gap-3 bg-[#B08F45] text-[#0C0C0C] px-12 py-5 font-bold uppercase tracking-widest hover:bg-[#F4F1E6] transition-all">
                Apresentar ao Especialista <ChevronRight size={18} />
              </a>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 7: NÍVEIS (COLEÇÕES) */}
      <section id="niveis" className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="font-['Cormorant_Garamond'] text-4xl md:text-5xl text-center mb-16">Segmentação de Legado</h2>
        <div className="grid md:grid-cols-3 gap-8">
            {[
                { name: "Selo Real", focus: "Relacionamento Contínuo", features: ["Rótulo Personalizado", "Curadoria Enológica", "Certificado Simples"] },
                { name: "Aliança Barroca", focus: "Parceiros Estratégicos", features: ["Caixa Esculpida", "Lacre em Cera", "Narrativa de Herança", "Consultoria VIP"] },
                { name: "Coroa de Diamantina", focus: "Ultra-Luxo / M&A", features: ["Safra Histórica", "Detalhes em Ouro", "Símbolo em Relevo", "Concierge Exclusivo"] }
            ].map((col, i) => (
                <div key={i} className={`p-10 border border-[#B08F45]/20 flex flex-col h-full ${i === 1 ? 'bg-[#370C0C]/20 border-[#B08F45]' : 'bg-white/5'}`}>
                    <h3 className="font-['Cormorant_Garamond'] text-3xl mb-2 text-[#B08F45]">{col.name}</h3>
                    <p className="text-[10px] uppercase tracking-widest mb-8 opacity-60">{col.focus}</p>
                    <ul className="space-y-4 mb-12 flex-grow">
                        {col.features.map((f, j) => (
                            <li key={j} className="flex items-center gap-3 text-xs">
                                <ShieldCheck size={14} className="text-[#B08F45]" />
                                {f}
                            </li>
                        ))}
                    </ul>
                    <a href="#triagem" className="block text-center border border-[#B08F45] py-4 text-xs font-bold uppercase hover:bg-[#B08F45] hover:text-[#0C0C0C] transition-all">Consultar Disponibilidade</a>
                </div>
            ))}
        </div>
      </section>

      {/* SECTION 8: PROVA SOCIAL */}
      <section className="py-24 bg-[#F4F1E6] text-[#0C0C0C]">
        <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-12">
                {[
                    { q: "Não foi um brinde. Foi o reconhecimento de uma década. A garrafa está na minha estante principal até hoje.", n: "CEO, Grupo de Investimentos" },
                    { q: "O impacto foi imediato. O cliente sentiu-se enxergado em cada detalhe. Fechamos o contrato ali.", n: "Diretora Comercial, Tech Global" },
                    { q: "A estética barroca comunica um peso que palavras não conseguem. É puro posicionamento de poder.", n: "Fundador, Escritório de Advocacia" }
                ].map((t, i) => (
                    <div key={i} className="flex flex-col gap-6 border-l border-[#B08F45] pl-8">
                        <div className="flex gap-1 text-[#B08F45]">
                            {[...Array(5)].map((_, s) => <Star key={s} size={14} fill="currentColor" />)}
                        </div>
                        <p className="font-['Cormorant_Garamond'] text-2xl italic leading-relaxed">"{t.q}"</p>
                        <p className="text-[10px] font-bold uppercase tracking-widest">{t.n}</p>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* SECTION 10: FAQ */}
      <section className="py-24 px-6 max-w-4xl mx-auto">
        <h2 className="font-['Cormorant_Garamond'] text-4xl text-center mb-16 text-[#B08F45]">Esclarecimentos</h2>
        <div className="space-y-8">
            {[
                { q: "Existe pedido mínimo?", a: "Focamos na qualidade da aliança. Atendemos desde uma única unidade exclusiva para um CEO específico até lotes numerados para eventos seletos." },
                { q: "Qual o prazo de criação?", a: "O ritual exige tempo. Projetos personalizados levam de 15 a 30 dias para a maturação total da narrativa visual e física." },
                { q: "Posso escolher o vinho?", a: "Nossa curadoria é técnica. Sugerimos o rótulo que melhor comunica o peso da sua mensagem, garantindo harmonia entre líquido e símbolo." }
            ].map((item, i) => (
                <div key={i} className="border-b border-[#B08F45]/20 pb-8">
                    <h4 className="flex items-center gap-3 text-[#B08F45] font-bold uppercase text-xs mb-4">
                        <HelpCircle size={16} /> {item.q}
                    </h4>
                    <p className="text-sm opacity-70 leading-relaxed">{item.a}</p>
                </div>
            ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-32 bg-[#370C0C] text-center px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#B08F45] to-transparent"></div>
        <div className="max-w-4xl mx-auto relative z-10">
            <h2 className="font-['Cormorant_Garamond'] text-5xl md:text-7xl mb-8 leading-tight">
                O mercado entrega brindes. <br />
                <span className="text-[#B08F45]">Nós construímos símbolos.</span>
            </h2>
            <p className="text-xl opacity-80 mb-12 max-w-2xl mx-auto">Sua próxima aliança estratégica começa com um diagnóstico de intenção. Fale agora com a nossa curadoria VIP.</p>
            <a href="https://wa.me/seunumeroaqui" className="inline-flex items-center gap-4 bg-[#B08F45] text-[#0C0C0C] px-14 py-6 font-bold uppercase tracking-[0.2em] hover:bg-[#F4F1E6] transition-all group">
                Iniciar Diagnóstico VIP <MessageCircle className="group-hover:rotate-12 transition-transform" />
            </a>
            <p className="mt-8 text-[10px] uppercase tracking-[0.3em] opacity-40 italic">Para quem não aceita ser invisível.</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 border-t border-[#B08F45]/10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:row justify-between items-center gap-8">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 border border-[#B08F45] flex items-center justify-center font-['Cormorant_Garamond'] text-sm">AR</div>
                <span className="font-['Cormorant_Garamond'] uppercase tracking-widest text-sm">Adega Real © 2024</span>
            </div>
            <div className="flex gap-6">
                <Instagram size={20} className="hover:text-[#B08F45] cursor-pointer transition-colors" />
                <Linkedin size={20} className="hover:text-[#B08F45] cursor-pointer transition-colors" />
            </div>
            <div className="text-[10px] opacity-40 uppercase tracking-widest">Herança mineira • Estética Barroca</div>
        </div>
      </footer>

      {/* FLOAT CTA BUTTON */}
      <a href="https://wa.me/seunumeroaqui" className="fixed bottom-8 right-8 z-50 bg-[#25D366] p-4 rounded-full shadow-2xl hover:scale-110 transition-transform">
        <MessageCircle size={28} color="white" fill="white" />
      </a>

    </div>
  );
};

export default App;
