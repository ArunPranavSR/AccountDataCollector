
export enum FieldType {
  TEXT = 'TEXT',
  NUMBER = 'NUMBER',
  EMAIL = 'EMAIL',
  SELECT = 'SELECT',
  RATING = 'RATING'
}

export interface FormField {
  id: string;
  label: string;
  type: FieldType;
  required: boolean;
  options?: string[]; // For SELECT type
}

export interface FormConfig {
  id: string;
  title: string;
  description: string;
  fields: FormField[];
  createdAt: number;
}

export interface FormResponse {
  id: string;
  formId: string;
  data: Record<string, any>;
  submittedAt: number;
}

export interface AIInsight {
  summary: string;
  trends: string[];
  recommendations: string[];
  sentiment: 'positive' | 'neutral' | 'negative';
}
