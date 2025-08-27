import { readFileSync } from 'fs';
import { load } from 'js-yaml';
import { KortexConfig } from '../types';

/**
 * Load and validate configuration from YAML file
 * @param configPath - Path to the configuration file
 * @returns Promise<KortexConfig> - Validated configuration object
 */
export async function loadConfig(configPath: string): Promise<KortexConfig> {
  try {
    const configContent = readFileSync(configPath, 'utf8');
    const rawConfig = load(configContent) as any;
    
    // Validate and set defaults
    const config: KortexConfig = {
      llm: {
        provider: rawConfig.llm?.provider || 'openai',
        model: rawConfig.llm?.model || 'gpt-4',
        apiKey: rawConfig.llm?.apiKey || process.env['OPENAI_API_KEY'],
        baseUrl: rawConfig.llm?.baseUrl || process.env['OPENAI_BASE_URL']
      },
      system: {
        prompt: rawConfig.system?.prompt || 'You are Kortex AI, a helpful coding assistant with persistent memory.',
        maxTokens: rawConfig.system?.maxTokens || 4000,
        temperature: rawConfig.system?.temperature || 0.7
      },
      memory: {
        storage: rawConfig.memory?.storage || 'local',
        vectorDb: rawConfig.memory?.vectorDb || undefined,
        localPath: rawConfig.memory?.localPath || './data/memory'
      },
      tools: {
        enableSearch: rawConfig.tools?.enableSearch !== false,
        enableReasoning: rawConfig.tools?.enableReasoning !== false,
        enableWorkspace: rawConfig.tools?.enableWorkspace !== false
      }
    };
    
    // Validate required fields
    if (!config.llm.apiKey) {
      throw new Error('LLM API key is required. Set OPENAI_API_KEY environment variable or configure in kortex.yml');
    }
    
    return config;
    
  } catch (error) {
    if (error instanceof Error && error.message.includes('ENOENT')) {
      throw new Error(`Configuration file not found: ${configPath}`);
    }
    throw new Error(`Failed to load configuration: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Validate configuration object
 * @param config - Configuration object to validate
 * @returns boolean - True if valid, throws error if invalid
 */
export function validateConfig(config: KortexConfig): boolean {
  if (!config.llm.provider) {
    throw new Error('LLM provider is required');
  }
  
  if (!config.llm.model) {
    throw new Error('LLM model is required');
  }
  
  if (!config.llm.apiKey) {
    throw new Error('LLM API key is required');
  }
  
  if (config.system.maxTokens < 1 || config.system.maxTokens > 32000) {
    throw new Error('maxTokens must be between 1 and 32000');
  }
  
  if (config.system.temperature < 0 || config.system.temperature > 2) {
    throw new Error('temperature must be between 0 and 2');
  }
  
  return true;
}
