
export enum NISTPillar {
  Identify = 'Identify',
  Protect = 'Protect',
  Detect = 'Detect',
  Respond = 'Respond',
  Recover = 'Recover',
}

export interface Question {
  id: string;
  text: string;
  category: NISTPillar;
  explanation: string;
  example: string;
}

export interface MaturityLevel {
  level: number;
  title: string;
  description: string;
}

export interface AssessmentResult {
  subject: string;
  score: number;
  fullMark: number;
}
