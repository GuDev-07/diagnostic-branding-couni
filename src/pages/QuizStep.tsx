import React, { useState } from "react";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { Card, CardContent } from "../components/Card";
import { Button } from "../components/Button";
import { ProgressBar } from "../components/ProgressBar";
import { Pillar } from "../types";
import { cn } from "../utils/cn";

interface QuizStepProps {
  key?: React.Key;
  pillar: Pillar;
  currentStep: number;
  totalSteps: number;
  initialAnswers: Record<string, number>;
  onNext: (answers: Record<string, number>) => void;
  onBack: () => void;
}

export function QuizStep({ pillar, currentStep, totalSteps, initialAnswers, onNext, onBack }: QuizStepProps) {
  const [answers, setAnswers] = useState<Record<string, number>>(initialAnswers || {});

  const handleSelect = (questionId: string, score: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: score }));
  };

  const isComplete = pillar.questions.every((q) => answers[q.id] !== undefined);

  const scaleLabels = ["Muito Baixo", "Baixo", "Médio", "Alto", "Muito Alto"];

  return (
    <PageTransition className="min-h-screen flex flex-col justify-center py-12 px-6 max-w-4xl mx-auto">
      <div className="w-full mb-12">
        <ProgressBar current={currentStep} total={totalSteps} />
        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-forest-dark mt-4 mb-2">
          {pillar.title}
        </h2>
        <p className="text-lg text-black/60 font-light">
          {pillar.description}
        </p>
      </div>

      <div className="space-y-8 mb-12">
        {pillar.questions.map((q, idx) => (
          <Card key={q.id} className="p-2 border-none bg-white/60 backdrop-blur-sm">
            <CardContent className="pt-6">
              <h3 className="text-lg font-medium text-black mb-6">
                <span className="text-forest/40 mr-2 font-mono">{idx + 1}.</span> 
                {q.text}
              </h3>
              
              <div className="grid grid-cols-5 gap-2 md:gap-4">
                {[1, 2, 3, 4, 5].map((score) => {
                  const isSelected = answers[q.id] === score;
                  return (
                    <button
                      key={score}
                      onClick={() => handleSelect(q.id, score)}
                      className={cn(
                        "group flex flex-col items-center justify-center py-4 rounded-2xl border-2 transition-all duration-200",
                        isSelected 
                          ? "border-forest bg-forest text-white shadow-lg shadow-forest/20 scale-[1.02]" 
                          : "border-black/5 bg-black/5 text-black/60 hover:bg-black/10 hover:border-black/10"
                      )}
                    >
                      <span className={cn(
                        "text-xl font-bold mb-1",
                        isSelected ? "text-white" : "text-black"
                      )}>{score}</span>
                      <span className={cn(
                        "text-[10px] md:text-xs font-bold uppercase tracking-wider text-center px-1 hidden md:block",
                        isSelected ? "text-white/90" : "text-black/40"
                      )}>
                        {scaleLabels[score - 1]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex justify-between items-center pb-12">
        <Button variant="ghost" onClick={onBack} className={cn("gap-2", currentStep === 1 && "invisible")}>
          <ArrowLeft className="w-4 h-4" /> Voltar
        </Button>
        <Button size="lg" onClick={() => onNext(answers)} disabled={!isComplete} className="w-full md:w-auto px-12">
          {currentStep === totalSteps ? "Analisar Resultado" : "Próximo Pilar"}
          {currentStep !== totalSteps && <ArrowRight className="w-5 h-5 ml-2" />}
        </Button>
      </div>
    </PageTransition>
  );
}
