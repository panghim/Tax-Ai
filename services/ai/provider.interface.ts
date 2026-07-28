import { ChatResponse, KnowledgeItem } from '../../types';
import type { PolicySourceMetadata } from '../../framework/policySources';

export enum AIProviderType {
  GEMINI = 'gemini',
  DEEPSEEK = 'deepseek',
  DOUBAO = 'doubao',
  MOCK = 'mock'
}

export interface AIProviderConfig {
  type: AIProviderType;
  modelId: string;
  displayName: string;
  description: string;
  supportsThinking: boolean;
  supportsSearch: boolean;
  supportsVision: boolean;
}

export interface AIChatRequest {
  question: string;
  contextData?: string;
  jurisdiction?: string;
  generatedAt?: string;
  useSearch?: boolean;
  knowledgeBase?: KnowledgeItem[];
  verifiedPolicySources?: PolicySourceMetadata[];
  thinkingBudget?: number;
}

export interface AIProvider {
  readonly config: AIProviderConfig;
  
  chat(request: AIChatRequest): Promise<ChatResponse>;
  
  isAvailable(): Promise<boolean>;
}

export interface AIProviderRegistry {
  getProvider(type: AIProviderType, modelId?: string): AIProvider;
  listProviders(): AIProviderConfig[];
  getDefaultProvider(): AIProvider;
}
