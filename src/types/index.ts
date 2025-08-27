// Core types for Kortex AI memory system

export interface MemoryEntry {
  id: string;
  content: string;
  metadata: {
    type: 'system1' | 'system2' | 'workspace';
    tags: string[];
    createdAt: Date;
    updatedAt: Date;
    source?: string;
    confidence?: number;
  };
  embeddings?: number[] | undefined;
}

export interface System1Memory extends MemoryEntry {
  metadata: MemoryEntry['metadata'] & {
    type: 'system1';
    category: 'programming' | 'business' | 'interaction' | 'knowledge';
  };
}

export interface System2Memory extends MemoryEntry {
  metadata: MemoryEntry['metadata'] & {
    type: 'system2';
    reasoningPattern: string;
    successRate?: number;
    context?: string;
  };
}

export interface WorkspaceMemory extends MemoryEntry {
  metadata: MemoryEntry['metadata'] & {
    type: 'workspace';
    project?: string;
    team?: string;
    accessLevel: 'public' | 'private' | 'team';
  };
}

export interface SearchResult {
  entry: MemoryEntry;
  score: number;
  highlights?: string[];
}

export interface MemoryOperation {
  operation: 'add' | 'update' | 'delete';
  entry: Partial<MemoryEntry>;
  filters?: Record<string, any>;
}

export interface KortexConfig {
  llm: {
    provider: 'openai' | 'ollama' | 'anthropic';
    model: string;
    apiKey?: string;
    baseUrl?: string;
  };
  system: {
    prompt: string;
    maxTokens: number;
    temperature: number;
  };
  memory: {
    storage: 'local' | 'vector' | 'hybrid';
    vectorDb?: {
      type: 'pinecone' | 'weaviate' | 'qdrant';
      url?: string;
      apiKey?: string;
    };
    localPath?: string;
  };
  tools: {
    enableSearch: boolean;
    enableReasoning: boolean;
    enableWorkspace: boolean;
  };
}

export interface ToolResult {
  success: boolean;
  data?: any;
  error?: string;
  metadata?: {
    processingTime: number;
    tokensUsed?: number;
  };
}

export interface SearchQuery {
  query: string;
  type?: 'system1' | 'system2' | 'workspace' | 'all';
  filters?: Record<string, any>;
  limit?: number;
  threshold?: number;
}

export interface ReasoningPattern {
  id: string;
  pattern: string;
  context: string;
  successRate: number;
  usageCount: number;
  lastUsed: Date;
}

export interface WorkspaceContext {
  projectId: string;
  projectName: string;
  teamId?: string;
  accessLevel: 'public' | 'private' | 'team';
  members?: string[];
}

export type MemoryType = 'system1' | 'system2' | 'workspace';
export type LLMProvider = 'openai' | 'ollama' | 'anthropic';
export type VectorDBType = 'pinecone' | 'weaviate' | 'qdrant';
export type StorageType = 'local' | 'vector' | 'hybrid';
