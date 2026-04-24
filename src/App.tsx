import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Landing } from "./pages/Landing";
import { Identification } from "./pages/Identification";
import { QuizStep } from "./pages/QuizStep";
import { LoadingAnalysis } from "./pages/LoadingAnalysis";
import { Result } from "./pages/Result";
import { pillars } from "./data/mockQuiz";
import { UserData, DiagnosticResult } from "./types";

type ViewState = "landing" | "identification" | "quiz" | "loading" | "result";

export default function App() {
  const [view, setView] = useState<ViewState>("landing");
  const [userData, setUserData] = useState<UserData | null>(null);
  const [currentPillarIdx, setCurrentPillarIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<DiagnosticResult | null>(null);

  const handleStart = () => setView("identification");
  
  const handleIdentification = (data: UserData) => {
    setUserData(data);
    setView("quiz");
  };

  const handleNextPillar = (stepAnswers: Record<string, number>) => {
    const newAnswers = { ...answers, ...stepAnswers };
    setAnswers(newAnswers);

    if (currentPillarIdx < pillars.length - 1) {
      setCurrentPillarIdx(prev => prev + 1);
    } else {
      generateResult(newAnswers);
      setView("loading");
    }
  };

  const handleBackPillar = () => {
    if (currentPillarIdx > 0) {
      setCurrentPillarIdx(prev => prev - 1);
    }
  };

  const handleLoadingComplete = () => {
    setView("result");
  };

  const generateResult = (finalAnswers: Record<string, number>) => {
    const pillarScores = pillars.map(p => {
      const qIds = p.questions.map(q => q.id);
      const scores = qIds.map(id => finalAnswers[id] || 0);
      const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
      return { pillarTitle: p.title, score: Number(avg.toFixed(1)) };
    });

    const overallAvg = pillarScores.reduce((a, b) => a + b.score, 0) / pillarScores.length;
    
    let level = "Iniciante";
    if (overallAvg >= 2.5 && overallAvg < 3.5) level = "Intermediário";
    if (overallAvg >= 3.5 && overallAvg < 4.5) level = "Avançado";
    if (overallAvg >= 4.5) level = "Especialista";

    // Mock qualitative insights based on general score ranges
    const isAiLow = pillarScores.find(p => p.pillarTitle === "Uso de Inteligência Artificial")?.score || 0;
    
    const strengths = [
      "Clareza em alguns dos principais objetivos digitais da operação.",
      "Vontade de profissionalizar e abraçar novas tecnologias de marketing."
    ];
    
    const improvements = [
      "Automação de processos repetitivos ainda está muito manual e consumindo tempo valioso da equipe.",
      "Análise de dados (Analytics) pode ser aprofundada para garantir previsibilidade de receita.",
    ];

    const recommendations = [
      "Implementar um Chatbot com IA (ex: base OpenAI) no WhatsApp para atendimento inicial e triagem 24/7.",
      "Criar uma base de ferramentas de IA generativa (Midjourney, ChatGPT) padrão para acelerar a criação de conteúdo em 40%.",
      "Estruturar um Dashboard automatizado (Looker Studio) para unificar dados de Vendas, Ads e Tráfego Orgânico."
    ];

    if (isAiLow < 3) {
      improvements.push("O uso prático de IA no dia-a-dia do marketing é praticamente inexistente.");
    }

    setResult({
      overallScore: Number(overallAvg.toFixed(1)),
      level,
      pillarScores,
      strengths,
      improvements,
      recommendations
    });
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentPillarIdx(0);
    setUserData(null);
    setResult(null);
    setView("landing");
  };

  return (
    <div className="min-h-screen bg-paper overflow-hidden text-black selection:bg-forest/20">
      <AnimatePresence mode="wait">
        {view === "landing" && <Landing key="landing" onStart={handleStart} />}
        {view === "identification" && <Identification key="identification" onNext={handleIdentification} />}
        {view === "quiz" && (
          <QuizStep 
            key={`quiz-${currentPillarIdx}`} 
            pillar={pillars[currentPillarIdx]}
            currentStep={currentPillarIdx + 1}
            totalSteps={pillars.length}
            initialAnswers={answers}
            onNext={handleNextPillar}
            onBack={handleBackPillar}
          />
        )}
        {view === "loading" && <LoadingAnalysis key="loading" onComplete={handleLoadingComplete} />}
        {view === "result" && result && <Result key="result" result={result} onReset={handleReset} />}
      </AnimatePresence>
    </div>
  );
}
