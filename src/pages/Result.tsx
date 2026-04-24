import React from "react";
import { ArrowDownToLine, Users, CheckCircle2, AlertTriangle, Lightbulb } from "lucide-react";
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";
import { PageTransition } from "../components/PageTransition";
import { Card, CardContent, CardHeader, CardTitle } from "../components/Card";
import { Button } from "../components/Button";
import { DiagnosticResult } from "../types";
import { cn } from "../utils/cn";

interface ResultProps {
  key?: React.Key;
  result: DiagnosticResult;
  onReset: () => void;
}

export function Result({ result, onReset }: ResultProps) {
  
  const getScoreColor = (score: number) => {
    if (score >= 4) return "text-green-500";
    if (score >= 3) return "text-yellow-500";
    return "text-red-500";
  };

  return (
    <PageTransition className="min-h-screen py-12 px-6 max-w-6xl mx-auto">
      <header className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight text-forest-dark mb-2">Seu Relatório Estratégico</h1>
          <p className="text-black/60 font-light text-lg">Gerado com base nas suas respostas exclusivas.</p>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="outline" className="gap-2">
            <ArrowDownToLine className="w-4 h-4" /> Baixar PDF
          </Button>
          <Button className="gap-2 shadow-xl shadow-forest/20">
            <Users className="w-4 h-4" /> Falar com Especialista
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        
        {/* Score Card */}
        <div className="md:col-span-1 flex flex-col gap-6">
           <Card className="flex-1 bg-forest text-white border-none py-6">
            <CardHeader className="pb-2">
              <CardTitle className="text-white/80 text-sm font-bold tracking-widest uppercase">Maturidade Geral</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center pt-8 pb-4">
              <div className="relative">
                <svg className="w-48 h-48 transform -rotate-90">
                  <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-white/10" />
                  <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="8" fill="transparent"
                    strokeDasharray={88 * 2 * Math.PI}
                    strokeDashoffset={88 * 2 * Math.PI * (1 - result.overallScore / 5)}
                    className="text-white shadow-[0_0_10px_#fff] transition-all duration-1000 ease-out" 
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-6xl font-bold font-mono tracking-tighter">{result.overallScore.toFixed(1)}</span>
                  <span className="text-white/60 font-medium text-sm mt-1">/ 5.0</span>
                </div>
              </div>
              <div className="mt-8 text-center">
                <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white font-medium tracking-wide uppercase text-sm border border-white/20">
                  Nível {result.level}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Radar Chart */}
        <Card className="md:col-span-2">
           <CardHeader>
             <CardTitle className="text-lg">Desempenho por Pilar</CardTitle>
           </CardHeader>
           <CardContent className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="75%" data={result.pillarScores}>
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis dataKey="pillarTitle" tick={{ fill: '#6b7280', fontSize: 10, fontWeight: 500 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 5]} tick={{ fill: '#9ca3af', fontSize: 10 }} />
                  <Radar name="Maturidade" dataKey="score" stroke="#0f3d2e" fill="#0f3d2e" fillOpacity={0.2} />
                </RadarChart>
              </ResponsiveContainer>
           </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        <Card className="bg-white">
          <CardHeader>
             <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <CardTitle className="text-xl">Pontos Fortes</CardTitle>
             </div>
             <p className="text-sm text-black/50">Onde sua empresa está se destacando.</p>
          </CardHeader>
          <CardContent>
             <ul className="space-y-4">
               {result.strengths.map((s, i) => (
                 <li key={i} className="flex gap-3 text-black/80">
                   <div className="shrink-0 w-1.5 h-1.5 rounded-full bg-green-500 mt-2" />
                   <span className="leading-relaxed">{s}</span>
                 </li>
               ))}
             </ul>
          </CardContent>
        </Card>

        <Card className="bg-white border-red-500/10">
          <CardHeader>
             <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                <CardTitle className="text-xl">Pontos de Atenção</CardTitle>
             </div>
             <p className="text-sm text-black/50">Onde há maior risco perder oportunidades.</p>
          </CardHeader>
          <CardContent>
             <ul className="space-y-4">
               {result.improvements.map((s, i) => (
                 <li key={i} className="flex gap-3 text-black/80">
                   <div className="shrink-0 w-1.5 h-1.5 rounded-full bg-red-500 mt-2" />
                   <span className="leading-relaxed">{s}</span>
                 </li>
               ))}
             </ul>
          </CardContent>
        </Card>

        <Card className="md:col-span-2 bg-[#0a1a14] border-none text-white">
          <CardHeader>
             <div className="flex items-center gap-2 mb-2">
                <Lightbulb className="w-5 h-5 text-[#fde047]" />
                <CardTitle className="text-xl text-white">Recomendações Estratégicas</CardTitle>
             </div>
             <p className="text-sm text-white/60">Passos práticos focados em Inteligência Artificial e conversão.</p>
          </CardHeader>
          <CardContent>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-4">
               {result.recommendations.map((r, i) => (
                 <div key={i} className="bg-white/5 p-4 rounded-2xl border border-white/10">
                   <div className="text-xs font-mono text-white/40 mb-2">Ação {i + 1}</div>
                   <p className="text-white/90 font-light leading-relaxed">{r}</p>
                 </div>
               ))}
             </div>
          </CardContent>
        </Card>
      </div>

      <div className="text-center pb-12">
        <Button variant="ghost" onClick={onReset} className="text-black/50 hover:text-black">
          Refazer Diagnóstico
        </Button>
      </div>
    </PageTransition>
  );
}
