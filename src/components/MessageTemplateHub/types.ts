export type TemplateCategory =
  | 'All'
  | 'Marketing'
  | 'Support'
  | 'Sales'
  | 'Onboarding'
  | 'Reminders'
  | 'General';

export interface MessageTemplate {
  id: string;
  name: string;
  category: Exclude<TemplateCategory, 'All'>;
  content: string;
  variables: string[];
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface TemplateFormData {
  name: string;
  category: Exclude<TemplateCategory, 'All'>;
  content: string;
  tags: string;
}
