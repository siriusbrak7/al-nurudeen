
export interface SponsorshipTier {
  id: string;
  title: string;
  amount: string;
  description: string;
  impact: string;
  icon: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface AcademicProgram {
  title: string;
  description: string;
  levels: string[];
}
