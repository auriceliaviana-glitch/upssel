/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { CheckCircle2, AlertTriangle, Star, Gift, Calculator, MessageSquare, Smartphone, Flame, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  useEffect(() => {
    // Load Hotmart Checkout Elements script
    const script = document.createElement('script');
    script.src = 'https://checkout.hotmart.com/lib/hotmart-checkout-elements.js';
    script.async = true;
    script.onload = () => {
      // @ts-ignore - checkoutElements is global from the script
      if (window.checkoutElements) {
        // @ts-ignore
        window.checkoutElements.init('salesFunnel').mount('#hotmart-sales-funnel');
      }
    };
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800">
      {/* Top Urgent Banner */}
      <div className="bg-orange-500 text-white py-2 text-center text-xs font-bold uppercase tracking-wider px-4">
        ⚠️ ESPERE! A SUA COMPRA AINDA NÃO ESTÁ CONCLUÍDA...
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Progress Bar */}
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center gap-2 text-green-600 font-bold mb-2">
            <CheckCircle2 size={20} />
            <span>Passo 2 de 3</span>
          </div>
          <div className="w-full max-w-md bg-slate-100 h-3 rounded-full overflow-hidden border border-slate-200">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '80%' }}
              className="bg-green-500 h-full"
            />
          </div>
          <span className="text-xs text-slate-500 mt-1 font-bold">80%</span>
        </div>

        {/* Warning Box */}
        <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-6 text-center mb-12 shadow-sm">
          <div className="flex items-center justify-center gap-2 text-yellow-700 font-bold mb-2">
            <AlertTriangle size={20} />
            <h2 className="text-lg text-yellow-800">A sua compra ainda não está concluída.</h2>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            Leia tudo com atenção — esta página desaparecerá se a fechar.<br />
            Não feche esta página — esta oferta aparece apenas <span className="underline font-bold italic">uma vez!</span>
          </p>
        </div>

        {/* Main Headline */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight mb-6">
            Agora aprenda a vender os seus <br />
            <span className="text-green-600">amigurumis todos os dias</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Descubra como vender as suas peças usando apenas o <span className="font-bold">Instagram</span> e o <span className="font-bold">WhatsApp</span>, mesmo que esteja a começar do zero.
          </p>
          <div className="mt-10 rounded-3xl overflow-hidden shadow-2xl max-w-2xl mx-auto border-4 border-white">
            <img 
              src="https://iili.io/BKdhFne.png" 
              alt="Treino Venda Amigurumis" 
              className="w-full h-auto object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* What you will learn */}
        <div className="bg-blue-50/50 rounded-3xl p-8 md:p-12 mb-16 border border-blue-100">
          <h3 className="text-xl font-bold flex items-center gap-3 mb-8">
            <span className="bg-red-500 text-white p-1 rounded-full">
              <CheckCircle2 size={16} />
            </span>
            O que vai aprender:
          </h3>
          <ul className="space-y-4">
            {[
              "Como criar um Instagram que atrai clientes",
              "O que publicar para receber encomendas",
              "Como transformar mensagens em vendas reais",
              "Como responder a clientes e fechar vendas",
              "Como definir o preço certo para ter lucro"
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-4 text-slate-700 font-medium">
                <div className="mt-1 bg-green-500 w-5 h-5 rounded-full flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* The Problem */}
        <div className="max-w-2xl mx-auto text-center mb-16 px-4">
          <h4 className="text-lg font-bold text-slate-900 mb-4 flex items-center justify-center gap-2">
            <AlertTriangle size={20} className="text-yellow-500" />
            O grande problema...
          </h4>
          <p className="text-slate-600 leading-relaxed">
            Muitas pessoas sabem criar amigurumis lindos, mas <span className="text-red-600 font-bold underline">não sabem como as vender</span>. De nada serve ter peças perfeitas se ninguém as compra.
          </p>
        </div>

        {/* Special Offer Card */}
        <div className="relative max-w-md mx-auto mb-20">
          <div className="absolute -top-3 right-4 bg-orange-200 text-orange-800 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter border border-orange-300 z-10">
            Oferta Única
          </div>
          <div className="bg-orange-50 border-2 border-orange-100 rounded-3xl p-8 text-center shadow-xl shadow-orange-100/50">
            <h3 className="text-xl font-black text-slate-900 uppercase tracking-widest mb-1">Oferta Especial</h3>
            <p className="text-xs text-slate-500 mb-6">(Apenas nesta página)</p>
            
            <div className="mb-8">
              <span className="text-red-500 line-through text-lg font-bold">De 47€</span>
              <div className="text-4xl md:text-5xl font-black text-green-600 mt-1">
                Hoje apenas 17€
              </div>
            </div>

            <ul className="text-left space-y-3 mb-8 max-w-[240px] mx-auto">
              <li className="flex items-center gap-2 text-sm font-bold text-slate-700">
                <CheckCircle2 size={16} className="text-green-500" />
                Pagamento único
              </li>
              <li className="flex items-center gap-2 text-sm font-bold text-slate-700">
                <CheckCircle2 size={16} className="text-green-500" />
                Acesso imediato
              </li>
              <li className="flex items-center gap-2 text-sm font-bold text-slate-700">
                <CheckCircle2 size={16} className="text-green-500" />
                Complemento perfeito
              </li>
            </ul>

            <a 
              href="https://pay.hotmart.com/N105186513Y?checkoutMode=10" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block w-full text-center bg-green-500 hover:bg-green-600 text-white font-black py-4 rounded-xl transition-all transform hover:scale-105 shadow-lg shadow-green-200 uppercase tracking-wide"
            >
              Sim, eu quero aproveitar!
            </a>
          </div>
        </div>

        {/* Testimonials */}
        <div className="bg-slate-50 rounded-3xl p-8 md:p-12 mb-16 border border-slate-200">
          <h3 className="text-2xl font-black text-center mb-12 flex items-center justify-center gap-3">
            ✨ O que dizem as nossas alunas
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Maria João P.", text: "Depois de aplicar o que aprendi, comecei a receber encomendas quase todos os dias pelo WhatsApp." },
              { name: "Ana Beatriz F.", text: "Tinha vergonha de vender. Agora sei exatamente o que publicar e como responder aos clientes." },
              { name: "Inês M.", text: "Finalmente aprendi a definir os preços certos e parei de vender as minhas peças demasiado barato." }
            ].map((t, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                <div className="flex gap-1 text-yellow-400 mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} size={14} fill="currentColor" />)}
                </div>
                <p className="text-sm text-slate-600 italic mb-4 leading-relaxed">"{t.text}"</p>
                <p className="text-xs font-bold text-slate-900">— {t.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Attention Box */}
        <div className="bg-red-50 border border-red-100 rounded-3xl p-8 md:p-12 text-center mb-16">
          <h3 className="text-2xl font-black text-red-600 uppercase flex items-center justify-center gap-2 mb-6">
            <Flame size={28} /> ATENÇÃO!
          </h3>
          <p className="text-slate-700 mb-4">Apenas nesta página, pode garantir o treino</p>
          <p className="text-xl md:text-2xl font-black text-slate-900 mb-6">
            Venda os Seus Amigurumis Todos os Dias <span className="text-green-600">por apenas 17€</span>.
          </p>
          <p className="text-red-600 font-bold text-sm max-w-md mx-auto leading-relaxed">
            Se fechar ou sair desta página, esta oferta exclusiva não voltará a aparecer.
          </p>
        </div>

        {/* Bonuses */}
        <div className="bg-green-50/30 border-2 border-green-100 rounded-3xl p-8 md:p-12 mb-16 relative overflow-hidden">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-black text-green-600 uppercase flex items-center justify-center gap-2 mb-2">
              <Gift size={24} /> BÓNUS EXCLUSIVOS — 100% GRATUITOS
            </h3>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Ao garantir o treino hoje, também recebe:</p>
            <div className="inline-block bg-green-600 text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg animate-pulse">
              Total em Bónus: 70€ — PARA SI: 0€
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                title: "Guiões de Stories que Vendem", 
                desc: "Transforme os seus stories em ferramentas de venda com guiões validados que geram desejo imediato.",
                icon: <Smartphone className="text-blue-500" />,
                img: "https://iili.io/BqWXfBp.png",
                value: "27€"
              },
              { 
                title: "Mensagens Prontas para WhatsApp", 
                desc: "Modelos prontos para transformar o interesse em vendas de forma natural, sem pressão e com profissionalismo.",
                icon: <MessageSquare className="text-green-500" />,
                img: "https://iili.io/BqWJpjt.png",
                value: "19€"
              },
              { 
                title: "Top Amigurumis que Mais Vendem", 
                desc: "Descubra as peças com maior procura no mercado e foque o seu trabalho no que realmente gera vendas rápidas.",
                icon: <TrendingUp className="text-orange-500" />,
                img: "https://iili.io/BqWrGUb.png",
                value: "24€"
              }
            ].map((b, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-md border border-slate-100 flex flex-col">
                <div className="relative">
                  <div className="absolute top-2 left-2 z-10 bg-white/90 backdrop-blur-sm text-[10px] font-bold px-2 py-1 rounded-md flex items-center gap-1 shadow-sm">
                    <Gift size={10} className="text-red-500" /> BÓNUS {i + 1}
                  </div>
                  <div className="absolute top-2 right-2 z-10 bg-green-500 text-white text-[10px] font-black px-2 py-1 rounded-md shadow-sm">
                    GRÁTIS
                  </div>
                  <div className="h-48 bg-slate-50 flex items-center justify-center p-4">
                    <img 
                      src={b.img} 
                      alt={b.title} 
                      className="max-w-full max-h-full object-contain drop-shadow-md" 
                      referrerPolicy="no-referrer" 
                    />
                  </div>
                </div>
                <div className="p-6 flex-grow flex flex-col items-center text-center">
                  <div className="mb-3">{b.icon}</div>
                  <h4 className="font-bold text-slate-900 mb-1 leading-tight">{b.title}</h4>
                  <div className="flex flex-col items-center mb-4 bg-slate-50 w-full py-3 rounded-xl border border-slate-100">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Valor Original</span>
                    <span className="text-xl font-black text-red-500 line-through decoration-2">{b.value}</span>
                    <span className="text-[10px] font-bold text-green-600 mt-1 bg-green-50 px-2 py-0.5 rounded-full border border-green-100">HOJE: GRÁTIS</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-xs font-bold border border-green-200">
              <CheckCircle2 size={14} />
              Estes 3 bónus são seus 100% grátis ao garantir o treino hoje!
            </div>
          </div>
        </div>

        {/* HOTMART - Sales Funnel Widget */}
        <div className="mb-16">
          <div id="hotmart-sales-funnel"></div>
        </div>

        {/* Footer */}
        <footer className="text-center py-12 border-t border-slate-100">
          <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">
            © {new Date().getFullYear()} - VENDA OS SEUS AMIGURUMIS TODOS OS DIAS
          </p>
        </footer>
      </div>
    </div>
  );
}
