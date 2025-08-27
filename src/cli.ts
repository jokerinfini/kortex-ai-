#!/usr/bin/env node

import { Command } from 'commander';
import { config } from 'dotenv';
// import type { KortexConfig } from './types';
import { loadConfig } from './core/config';
import { startInteractiveMode } from './core/interactive';
import { startAPIServer } from './core/api-server';
import { startMCPServer } from './core/mcp-server';

// Load environment variables
config();

const program = new Command();

program
  .name('kortex')
  .description('Kortex AI - A simplified, open-source memory layer for AI coding agents')
  .version('0.1.0');

// Interactive CLI Mode
program
  .command('chat')
  .description('Start interactive chat mode')
  .option('-c, --config <path>', 'Path to configuration file', './memAgent/kortex.yml')
  .option('-v, --verbose', 'Enable verbose logging')
  .action(async (options) => {
    try {
      console.log('🚀 Starting Kortex AI Interactive Mode...');
      const config = await loadConfig(options.config);
      await startInteractiveMode(config, options.verbose);
    } catch (error) {
      console.error('❌ Failed to start interactive mode:', error);
      process.exit(1);
    }
  });

// API Server Mode
program
  .command('serve')
  .description('Start API server mode')
  .option('-c, --config <path>', 'Path to configuration file', './memAgent/kortex.yml')
  .option('-p, --port <number>', 'Port to run the server on', '3000')
  .option('-h, --host <host>', 'Host to bind the server to', 'localhost')
  .option('-v, --verbose', 'Enable verbose logging')
  .action(async (options) => {
    try {
      console.log('🌐 Starting Kortex AI API Server...');
      const config = await loadConfig(options.config);
      await startAPIServer(config, {
        port: parseInt(options.port),
        host: options.host,
        verbose: options.verbose
      });
    } catch (error) {
      console.error('❌ Failed to start API server:', error);
      process.exit(1);
    }
  });

// MCP Server Mode
program
  .command('mcp')
  .description('Start MCP (Model Context Protocol) server mode')
  .option('-c, --config <path>', 'Path to configuration file', './memAgent/kortex.yml')
  .option('-v, --verbose', 'Enable verbose logging')
  .action(async (options) => {
    try {
      console.log('🔌 Starting Kortex AI MCP Server...');
      const config = await loadConfig(options.config);
      await startMCPServer(config, options.verbose);
    } catch (error) {
      console.error('❌ Failed to start MCP server:', error);
      process.exit(1);
    }
  });

// Memory search command
program
  .command('search')
  .description('Search memory directly from CLI')
  .argument('<query>', 'Search query')
  .option('-t, --type <type>', 'Memory type to search', 'system1')
  .option('-l, --limit <number>', 'Maximum results', '10')
  .option('-c, --config <path>', 'Path to configuration file', './memAgent/kortex.yml')
  .action(async (query, options) => {
    try {
      console.log(`🔍 Searching ${options.type} memory for: "${query}"`);
      await loadConfig(options.config);
      // TODO: Implement direct search functionality
      console.log('Search functionality coming soon...');
      console.log('Config loaded successfully');
    } catch (error) {
      console.error('❌ Search failed:', error);
      process.exit(1);
    }
  });

// Memory store command
program
  .command('store')
  .description('Store knowledge directly from CLI')
  .argument('<content>', 'Content to store')
  .option('-t, --type <type>', 'Memory type', 'system1')
  .option('-g, --tags <tags>', 'Comma-separated tags')
  .option('-c, --config <path>', 'Path to configuration file', './memAgent/kortex.yml')
  .action(async (content, options) => {
    try {
      console.log(`💾 Storing content in ${options.type} memory...`);
      console.log(`Content: ${content}`);
      await loadConfig(options.config);
      // TODO: Implement direct store functionality
      console.log('Store functionality coming soon...');
      console.log('Config loaded successfully');
    } catch (error) {
      console.error('❌ Store failed:', error);
      process.exit(1);
    }
  });

// Show configuration
program
  .command('config')
  .description('Show current configuration')
  .option('-c, --config <path>', 'Path to configuration file', './memAgent/kortex.yml')
  .action(async (options) => {
    try {
      const config = await loadConfig(options.config);
      console.log('📋 Current Configuration:');
      console.log(JSON.stringify(config, null, 2));
    } catch (error) {
      console.error('❌ Failed to load configuration:', error);
      process.exit(1);
    }
  });

// Default action (show help)
program.action(() => {
  program.help();
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  process.exit(1);
});

// Parse command line arguments
program.parse();
