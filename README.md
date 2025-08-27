# Kortex AI

A simplified, open-source memory layer for AI coding agents, inspired by the architecture and functionality of the `campfirein/cipher` project.

## 🎯 Overview

Kortex AI implements a **Dual Memory Layer** concept:
- **System 1 Memory:** For storing explicit knowledge like programming concepts, business logic, and past interactions
- **System 2 Memory:** For storing the AI's own reasoning steps and successful problem-solving patterns

## 🚀 Features

- **Semantic Memory Search:** Find relevant knowledge across your AI's memory
- **Reasoning Pattern Storage:** Learn from successful problem-solving approaches
- **Workspace Memory:** Share knowledge across team projects
- **Multiple Operational Modes:** CLI, API Server, and MCP Server
- **Highly Configurable:** Support for different LLM providers and storage backends
- **TypeScript First:** Built with modern TypeScript and Node.js

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/your-username/kortex-ai.git
cd kortex-ai

# Install dependencies
npm install

# Build the project
npm run build
```

## ⚙️ Configuration

1. Copy the example environment file:
```bash
cp .env.example .env
```

2. Edit `.env` and add your API keys:
```bash
OPENAI_API_KEY=your-openai-api-key-here
```

3. Customize the configuration in `memAgent/kortex.yml`:
```yaml
llm:
  provider: openai
  model: gpt-4

system:
  prompt: "You are Kortex AI, a helpful coding assistant..."
  maxTokens: 4000
  temperature: 0.7
```

## 🎮 Usage

### Interactive CLI Mode
```bash
npm run build
node dist/cli.js chat
```

### API Server Mode
```bash
node dist/cli.js serve --port 3000
```

### MCP Server Mode
```bash
node dist/cli.js mcp
```

### Direct Memory Operations
```bash
# Search memory
node dist/cli.js search "TypeScript best practices"

# Store knowledge
node dist/cli.js store "React hooks should be called at the top level" --tags react,hooks
```

## 🏗️ Architecture

```
src/
├── core/           # Core logic for memory, agents, etc.
├── tools/          # Implementation of built-in tools
└── types/          # TypeScript type definitions

memAgent/
└── kortex.yml      # Default configuration file
```

### Built-in Tools

- `kortex_memory_search`: Performs semantic search over the System 1 knowledge base
- `kortex_extract_and_operate_memory`: Add, update, or delete knowledge
- `kortex_store_reasoning_memory`: Store successful reasoning traces
- `kortex_search_reasoning_patterns`: Search for relevant problem-solving patterns
- `kortex_workspace_search`: Search shared team/project memory

## 🔧 Development

```bash
# Install dependencies
npm install

# Run in development mode
npm run dev

# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Lint code
npm run lint

# Format code
npm run format
```

## 📚 API Reference

### Memory Search
```typescript
import { kortex_memory_search } from 'kortex-ai';

const result = await kortex_memory_search(
  "TypeScript generics",
  "system1",
  { tags: ["typescript"] },
  10,
  0.7
);
```

### Store Knowledge
```typescript
import { kortex_extract_and_operate_memory } from 'kortex-ai';

const result = await kortex_extract_and_operate_memory(
  "add",
  {
    content: "React components should be pure functions",
    metadata: {
      type: "system1",
      tags: ["react", "components"],
      source: "user-input"
    }
  }
);
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by the `campfirein/cipher` project architecture
- Built with modern TypeScript and Node.js tooling
- Uses the Model Context Protocol (MCP) for IDE integration

## 🐛 Issues

If you encounter any issues, please [file an issue](https://github.com/your-username/kortex-ai/issues) on GitHub.

## 📈 Roadmap

- [ ] Vector database integration (Pinecone, Weaviate, Qdrant)
- [ ] Advanced semantic search with embeddings
- [ ] Real-time memory synchronization
- [ ] Web UI for memory management
- [ ] Plugin system for custom tools
- [ ] Multi-agent memory sharing
- [ ] Memory compression and optimization
