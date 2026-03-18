
export enum ChatRole {
  USER = 'user',
  ASSISTANT = 'assistant',
  SYSTEM = 'system'
}

export interface Message {
  role: ChatRole;
  content: string;
  timestamp: number;
}

export interface LabTask {
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  description: string;
}

export interface LearningModule {
  id: string;
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  topics: string[];
  description: string;
}

export interface AutomationScript {
  id: string;
  name: string;
  language: 'Bash' | 'Python';
  purpose: string;
  code: string;
}

export enum AppSection {
  HOME = 'home',
  CHAT = 'chat',
  TOOLS = 'tools',
  LEARNING = 'learning',
  LAB = 'lab',
  AUTOMATION = 'automation',
  REPORTING = 'reporting',
  INTELLIGENCE = 'intelligence',
  RESOURCES = 'resources'
}
