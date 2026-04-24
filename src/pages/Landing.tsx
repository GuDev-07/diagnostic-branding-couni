import React from "react";
import { ArrowRight, BarChart3, BrainCircuit } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { Button } from "../components/Button";

interface LandingProps {
  key?: React.Key;
  onStart: () => void;
}

export function Landing({ onStart }: LandingProps) {
  return (
    <PageTransition className="min-h-screen flex flex-col pt-12 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
      <header className="flex items-center justify-between py-6 mb-12 md:mb-24">
        <div className="flex items-center gap-2 text-forest-dark font-bold text-xl tracking-tight">
          <BrainCircuit className="w-6 h-6 text-forest" />
          <span>Diagnóstico Estratégico</span>
        </div>
      </header>

      <main className="flex-1 flex flex-col md:flex-row items-center justify-center gap-16 md:gap-24">
        <div className="flex-1 max-w-2xl space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/5 text-forest font-medium text-sm border border-forest/10 uppercase tracking-widest">
            <BarChart3 className="w-4 h-4" /> Avaliação Gratuita
          </div>
          
          <h1 className="text-5xl md:text-7xl font-semibold text-black tracking-tight leading-[1.05]">
            Maturidade em <span className="text-forest">Marketing</span> & <span className="text-forest">IA</span>.
          </h1>
          
          <p className="text-lg md:text-xl text-black/60 max-w-lg leading-relaxed font-light">
            Descubra o nível de maturidade do seu negócio. Receba um diagnóstico completo em poucos minutos e identifique as melhores oportunidades de crescimento usando Inteligência Artificial.
          </p>

          <div className="pt-4">
            <Button size="lg" onClick={onStart} className="gap-2 group shadow-xl shadow-forest/20">
              Iniciar Diagnóstico 
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <p className="text-sm text-black/40 mt-4 font-medium uppercase tracking-widest">Leva apenas 3 minutos</p>
          </div>
        </div>

        <div className="flex-1 flex justify-center items-center w-full max-w-md md:max-w-none relative">
            {/* Minimalist Graphic representation */}
            <div className="absolute inset-0 bg-forest/5 rounded-[40px] rotate-3 scale-105" />
            <div className="w-full aspect-square md:aspect-[4/3] bg-white rounded-[32px] shadow-2xl relative overflow-hidden border border-black/5 flex flex-col justify-end p-8">
               <div className="w-full h-1/2 bg-gradient-to-t from-forest/10 to-transparent absolute bottom-0 left-0" />
               <div className="w-full flex items-end gap-4 h-48 z-10">
                  <div className="w-1/4 bg-forest/20 rounded-t-xl h-1/3" />
                  <div className="w-1/4 bg-forest/40 rounded-t-xl h-1/2" />
                  <div className="w-1/4 bg-forest/60 rounded-t-xl h-3/4" />
                  <div className="w-1/4 bg-forest rounded-t-xl h-full shadow-[0_0_30px_rgba(15,61,46,0.3)] relative">
                    <div className="absolute -top-4 right-2 bg-white text-forest text-xs font-bold px-2 py-1 rounded-md shadow-md animate-bounce">IA</div>
                  </div>
               </div>
            </div>
        </div>
      </main>
    </PageTransition>
  );
}
