# vllama - Local AI Coding Assistant

## Overview

vllama is a local-first, performance-optimized AI coding assistant built as a VS Code extension with a React frontend. The system is designed to be an intelligent, context-aware coding partner that runs entirely on the user's machine, prioritizing privacy, performance, and transparency. The application features a chat-based interface with streaming responses, persistent memory across sessions, and advanced reasoning capabilities with inspectable decision trees.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The frontend is built as a modern React application using Preact for improved performance and Tailwind CSS for styling. Key architectural decisions include:

**Component Structure**: Modular component design with clear separation of concerns, including specialized components for chat interface (ChatRow, MessageHistory), user interactions (Composer), and system feedback (Toast, ErrorBanner).

**State Management**: Centralized state management using React Context and useReducer pattern, with a dedicated VllamaContext that handles all application state including messages, agent status, and error states.

**Real-time Communication**: IPC-based messaging system between the webview and VS Code extension host, supporting bidirectional communication for user prompts, streaming responses, and system status updates.

**Performance Optimizations**: Virtual scrolling implementation using react-window for message history, auto-resizing text areas, and efficient re-rendering patterns.

**VS Code Integration**: Custom theming system using VS Code's CSS variables for native look and feel, keyboard shortcuts integration, and mock API layer for development outside VS Code environment.

### Backend Architecture
The backend follows a dual-architecture approach with both a local development server and a VS Code extension component:

**Express Development Server**: Node.js/Express server for local development with Vite integration for hot module replacement and development tooling.

**In-Memory Storage**: MemStorage class implementing IStorage interface for user management during development, with planned database integration using Drizzle ORM.

**Modular Route System**: Extensible route registration system with middleware for logging, error handling, and API request/response tracking.

### Data Layer
**Database Integration**: Configured for PostgreSQL using Drizzle ORM with migrations support, currently implementing basic user schema with plans for conversation and knowledge storage.

**Schema Design**: Type-safe database schemas using Drizzle with Zod validation for data integrity and TypeScript integration.

### Message Processing System
**Streaming Architecture**: Real-time token streaming for AI responses with start/end lifecycle management and message state tracking.

**Reasoning Tree**: Hierarchical reasoning structure supporting different step types (context, tool_call, result, lifecycle) with expandable inspection capabilities.

**Agent Status Management**: Comprehensive status system tracking agent states from idle through various processing phases (thinking, escalating, indexing) with visual feedback.

### UI/UX Design Patterns
**Glass Box Philosophy**: Transparent AI reasoning with expandable decision trees, tool call visibility, and clear status indicators to build user trust.

**Error Handling**: Comprehensive error boundary system with user-friendly error messages, retry mechanisms, and toast notifications for non-blocking feedback.

**Accessibility**: ARIA labels, keyboard navigation support, and semantic HTML structure throughout the interface.

## External Dependencies

**Frontend Framework**: React/Preact with TypeScript for type safety and development efficiency
**Styling**: Tailwind CSS with custom VS Code theme integration and Radix UI components for consistent design system
**State Management**: React Context and useReducer for predictable state updates
**Virtual Scrolling**: react-window for performance optimization in message lists
**Icons**: Lucide React for consistent iconography
**Development Tools**: Vite for fast development builds and hot module replacement

**Backend Services**: Express.js for HTTP server functionality and API routing
**Database**: PostgreSQL with Drizzle ORM for type-safe database operations and migrations
**Connection Pooling**: Neon Database serverless driver for efficient database connections
**Session Management**: connect-pg-simple for PostgreSQL-backed session storage

**Development Infrastructure**: TypeScript for type safety across the entire stack
**Build Tools**: ESBuild for production builds and Vite for development server
**Code Quality**: ESLint and TypeScript strict mode for code quality enforcement