// Main entry point for Kortex AI
// Export all core functionality and tools

// Core types
export * from './types';

// Core functionality
export { loadConfig, validateConfig } from './core/config';
export { startInteractiveMode } from './core/interactive';
export { startAPIServer } from './core/api-server';
export { startMCPServer } from './core/mcp-server';

// Tools
export { kortex_memory_search } from './tools/memory-search';
export { kortex_extract_and_operate_memory } from './tools/extract-operate-memory';
export { kortex_store_reasoning_memory, kortex_search_reasoning_patterns } from './tools/reasoning-memory';
export { kortex_workspace_search } from './tools/workspace-search';

// Default export for convenience
export default {
  // Core functions
  loadConfig: require('./core/config').loadConfig,
  validateConfig: require('./core/config').validateConfig,
  startInteractiveMode: require('./core/interactive').startInteractiveMode,
  startAPIServer: require('./core/api-server').startAPIServer,
  startMCPServer: require('./core/mcp-server').startMCPServer,
  
  // Tools
  kortex_memory_search: require('./tools/memory-search').kortex_memory_search,
  kortex_extract_and_operate_memory: require('./tools/extract-operate-memory').kortex_extract_and_operate_memory,
  kortex_store_reasoning_memory: require('./tools/reasoning-memory').kortex_store_reasoning_memory,
  kortex_search_reasoning_patterns: require('./tools/reasoning-memory').kortex_search_reasoning_patterns,
  kortex_workspace_search: require('./tools/workspace-search').kortex_workspace_search
};
