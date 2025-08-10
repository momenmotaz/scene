# replit.md

## Overview

This project is a full-stack web application that serves as an N8N workflow integration platform. The application allows users to send prompts to N8N endpoints and receive various types of responses including text, code, 3D visualizations, and JSON data. It features a React frontend with a comprehensive UI component library (shadcn/ui) and an Express.js backend with database integration capabilities.

The application is designed to provide an interactive experience for testing and visualizing N8N workflow outputs, with special emphasis on 3D scene rendering using Three.js and physics simulation through Cannon.js.

## User Preferences

Preferred communication style: Simple, everyday language.
N8N LLM Integration: Highly specialized prompts that create subject-specific 3D educational experiences with accurate scientific content, interactive learning features, and direct practical application of concepts.
Educational Background System: Uses static, comprehensive educational backgrounds for each subject instead of AI-generated context to reduce processing load and ensure consistency.
Color Scheme Preference: Subject-themed gradients with multiple color schemes for different educational topics (mathematics: blue, physics: emerald, chemistry: amber, history: brown, programming: violet, etc.).
Subject-Based Theming: Automatic subject detection and themed backgrounds for educational content with 15 different subject categories including mathematics, physics, chemistry, biology, history, geography, programming, literature, astronomy, engineering, economics, psychology, art, music, and general topics.
Subject Preview Feature: User requested ability to preview educational backgrounds without sending N8N requests, with animated and interactive preview showing active educational environment.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized production builds
- **UI Framework**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and dark theme support
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **3D Graphics**: Three.js for 3D scene rendering with Cannon.js for physics simulation

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM configured for PostgreSQL
- **Storage Pattern**: Abstracted storage interface with in-memory implementation (MemStorage) and database-ready structure
- **API Design**: RESTful endpoints with structured error handling and request logging
- **Development**: Hot module replacement via Vite integration in development mode

### Data Storage Solutions
- **Primary Database**: PostgreSQL configured through Neon Database serverless connection
- **ORM**: Drizzle ORM with schema-first approach
- **Migration System**: Drizzle Kit for database schema management
- **Schema Location**: Shared schema definitions in `/shared/schema.ts` for type safety across frontend and backend

### Authentication and Authorization
- **Session Management**: PostgreSQL-backed sessions using connect-pg-simple
- **Current State**: Authentication infrastructure is configured but not actively implemented in the current codebase

### External Service Integrations
- **N8N Integration**: Configurable webhook endpoints for sending prompts and receiving structured responses
- **Subject Detection**: Automatic detection of educational subjects from prompt content using keyword analysis
- **Subject-Enhanced Prompts**: Dynamic prompt enhancement with subject-specific educational context and styling instructions
- **Response Types**: Supports text, code, 3D scene data, HTML, and JSON responses from N8N workflows with highly specialized subject-specific educational content
- **Timeout Management**: Configurable request timeouts with abort controller implementation
- **Error Handling**: Comprehensive error handling for external API failures

### Key Architectural Decisions

**Monorepo Structure**: The application uses a monorepo approach with separate `client`, `server`, and `shared` directories. This allows for type sharing between frontend and backend while maintaining clear separation of concerns.

**Type Safety**: Heavy emphasis on TypeScript throughout the stack with Zod for runtime validation. The shared schema approach ensures consistency between client and server data models.

**Component Architecture**: Utilizes a compound component pattern with shadcn/ui, providing flexible and reusable UI components with consistent theming and accessibility features.

**Storage Abstraction**: Implements an abstract storage interface (`IStorage`) allowing for easy switching between in-memory storage for development and database storage for production.

**Real-time 3D Rendering**: Integrated Three.js with Cannon.js physics engine for rendering interactive 3D scenes from N8N workflow responses, with support for fullscreen mode and physics simulation controls.

**Subject-Themed Educational System**: Comprehensive educational framework with 15 subject categories, each featuring custom themes, colors, and educational content enhancements. Includes automatic subject detection from user prompts and dynamic theming application.

**Multi-Subject Interface**: Dedicated subjects browser page showcasing all available educational themes with visual previews, descriptions, and direct selection capabilities for targeted learning experiences.

**Subject Preview System**: Interactive preview feature that displays selected educational themes with animated backgrounds, subject-specific colors, and detailed information about the learning environment without requiring N8N responses. Features include animated background elements, bouncing icons, pulsing effects, and interactive status indicators.

**Development Experience**: Configured with Vite for fast HMR, TypeScript for type safety, and Replit-specific tooling for cloud development environment optimization.

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL database connection
- **drizzle-orm & drizzle-kit**: Database ORM and migration tooling
- **express**: Web server framework
- **react & react-dom**: Frontend framework
- **vite**: Build tool and development server

### UI and Styling
- **@radix-ui/***: Headless UI components for accessibility and functionality
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant system
- **clsx**: Conditional className utility

### Data Management
- **@tanstack/react-query**: Server state management
- **axios**: HTTP client for API requests
- **zod**: Runtime type validation
- **react-hook-form**: Form state management

### 3D Graphics and Physics
- **three**: 3D graphics library
- **cannon-es**: Physics engine
- **@types/three**: TypeScript definitions for Three.js

### Development and Build Tools
- **typescript**: Static type checking
- **@vitejs/plugin-react**: React support for Vite
- **@replit/vite-plugin-runtime-error-modal**: Development error handling
- **@replit/vite-plugin-cartographer**: Replit-specific development tools

### Session and Security
- **connect-pg-simple**: PostgreSQL session store
- **express-session**: Session middleware (configured but not actively used)

### Utilities
- **date-fns**: Date manipulation library
- **nanoid**: Unique ID generation
- **wouter**: Lightweight routing library
- **cmdk**: Command palette component