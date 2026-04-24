import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { BrainCircuit } from "lucide-react";
import { PageTransition } from "../components/PageTransition";

interface LoadingProps {
  key?: React.Key;
  onComplete: () => void;
}

export function LoadingAnalysis({ onComplete }: LoadingProps) {
  useEffect(() => {
    // Simulate API call / AI processing
    const timer = setTimeout(() => {
      onComplete();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <PageTransition className="min-h-screen flex flex-col items-center justify-center bg-forest text-white">
      <div className="relative mb-12">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 bg-forest-light rounded-full blur-3xl"
        />
        <div className="relative bg-white/10 p-8 rounded-full border border-white/20 backdrop-blur-md">
          <BrainCircuit className="w-16 h-16 text-white" />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-center space-y-4"
      >
        <h2 className="text-3xl font-semibold tracking-tight">Analisando seus dados...</h2>
        <div className="h-6 overflow-hidden flex justify-center">
          <motion.p
            animate={{ y: [0, -24, -48, -72] }}
            transition={{ duration: 3, ease: "linear", delay: 1 }}
            className="text-white/60 font-mono text-sm"
          >
            Cruzando informações de marketing<br />
            Processando uso de IA<br />
            Gerando recomendações estratégicas<br />
            Finalizando diagnóstico completo
          </motion.p>
        </div>
      </motion.div>
    </PageTransition>
  );
}
