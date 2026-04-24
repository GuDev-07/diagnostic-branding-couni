export interface UserData {
  name: string;
  whatsapp: string;
  company: string;
}

export interface Question {
  id: string;
  text: string;
}

export interface Pillar {
  id: string;
  title: string;
  description: string;
  questions: Question[];
}

export type Answers = Record<string, number>; // question id -> score (1-5)

export interface DiagnosticResult {
  overallScore: number;
  level: string;
  pillarScores: {
    pillarTitle: string;
    score: number;
  }[];
  strengths: string[];
  improvements: string[];
  recommendations: string[];
}
