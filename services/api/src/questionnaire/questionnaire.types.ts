export const QUESTION_CATEGORIES = [
  'PERSONALITY',
  'VALUES',
  'INTERESTS',
  'HABITS',
  'COMMUNICATION',
  'RELATIONSHIP_EXPECTATIONS',
  'PROJECTS',
  'PREFERENCES',
] as const;

export const QUESTION_TYPES = [
  'TEXT',
  'SINGLE_CHOICE',
  'MULTIPLE_CHOICE',
  'BOOLEAN',
  'SCALE',
] as const;

export type QuestionCategory = (typeof QUESTION_CATEGORIES)[number];
export type QuestionType = (typeof QUESTION_TYPES)[number];

export type QuestionnaireQuestion = {
  id: string;
  category: QuestionCategory;
  label: string;
  type: QuestionType;
  required: boolean;
  options?: Array<{ label: string; value: string }>;
  min?: number;
  max?: number;
  visibleWhen?: { questionId: string; equals: string | number | boolean };
};

export type QuestionnaireSection = {
  id: string;
  title: string;
  description?: string;
  questions: QuestionnaireQuestion[];
};

export type QuestionnaireDefinition = {
  sections: QuestionnaireSection[];
};
