export interface KaigoChoice {
  id: string;
  label: string;
  html: string;
}

export interface KaigoQuestion {
  id: string;
  year: number;
  examRound: string;
  subjectId: number;
  subjectName: string;
  number: number;
  promptHtml: string;
  choices: KaigoChoice[];
  correctChoiceId: string;
  explanationHtml: string;
}

export interface KaigoTryoutConfig {
  mode: "year" | "subject" | "unit" | "selection";
  title: string;
  year?: number;
  subjectId?: number;
  unitId?: string;
  questionIds?: string[];
}

export interface KaigoHistoryEntry {
  id: string;
  title: string;
  totalQuestions: number;
  answeredQuestions: number;
  correctAnswers: number;
  scorePercent: number;
  date: string;
}
