---
name: ralphy
description: Prepare projects for Ralphy autonomous coding loop. ALWAYS starts with interactive interview to gather requirements. Creates detailed PRD, initializes git, sets up config. DO NOT run Ralphy directly - it blocks OpenCode for 30-60+ minutes.
allowed-tools: Bash(git*), Write, Read
---

# Ralphy - Autonomous AI Coding Loop Setup

**IMPORTANT: This skill PREPARES projects for Ralphy. It does NOT run Ralphy.**

Ralphy is an autonomous AI coding loop that executes tasks until completion. It runs for 30-60+ minutes and uses ~300k tokens, so it should run in a separate terminal, not within OpenCode.

## What This Skill Does

**OpenCode's Role (via this skill):**

1. ✅ **INTERVIEW USER** - Ask comprehensive questions to gather requirements
2. ✅ Create detailed PRD.md with task breakdown (based on interview)
3. ✅ Initialize git repository (required for parallel mode)
4. ✅ Set up .ralphy/config.yaml with project rules
5. ✅ Provide exact command for user to run
6. ❌ **DOES NOT run Ralphy** (blocks OpenCode for 30-60+ minutes, uses ~300k tokens)

**User's Role:**

1. Answer interview questions thoroughly
2. Review the generated PRD.md
3. Run the provided Ralphy command in a **separate terminal**
4. Monitor progress in that terminal
5. Return to OpenCode when Ralphy completes

## ❌ What NOT to Do (Critical Mistakes)

Based on real-world failures, **NEVER** include these in PRD tasks:

### 1. ❌ Initialization Tasks (OpenCode's Job, Not Ralphy's)

**BAD - Don't put these in PRD:**

```markdown
- [ ] Initialize Bun project with TypeScript
- [ ] Create tsconfig.json with strict mode
- [ ] Configure Biome for linting
- [ ] Create .gitignore
- [ ] Set up project structure
- [ ] Install core dependencies
```

**WHY**: OpenCode must do foundation setup BEFORE creating PRD. Ralphy expects a working project to exist.

**GOOD - Mark as completed if already done:**

```markdown
### Phase 1: Project Foundation ✅ COMPLETED

- [x] Initialize Bun project with TypeScript
- [x] Create tsconfig.json with strict mode
- [x] Configure Biome for linting
```

---

### 2. ❌ Vague Research Tasks (Not Actionable)

**BAD - Too vague:**

```markdown
- [ ] Research and select production-ready audio library for Linux
- [ ] Research clipboard library for Linux
- [ ] Research best practices for daemon architecture
- [ ] Investigate optimal error handling patterns
```

**WHY**: "Research" is open-ended. Ralphy doesn't know when to stop or what to choose.

**GOOD - Specific implementation:**

```markdown
- [ ] Install node-audiorecorder package for audio capture
- [ ] If node-audiorecorder fails, try sox-audio as fallback
- [ ] Install clipboardy for clipboard operations
- [ ] Test with wl-clipboard fallback for Wayland
```

---

### 3. ❌ Manual Platform Testing Tasks (Can't Automate)

**BAD - Requires multiple machines:**

```markdown
- [ ] Test on Ubuntu (latest LTS)
- [ ] Test on Fedora (latest)
- [ ] Test on Arch (latest)
- [ ] Test hotkey on Wayland
- [ ] Test hotkey on X11
- [ ] Test notifications on GNOME
- [ ] Test notifications on KDE
```

**WHY**: Ralphy runs on ONE machine. Can't test multiple distros/environments.

**GOOD - Documentation instead:**

```markdown
- [ ] Document platform-specific requirements in README
- [ ] Add troubleshooting section for Wayland vs X11
- [ ] Document tested platforms (Ubuntu 22.04, Fedora 39)
- [ ] Add platform compatibility matrix to docs
```

---

### 4. ❌ Tasks Requiring External Setup (Will Fail)

**BAD - Needs API keys/credentials:**

```markdown
- [ ] Write integration test for Groq API
- [ ] Write integration test for Deepgram API
- [ ] Test OAuth flow with Google
- [ ] Verify Stripe payment processing
```

**WHY**: Tests will fail without `.env` file, API keys, or external service setup.

**GOOD - Mock or document:**

```markdown
- [ ] Write integration test for Groq API (with mock responses)
- [ ] Document API key setup in .env.example
- [ ] Add instructions for running integration tests with real keys
- [ ] Create test fixtures for API responses
```

---

### 5. ❌ Ambiguous "If Helpful" Tasks (Ralphy Will Skip)

**BAD - Optional/vague:**

```markdown
- [ ] Create architecture diagrams (if helpful)
- [ ] Add performance optimizations (if time permits)
- [ ] Refactor code for better readability (if needed)
- [ ] Consider adding caching layer
```

**WHY**: "If helpful" means Ralphy will likely skip it or do minimal work.

**GOOD - Explicit or remove:**

```markdown
- [ ] Create architecture diagram showing daemon flow (audio → STT → clipboard)
- [ ] Add response time logging for performance monitoring
- [ ] Extract duplicate validation logic into shared utils
```

Or just remove the task if it's truly optional.

---

### 6. ❌ Tasks Without Clear Acceptance Criteria

**BAD - How do you know it's done?**

```markdown
- [ ] Improve error messages
- [ ] Make code more maintainable
- [ ] Enhance user experience
- [ ] Optimize performance
```

**WHY**: No clear definition of "done". Ralphy will do minimal work and mark complete.

**GOOD - Specific criteria:**

```markdown
- [ ] Add user-friendly error for invalid API key (show setup instructions)
- [ ] Extract config validation into separate module with unit tests
- [ ] Add loading spinner and progress bar to CLI commands
- [ ] Reduce API response time to under 2 seconds (add timeout)
```

---

### 7. ❌ Duplicate or Overlapping Tasks

**BAD - Same work, different wording:**

```markdown
- [ ] Create User model with validation
- [ ] Add User schema with Zod
- [ ] Implement User data validation
- [ ] Set up User model validations
```

**WHY**: Wastes time, causes confusion, may conflict.

**GOOD - Single clear task:**

```markdown
- [ ] Create User model with Zod schema validation (email, password, name)
```

---

## ✅ What TO Do (Best Practices)

### Good Task Structure

```markdown
### Phase N: [Feature Name] (Priority: High/Medium/Low)

- [ ] [Action verb] [specific component] [with clear details]
  - Acceptance: [what "done" looks like]
  - Files: [which files to create/modify]
  - Dependencies: [what must exist first]

Example:

- [ ] Create User model with Zod validation schema
  - Fields: id (UUID), email (unique, valid format), password (hashed), createdAt
  - Validation: email format, password min 8 chars, required fields
  - File: src/models/user.ts
  - Tests: src/models/user.test.ts
```

### Task Granularity

- **Too big**: "Implement authentication system" (break into 5-10 tasks)
- **Too small**: "Add semicolon to line 42" (merge with related work)
- **Just right**: "Create POST /api/auth/login endpoint with JWT token generation"

### Dependency Order

```markdown
# Phase 1: Foundation (sequential)

- [ ] Create database schema
- [ ] Create models

# Phase 2: API Layer (parallel - all depend on Phase 1)

- [ ] Create GET /api/users endpoint
- [ ] Create POST /api/users endpoint
- [ ] Create GET /api/products endpoint
- [ ] Create POST /api/products endpoint

# Phase 3: Tests (parallel - all depend on Phase 2)

- [ ] Write tests for user endpoints
- [ ] Write tests for product endpoints
```

---

## ⚠️ CRITICAL: Interview Process is MANDATORY

**Ralphy's success depends on PRD accuracy. Vague PRD = Poor results.**

Before creating any files, you MUST conduct a comprehensive interview with the user. This is NOT optional.

## Interactive Interview Process

### Phase 1: Project Basics (REQUIRED)

Ask these questions one group at a time. Wait for user's answer before proceeding.

**Group 1 - Project Identity:**

```
Let's start with the basics:

1. What is the project name?
2. What problem does this project solve? (1-2 sentences)
3. Who are the primary users?
4. Is this a prototype/MVP or production-ready application?
```

**Group 2 - Tech Stack:**

```
Now let's define the tech stack:

1. Backend:
   - Language? (Node.js/Python/Go/Rust/Java/etc.)
   - Framework? (Express/Fastify/FastAPI/Django/Gin/etc.)
   - Why this choice?

2. Frontend:
   - Framework? (React/Vue/Svelte/Angular/Vanilla JS/None)
   - Styling? (Tailwind/CSS Modules/Styled Components/Plain CSS)
   - Build tool? (Vite/Webpack/Parcel/None)

3. Database:
   - Type? (PostgreSQL/MySQL/SQLite/MongoDB/Redis/None)
   - ORM/Query Builder? (Prisma/Drizzle/TypeORM/Sequelize/Raw SQL)

4. Additional Tools:
   - Package manager? (bun/npm/yarn/pnpm)
   - Testing? (Vitest/Jest/Pytest/None)
   - Linting? (ESLint/Biome/Ruff/None)
```

**Group 3 - Architecture & Patterns:**

```
Let's define the architecture:

1. Project structure preference?
   - Monolith (single codebase)
   - Monorepo (multiple packages)
   - Microservices (separate services)

2. Code organization pattern?
   - MVC (Model-View-Controller)
   - Layered (routes/services/repositories)
   - Feature-based (by domain)
   - Flat structure

3. Any specific design patterns to follow?
   - Repository pattern
   - Service layer pattern
   - Factory pattern
   - Dependency injection
   - Other (specify)
```

### Phase 2: Features & Requirements (REQUIRED)

**Group 4 - Core Features:**

```
What are the core features? List them in priority order:

1. Feature 1: [name] - [brief description]
2. Feature 2: [name] - [brief description]
3. Feature 3: [name] - [brief description]
...

For each feature, I'll need to know:
- What does it do?
- What are the acceptance criteria?
- Any specific validation rules?
- Any edge cases to handle?
```

**Group 5 - Data Models:**

```
What data entities does this project need?

For each entity, specify:
1. Entity name (e.g., User, Product, Order)
2. Key fields (e.g., email, password, name)
3. Relationships (e.g., User has many Orders)
4. Validation rules (e.g., email must be unique)

Example:
- User: { id, email (unique), password (hashed), name, createdAt }
- Product: { id, name, price (positive), stock (non-negative), userId }
- Relationship: User has many Products
```

**Group 6 - API Design (if applicable):**

```
If this has an API, let's define it:

1. API style?
   - REST
   - GraphQL
   - tRPC
   - gRPC

2. Key endpoints needed? (for REST)
   - GET /api/users - List users
   - POST /api/users - Create user
   - PUT /api/users/:id - Update user
   - DELETE /api/users/:id - Delete user
   (list all needed endpoints)

3. Authentication?
   - None
   - JWT tokens
   - Session-based
   - OAuth
   - API keys

4. Authorization?
   - None
   - Role-based (admin/user)
   - Permission-based
   - Resource-based
```

### Phase 3: Quality & Standards (REQUIRED)

**Group 7 - Error Handling & Validation:**

```
Let's define quality standards:

1. Error handling approach?
   - Try-catch with custom error classes
   - Error middleware
   - Result/Either pattern
   - Throw and catch at boundaries

2. Validation strategy?
   - Zod/Yup/Joi schemas
   - Manual validation
   - Database constraints only
   - Class validators

3. Required validations?
   - Email format
   - Password strength
   - Required fields
   - Data types
   - Custom business rules
   (list all validation rules)

4. Error response format?
   - { error: "message" }
   - { success: false, message: "...", code: "..." }
   - Custom format (specify)
```

**Group 8 - Testing & Documentation:**

```
Testing and documentation requirements:

1. Testing scope?
   - Unit tests for all functions
   - Integration tests for APIs
   - E2E tests for critical flows
   - No tests (not recommended)

2. Test coverage target?
   - 80%+
   - 60%+
   - Best effort
   - None

3. Documentation needed?
   - README with setup instructions
   - API documentation (Swagger/OpenAPI)
   - Code comments (JSDoc/docstrings)
   - Architecture diagrams
   - User guide

4. Code style preferences?
   - Strict TypeScript
   - Functional programming
   - Object-oriented
   - Procedural
   - No preference
```

### Phase 4: Constraints & Boundaries (OPTIONAL)

**Group 9 - Constraints:**

```
Any constraints or boundaries?

1. Files/folders that should NEVER be modified?
   - node_modules/
   - .env files
   - Legacy code in specific folders
   (list any protected areas)

2. External dependencies to avoid?
   - Specific packages
   - Certain patterns
   - Deprecated APIs

3. Performance requirements?
   - Response time limits
   - Memory constraints
   - Scalability needs

4. Security requirements?
   - Input sanitization
   - SQL injection prevention
   - XSS protection
   - CSRF tokens
   - Rate limiting
```

### Phase 5: Synthesis (INTERNAL)

After gathering all answers, synthesize them into a comprehensive PRD structure:

```markdown
# [Project Name]

## Overview

[Problem statement, users, purpose]

## Tech Stack

- **Backend**: [language + framework]
- **Frontend**: [framework + styling]
- **Database**: [type + ORM]
- **Tools**: [package manager, testing, linting]

## Architecture

- **Pattern**: [MVC/Layered/Feature-based]
- **Structure**: [Monolith/Monorepo/Microservices]
- **Design Patterns**: [list patterns to follow]

## Data Models

### [Entity 1]

- Fields: [list with types and constraints]
- Relationships: [describe relationships]
- Validations: [list validation rules]

### [Entity 2]

...

## API Endpoints (if applicable)

### [Resource 1]

- `GET /api/[resource]` - [description]
  - Auth: [required/optional/none]
  - Response: [format]
  - Errors: [possible error codes]

- `POST /api/[resource]` - [description]
  - Auth: [required/optional/none]
  - Body: [expected fields]
  - Validation: [rules]
  - Response: [format]
  - Errors: [possible error codes]

...

## Features & Tasks

### Phase 1: Data Layer

- [ ] Create [Entity1] model with fields: [list]
- [ ] Add validations: [list specific rules]
- [ ] Create [Entity2] model with fields: [list]
- [ ] Set up relationships between [Entity1] and [Entity2]
- [ ] Add database migrations/schema
- [ ] Create seed data for testing

### Phase 2: API Layer (if applicable)

- [ ] Create GET /api/[resource] endpoint
  - Implement pagination (limit, offset)
  - Add filtering by [fields]
  - Add sorting by [fields]
  - Return format: [specify]
  - Handle errors: [list cases]

- [ ] Create POST /api/[resource] endpoint
  - Validate required fields: [list]
  - Validate formats: [list rules]
  - Handle duplicates: [specify behavior]
  - Return created resource with 201 status
  - Handle errors: [list cases]

- [ ] Create PUT /api/[resource]/:id endpoint
  - Validate ID exists
  - Validate update fields: [list rules]
  - Handle partial updates
  - Return updated resource
  - Handle errors: [list cases]

- [ ] Create DELETE /api/[resource]/:id endpoint
  - Validate ID exists
  - Handle cascade deletes if needed
  - Return 204 No Content
  - Handle errors: [list cases]

### Phase 4: Frontend (if applicable)

- [ ] Set up [framework] with [build tool]
- [ ] Configure [styling solution]
- [ ] Create [Component1] component
  - Props: [list]
  - State: [list]
  - Events: [list]
  - Validation: [list rules]

- [ ] Create [Component2] component
      ...

- [ ] Implement API integration
  - Create API client with error handling
  - Add loading states
  - Add error states
  - Add success feedback

### Phase 5: Authentication (if applicable)

- [ ] Implement [auth strategy]
- [ ] Create login endpoint
- [ ] Create registration endpoint
- [ ] Add password hashing with [library]
- [ ] Implement JWT token generation
- [ ] Create auth middleware
- [ ] Add protected routes
- [ ] Handle token refresh

### Phase 6: Testing

- [ ] Write unit tests for [Entity1] model
- [ ] Write unit tests for [Entity2] model
- [ ] Write integration tests for GET endpoints
- [ ] Write integration tests for POST endpoints
- [ ] Write integration tests for PUT endpoints
- [ ] Write integration tests for DELETE endpoints
- [ ] Write E2E tests for [critical flow]
- [ ] Achieve [X]% test coverage

### Phase 7: Documentation

- [ ] Write README with setup instructions
- [ ] Document all API endpoints
- [ ] Add JSDoc/docstrings to functions
- [ ] Create .env.example file
- [ ] Document database schema
- [ ] Add usage examples

### Phase 8: Polish

- [ ] Add comprehensive error messages
- [ ] Implement logging with [library]
- [ ] Add input sanitization
- [ ] Implement rate limiting (if needed)
- [ ] Add CORS configuration
- [ ] Create npm/bun scripts for common tasks
- [ ] Final testing and bug fixes

## Validation Rules

[Comprehensive list of all validation rules from interview]

## Error Handling

[Error handling strategy and formats from interview]

## Security Considerations

[Security requirements from interview]

## Constraints

[Any boundaries or protected areas from interview]

## Success Criteria

- [ ] All CRUD operations work correctly
- [ ] All validations enforce business rules
- [ ] All tests pass with [X]% coverage
- [ ] API returns proper error codes and messages
- [ ] Documentation is complete and accurate
- [ ] Code follows [style] conventions
- [ ] No security vulnerabilities
```

## Project Foundation Setup (OpenCode's Responsibility)

**CRITICAL: OpenCode MUST initialize the project foundation BEFORE user runs Ralphy.**

This dramatically improves Ralphy's success rate by handling the complex, error-prone setup tasks.

### Foundation Setup Steps

Based on interview answers, OpenCode performs these steps:

#### Step 1: Clear Package Manager Cache

```bash
# Prevents cache corruption issues
bun pm cache rm           # for Bun
# OR
npm cache clean --force   # for npm
# OR
yarn cache clean          # for Yarn
# OR
pnpm store prune          # for pnpm
```

#### Step 2: Initialize Project

```bash
cd ~/projects/[project-name]

# Based on package manager from interview
bun init -y              # for Bun
# OR
npm init -y              # for npm
# OR
yarn init -y             # for Yarn
# OR
pnpm init                # for pnpm
```

#### Step 3: Create Directory Structure

Based on architecture pattern from interview:

**Feature-based structure:**

```bash
mkdir -p src/{features,shared,config,utils}
mkdir -p src/features/{auth,users,products}
```

**Layered structure:**

```bash
mkdir -p src/{routes,services,repositories,models,middleware,utils}
```

**MVC structure:**

```bash
mkdir -p src/{controllers,models,views,routes,middleware}
```

**Monorepo structure:**

```bash
mkdir -p packages/{api,web,shared}
mkdir -p packages/api/src
mkdir -p packages/web/src
mkdir -p packages/shared/src
```

#### Step 4: Install Core Dependencies

Based on tech stack from interview:

**Node.js + Express + TypeScript:**

```bash
bun add express
bun add -d @types/express @types/node typescript tsx
```

**Node.js + Fastify + TypeScript:**

```bash
bun add fastify
bun add -d @types/node typescript tsx
```

**Next.js:**

```bash
bunx create-next-app@latest . --typescript --tailwind --app --no-src-dir
```

**React + Vite:**

```bash
bun create vite . --template react-ts
bun install
```

**Python + FastAPI:**

```bash
uv init
uv add fastapi uvicorn pydantic
uv add --dev pytest ruff mypy
```

**Python + Django:**

```bash
uv init
uv add django
uv add --dev pytest ruff mypy
```

**Common additions based on interview:**

```bash
# Database ORMs
bun add prisma @prisma/client    # Prisma
bun add drizzle-orm              # Drizzle
bun add typeorm                  # TypeORM

# Validation
bun add zod                      # Zod
bun add yup                      # Yup

# Testing
bun add -d vitest                # Vitest
bun add -d jest @types/jest      # Jest

# Linting
bun add -d @biomejs/biome        # Biome
bun add -d eslint                # ESLint

# Logging
bun add pino                     # Pino
bun add winston                  # Winston

# Environment variables
bun add dotenv                   # dotenv
```

#### Step 5: Create .gitignore

**Standard .gitignore template:**

```bash
cat > .gitignore << 'EOF'
# Dependencies
node_modules/
.pnp
.pnp.js

# Testing
coverage/
*.lcov

# Production
build/
dist/
out/

# Environment
.env
.env.local
.env.*.local
*.env

# Logs
logs/
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*

# OS
.DS_Store
Thumbs.db

# IDE
.vscode/
.idea/
*.swp
*.swo
*~

# Package manager
bun.lockb
package-lock.json
yarn.lock
pnpm-lock.yaml

# Database
*.db
*.sqlite
*.sqlite3

# Ralphy
.ralphy-worktrees/
EOF
```

#### Step 6: Create Basic Config Files

**tsconfig.json (if TypeScript):**

```bash
cat > tsconfig.json << 'EOF'
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "lib": ["ES2022"],
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "outDir": "./dist",
    "rootDir": "./src",
    "types": ["bun-types"]
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
EOF
```

**biome.json (if Biome for linting):**

```bash
cat > biome.json << 'EOF'
{
  "$schema": "https://biomejs.dev/schemas/1.9.4/schema.json",
  "vcs": {
    "enabled": true,
    "clientKind": "git",
    "useIgnoreFile": true
  },
  "files": {
    "ignoreUnknown": false,
    "ignore": ["node_modules", "dist", "build"]
  },
  "formatter": {
    "enabled": true,
    "indentStyle": "space",
    "indentWidth": 2
  },
  "linter": {
    "enabled": true,
    "rules": {
      "recommended": true
    }
  }
}
EOF
```

**vitest.config.ts (if Vitest for testing):**

```bash
cat > vitest.config.ts << 'EOF'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html']
    }
  }
})
EOF
```

**.env.example (for environment variables):**

```bash
cat > .env.example << 'EOF'
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/dbname

# API Keys (from interview requirements)
GROQ_API_KEY=your_groq_key_here
DEEPGRAM_API_KEY=your_deepgram_key_here

# Server
PORT=3000
NODE_ENV=development
EOF
```

#### Step 7: Create Entry Point

**index.ts (basic entry point):**

```bash
cat > src/index.ts << 'EOF'
console.log("Hello from [project-name]!");
EOF
```

**Or for Express:**

```bash
cat > src/index.ts << 'EOF'
import express from 'express';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Hello from [project-name]!' });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
EOF
```

#### Step 8: Update package.json Scripts

```bash
# Add common scripts to package.json
cat > package.json << 'EOF'
{
  "name": "[project-name]",
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "bun --watch src/index.ts",
    "start": "bun src/index.ts",
    "build": "bun build src/index.ts --outdir dist",
    "test": "vitest",
    "test:watch": "vitest --watch",
    "lint": "biome check .",
    "lint:fix": "biome check --write .",
    "format": "biome format --write ."
  },
  "dependencies": {},
  "devDependencies": {}
}
EOF
```

#### Step 9: Verify Setup

```bash
# Test that everything works
bun install          # Install dependencies
bun run lint         # Should pass (or show fixable issues)
bun run dev          # Should start without errors (Ctrl+C to stop)
```

#### Step 10: Git Commit

```bash
git init
git add .
git commit -m "chore: initialize project foundation

- Initialize [package-manager] project
- Create directory structure ([pattern])
- Install core dependencies ([list])
- Configure [linting/testing] tools
- Add .gitignore and config files"
```

### Foundation Setup Decision Tree

**Based on interview answers, choose the right setup:**

```
IF backend = "Node.js" AND framework = "Express":
  → bun init -y
  → bun add express
  → bun add -d @types/express @types/node typescript
  → mkdir -p src/{routes,services,models,middleware}
  → Create Express entry point

IF backend = "Node.js" AND framework = "Fastify":
  → bun init -y
  → bun add fastify
  → bun add -d @types/node typescript
  → mkdir -p src/{routes,services,models,plugins}
  → Create Fastify entry point

IF frontend = "React" AND build_tool = "Vite":
  → bun create vite . --template react-ts
  → bun install
  → (structure already created by Vite)

IF frontend = "Next.js":
  → bunx create-next-app@latest . --typescript --tailwind --app
  → (structure already created by Next.js)

IF backend = "Python" AND framework = "FastAPI":
  → uv init
  → uv add fastapi uvicorn pydantic
  → mkdir -p src/{routes,services,models}
  → Create FastAPI entry point

IF database = "PostgreSQL" AND orm = "Prisma":
  → bun add prisma @prisma/client
  → bunx prisma init
  → (creates prisma/ directory and schema)

IF testing = "Vitest":
  → bun add -d vitest
  → Create vitest.config.ts

IF linting = "Biome":
  → bun add -d @biomejs/biome
  → bunx biome init
  → Create biome.json
```

### What Gets Marked as Completed

**NOTHING - because OpenCode doesn't create initialization tasks in the first place.**

The PRD/YAML starts with actual feature tasks:

```yaml
tasks:
  # Start directly with features - no initialization tasks
  - title: Create User model with email/password validation
    completed: false
    parallel_group: 1

  - title: Create Product model with name/price validation
    completed: false
    parallel_group: 1
```

**Foundation is already done by OpenCode before Ralphy runs.**

### Benefits of Foundation Setup

**Before (without foundation setup):**

- Ralphy tries to initialize project → 50% failure rate
- Ralphy tries to install dependencies → cache issues
- Ralphy tries to configure tools → complex, often fails
- Overall first-run success: 60-70%

**After (with foundation setup):**

- OpenCode handles initialization → 100% success (you verify it works)
- OpenCode clears cache → no cache issues
- OpenCode configures tools → you can test immediately
- Ralphy focuses on features → 80-90% first-run success

**Time Savings:**

- Foundation setup by OpenCode: 2-3 minutes
- Foundation setup by Ralphy: 10-15 minutes (with retries)
- **Net savings: 7-12 minutes per project**

### Example: Complete Foundation Setup

**User says:** "Create a REST API with Express, PostgreSQL, and Prisma"

**OpenCode does:**

```bash
# 1. Clear cache
bun pm cache rm

# 2. Initialize
cd ~/projects/my-api
bun init -y

# 3. Install dependencies
bun add express prisma @prisma/client zod
bun add -d @types/express @types/node typescript @biomejs/biome vitest

# 4. Create structure
mkdir -p src/{routes,services,models,middleware,utils}

# 5. Initialize Prisma
bunx prisma init

# 6. Create .gitignore (standard template)

# 7. Create tsconfig.json (strict mode)

# 8. Create biome.json (linting config)

# 9. Create vitest.config.ts (testing config)

# 10. Create src/index.ts (Express entry point)

# 11. Update package.json scripts

# 12. Test setup
bun install
bun run lint  # Should pass
bun run dev   # Should start (Ctrl+C)

# 13. Commit
git init
git add .
git commit -m "chore: initialize project foundation"

# 14. Update PRD.md - mark foundation tasks as completed: true
```

**Then provide user:**

```
✅ Project foundation initialized!

📁 Location: ~/projects/my-api
🔧 Stack: Express + PostgreSQL + Prisma + TypeScript
📦 Dependencies: Installed and verified
✅ Linting: Biome configured
✅ Testing: Vitest configured
🔧 Git: Repository initialized with foundation commit

📋 PRD: 25 feature tasks defined (no initialization tasks)
⚙️ Config: .ralphy/config.yaml created

🚀 Run this in a SEPARATE terminal:

cd ~/projects/my-api
ralphy --opencode --parallel --max-parallel 5 --verbose

⏱️  Estimated time: 30-40 minutes
📊 Ralphy will implement: 25 feature tasks
💡 Foundation is ready - Ralphy focuses ONLY on features!
```

## Preparation Workflow

When user requests Ralphy setup:

1. **CONDUCT INTERVIEW** - Ask all required question groups, wait for answers
2. **INITIALIZE PROJECT FOUNDATION** (CRITICAL - Do this BEFORE creating PRD):
   - Clear package manager cache: `bun pm cache rm`
   - Initialize project: `bun init -y`
   - Create directory structure
   - Install core dependencies
   - Create `.gitignore`, config files
   - Verify setup works
   - Git commit: "chore: initialize project foundation"
3. **SYNTHESIZE PRD** - Create PRD.md with ONLY feature tasks (no initialization tasks)
4. **Create .ralphy/config.yaml** with project-specific rules
5. **Provide command** for user to run in separate terminal

**IMPORTANT**: PRD/YAML should NOT include initialization tasks like:

- ❌ "Initialize Bun project" (OpenCode already did this)
- ❌ "Install dependencies" (OpenCode already did this)
- ❌ "Create .gitignore" (OpenCode already did this)
- ❌ "Configure linting" (OpenCode already did this)

PRD/YAML should ONLY include feature tasks like:

- ✅ "Create User model with email/password validation"
- ✅ "Implement GET /api/users endpoint with pagination"
- ✅ "Add JWT authentication middleware"
- ✅ "Write integration tests for auth flow"

## Example Commands (For User to Run)

```bash
# Basic: Sequential execution with verbose output
ralphy --opencode --verbose

# Fast: Parallel execution with 3 agents
ralphy --opencode --parallel --max-parallel 3 --verbose

# Quality: Better model, slower but higher quality
ralphy --opencode --model gemini-3-flash --parallel --max-parallel 3 --verbose

# Speed: Fast model for simple tasks
ralphy --opencode --model kiro-code-haiku --parallel --max-parallel 3 --verbose
```

## Model Selection Guide

**For User to Choose When Running Ralphy:**

| Model              | Speed                      | Quality       | Best For                      | Token Cost  |
| ------------------ | -------------------------- | ------------- | ----------------------------- | ----------- |
| `kiro-code-haiku`  | ⚡ Fast (1-2 min/task)     | ⭐⭐ Basic    | Simple CRUD, repetitive tasks | 💰 Low      |
| `gemini-3-flash`   | ⚡⚡ Medium (2-3 min/task) | ⭐⭐⭐ Good   | Balanced quality/speed        | 💰💰 Medium |
| Default (Sisyphus) | ⚡⚡⚡ Slow (3-5 min/task) | ⭐⭐⭐⭐ High | Complex logic, architecture   | 💰💰💰 High |

**Recommendation:**

- **Prototypes/MVPs**: `kiro-code-haiku` with parallel execution
- **Production code**: `gemini-3-flash` or default (Sisyphus)
- **Complex features**: Default (Sisyphus) sequential mode

## Performance Expectations

**From Real-World Test (225-task Systems Engineering Project):**

- **Duration**: ~8 hours (27 tasks/hr)
- **Token Usage**: ~95M tokens (Cost: ~$55.63 = $0.58/1M tokens)
- **Success Rate**: 100% (Systems: daemon, hotkeys, audio pipeline)
- **Average**: ~2.2 minutes per task
- **Architecture**: 1.1:1 LLM-to-Tool ratio (tight "Think → Act" verification loop)

**Parallel Performance Guide:**

- **Sequential (1 Agent)**: 8h 00m (Base)
- **3 Agents (Recommended)**: ~3h 20m (2.5x faster) - Safe, stable merges
- **5 Agents (Aggressive)**: ~2h 40m (3.5x faster) - More merge locks
- **6+ Agents**: Diminishing returns (git lock contention)

**Comparison to OpenCode Direct Usage:**

- Ralphy uses similar tokens to 2-3 normal OpenCode conversations
- But runs for 30-60+ minutes (blocks OpenCode session)
- **Solution**: Run in separate terminal, keep OpenCode free

## ⚠️ CRITICAL: Git Repository Requirement

**Parallel mode (`--parallel`) REQUIRES a git repository.**

Ralphy uses git worktrees for parallel execution. If you see this error:

```
[ERROR] fatal: not a git repository
```

**OpenCode will handle this during setup:**

```bash
git init
git add .
git commit -m "initial commit"
```

**Without git:** User can only run sequential mode (no `--parallel` flag)

## Setup Example (After Interview)

**After conducting the full interview, OpenCode does:**

```bash
# 1. Create project directory
mkdir my-crud-app && cd my-crud-app

# 2. Create comprehensive PRD.md (based on interview answers)
# This will be a detailed 200-500 line document with:
# - Complete tech stack specification
# - All data models with fields and validations
# - All API endpoints with request/response formats
# - Detailed task breakdown (20-50 tasks)
# - Validation rules, error handling, security requirements

# 3. Initialize git
git init
git add .
git commit -m "initial commit"

# 4. Create .ralphy/config.yaml (based on interview answers)
mkdir .ralphy
cat > .ralphy/config.yaml << 'EOF'
project:
  name: "my-crud-app"
  language: "JavaScript"
  framework: "Express"

commands:
  test: "bun test"
  lint: "bun run lint"
  build: "bun run build"

rules:
  - "use async/await for all async operations"
  - "add error handling to all endpoints"
  - "follow REST API conventions"
  - "validate all inputs with Zod schemas"
  - "return proper HTTP status codes"
  - "add JSDoc comments to all functions"

boundaries:
  never_touch:
    - "node_modules/**"
    - "*.lock"
EOF
```

**Then provide user with:**

```
✅ Ralphy setup complete!

📁 Location: ~/projects/my-crud-app
📋 PRD: 35 tasks defined across 8 phases
⚙️ Config: .ralphy/config.yaml created with project rules
🔧 Git: Repository initialized

🚀 Run this in a SEPARATE terminal:

cd ~/projects/my-crud-app
ralphy --opencode --model kiro-code-haiku --parallel --max-parallel 3 --verbose

⏱️  Estimated time: 45-60 minutes (35 tasks × ~1.5 min/task)
📊 Token usage: ~350k tokens
💡 Monitor progress in that terminal. OpenCode is free for other work.

Model recommendations:
- Fast prototype: kiro-code-haiku (recommended for this project)
- Balanced: gemini-3-flash
- High quality: (default/Sisyphus)
```

## Configuration

### Initialize Project Config

```bash
ralphy --init  # Creates .ralphy/config.yaml with auto-detected settings
```

### Config Structure (.ralphy/config.yaml)

```yaml
project:
  name: "my-app"
  language: "TypeScript"
  framework: "Next.js"

commands:
  test: "bun test"
  lint: "bun run lint"
  build: "bun run build"

rules:
  - "use server actions not API routes"
  - "follow error pattern in src/utils/errors.ts"

boundaries:
  never_touch:
    - "src/legacy/**"
    - "*.lock"

capabilities:
  browser: "auto" # "auto", "true", or "false"
```

## Task Sources

### Markdown (Default)

**PRD.md:**

```markdown
## Tasks

- [ ] create auth system
- [ ] add dashboard
- [x] setup database (skipped if checked)
```

```bash
ralphy --opencode --prd PRD.md
```

### Markdown Folder (Large Projects)

```
prd/
  backend.md      # - [ ] create user API
  frontend.md     # - [ ] add login page
  infra.md        # - [ ] setup CI/CD
```

```bash
ralphy --opencode --prd ./prd/
```

### YAML

**tasks.yaml:**

```yaml
tasks:
  - title: create auth
    completed: false
  - title: add dashboard
    completed: false
```

```bash
ralphy --opencode --yaml tasks.yaml
```

### GitHub Issues

```bash
ralphy --opencode --github owner/repo
ralphy --opencode --github owner/repo --github-label "ready"
```

## Execution Modes

### Single Task Mode

```bash
ralphy --opencode "add login button"
ralphy --opencode "fix the auth bug"
```

### Parallel Execution

**⚠️ REQUIRES git repository initialized first!**

```bash
# Initialize git (one-time setup)
git init && git add . && git commit -m "initial commit"

# Then run parallel
ralphy --opencode --parallel                  # 3 agents default (Recommended)
ralphy --opencode --parallel --max-parallel 5 # 5 agents (Max Speed)
```

**Recommendation:**

- **Small Project (<50 tasks)**: Sequential or 3 agents
- **Medium Project (50-200 tasks)**: **3 agents** (Best balance)
- **Large Project (200+ tasks)**: 5 agents

Each agent gets isolated worktree + branch:

```

Each agent gets isolated worktree + branch:

```

Agent 1 → /tmp/xxx/agent-1 → ralphy/agent-1-create-auth
Agent 2 → /tmp/xxx/agent-2 → ralphy/agent-2-add-dashboard

````

**YAML parallel groups** (control execution order):

```yaml
tasks:
  - title: Create User model
    parallel_group: 1
  - title: Create Post model
    parallel_group: 1 # same group = runs together
  - title: Add relationships
    parallel_group: 2 # runs after group 1
````

### Branch Workflow

```bash
ralphy --opencode --branch-per-task                # branch per task
ralphy --opencode --branch-per-task --create-pr    # + create PRs
ralphy --opencode --branch-per-task --draft-pr     # + draft PRs
ralphy --opencode --base-branch main               # branch from main
```

Branch naming: `ralphy/<task-slug>`

## Browser Automation

Ralphy integrates with [agent-browser](https://agent-browser.dev) for UI testing.

```bash
ralphy --opencode "test the login flow" --browser    # force enable
ralphy --opencode "add checkout" --no-browser        # force disable
ralphy --opencode "build feature"                    # auto-detect (default)
```

**Available commands during tasks:**

- `agent-browser open <url>` - navigate to URL
- `agent-browser snapshot` - get element refs (@e1, @e2)
- `agent-browser click @e1` - click element
- `agent-browser type @e1 "text"` - type into input
- `agent-browser screenshot <file>` - capture screenshot

## Common Options

| Flag                 | Description                              |
| -------------------- | ---------------------------------------- |
| `--opencode`         | **Use OpenCode as AI engine (REQUIRED)** |
| `--prd PATH`         | Task file or folder (default: PRD.md)    |
| `--yaml FILE`        | YAML task file                           |
| `--github REPO`      | Use GitHub issues (owner/repo)           |
| `--github-label TAG` | Filter issues by label                   |
| `--parallel`         | Run tasks in parallel                    |
| `--max-parallel N`   | Max parallel agents (default: 3)         |
| `--no-merge`         | Skip auto-merge in parallel mode         |
| `--branch-per-task`  | Create branch per task                   |
| `--base-branch NAME` | Base branch for branching                |
| `--create-pr`        | Create PRs after tasks                   |
| `--draft-pr`         | Create draft PRs                         |
| `--no-tests`         | Skip test execution                      |
| `--no-lint`          | Skip linting                             |
| `--fast`             | Skip tests + lint                        |
| `--no-commit`        | Don't auto-commit changes                |
| `--max-iterations N` | Stop after N tasks                       |
| `--max-retries N`    | Retries per task (default: 3)            |
| `--retry-delay N`    | Seconds between retries (default: 5)     |
| `--dry-run`          | Preview without executing                |
| `--browser`          | Enable browser automation                |
| `--no-browser`       | Disable browser automation               |
| `-v, --verbose`      | Debug output                             |

## Example Workflows

### Basic PRD Workflow

```bash
# 1. Create PRD.md in project root
cat > PRD.md << 'EOF'
## Authentication System

- [ ] Create user model with email/password
- [ ] Add JWT token generation
- [ ] Implement login endpoint
- [ ] Add protected route middleware
- [ ] Write tests for auth flow
EOF

# 2. Initialize Ralphy config
ralphy --init

# 3. Initialize git (REQUIRED for parallel mode)
git init && git add . && git commit -m "initial commit"

# 4. Run autonomous loop
ralphy --opencode --verbose
```

### Parallel Development

```bash
# Create parallel task groups
cat > tasks.yaml << 'EOF'
tasks:
  - title: Setup database schema
    parallel_group: 1
  - title: Create API routes
    parallel_group: 2
  - title: Build frontend components
    parallel_group: 2
  - title: Write integration tests
    parallel_group: 3
EOF

# Initialize git (REQUIRED)
git init && git add . && git commit -m "initial commit"

# Run with parallel execution
ralphy --opencode --yaml tasks.yaml --parallel --max-parallel 3 --verbose
```

### Feature Branch + PR Workflow

```bash
# Create feature branches with PRs
ralphy --opencode \
  --prd features.md \
  --branch-per-task \
  --create-pr \
  --base-branch main
```

### GitHub Issues Integration

```bash
# Work on labeled issues
ralphy --opencode \
  --github myorg/myrepo \
  --github-label "ready-for-dev" \
  --branch-per-task \
  --create-pr
```

## OpenCode's Preparation Checklist

When user requests Ralphy setup, OpenCode MUST follow this sequence:

### Step 0: CONDUCT INTERVIEW (MANDATORY - DO NOT SKIP)

**This is the MOST IMPORTANT step. PRD quality = Ralphy success.**

1. **Ask Phase 1 questions** (Project Basics) - wait for answers
2. **Ask Phase 2 questions** (Tech Stack) - wait for answers
3. **Ask Phase 3 questions** (Architecture) - wait for answers
4. **Ask Phase 4 questions** (Features & Requirements) - wait for answers
5. **Ask Phase 5 questions** (Quality & Standards) - wait for answers
6. **Ask Phase 6 questions** (Constraints - optional) - wait for answers

**DO NOT proceed to Step 1 until ALL required answers are collected.**

### Step 1: Synthesize Comprehensive PRD.md

Based on interview answers, create a detailed PRD (200-500 lines) with:

```markdown
# [Project Name from interview]

## Overview

[Problem statement, users, purpose from interview]

## Tech Stack

- **Backend**: [specific language + framework from interview]
- **Frontend**: [specific framework + styling from interview]
- **Database**: [specific type + ORM from interview]
- **Package Manager**: [from interview, default: bun]
- **Testing**: [from interview]
- **Linting**: [from interview]

## Architecture

- **Pattern**: [MVC/Layered/Feature-based from interview]
- **Structure**: [Monolith/Monorepo/Microservices from interview]
- **Design Patterns**: [specific patterns from interview]

## Data Models

### [Entity 1 from interview]
```

Fields:

- id: UUID/Integer (primary key)
- [field1]: [type] ([constraints from interview])
- [field2]: [type] ([constraints from interview])
- createdAt: DateTime
- updatedAt: DateTime

Relationships:

- [relationship description from interview]

Validations:

- [specific validation rules from interview]

````

### [Entity 2 from interview]
[repeat structure]

## API Endpoints (if applicable)

### [Resource 1 from interview]

#### GET /api/[resource]
- **Description**: [from interview]
- **Auth**: [required/optional/none from interview]
- **Query Params**:
  - limit (number, default: 10)
  - offset (number, default: 0)
  - sort (string, optional)
  - filter (string, optional)
- **Response**: 200 OK
  ```json
  {
    "data": [...],
    "total": number,
    "limit": number,
    "offset": number
  }
````

- **Errors**:
  - 400 Bad Request (invalid params)
  - 401 Unauthorized (if auth required)
  - 500 Internal Server Error

#### POST /api/[resource]

- **Description**: [from interview]
- **Auth**: [required/optional/none from interview]
- **Body**:
  ```json
  {
    "[field1]": "[type]",
    "[field2]": "[type]"
  }
  ```
- **Validations**:
  - [specific validation rules from interview]
- **Response**: 201 Created
  ```json
  {
    "id": "...",
    "[field1]": "...",
    "[field2]": "..."
  }
  ```
- **Errors**:
  - 400 Bad Request (validation failed)
  - 401 Unauthorized (if auth required)
  - 409 Conflict (duplicate)
  - 500 Internal Server Error

[Continue for PUT, DELETE endpoints]

## Features & Tasks

**IMPORTANT: Do NOT include initialization/setup tasks. OpenCode handles those.**

### Phase 1: Data Layer (Priority: Critical)

- [ ] Create [Entity1] model/schema
  - Add fields: [list all fields with types]
  - Add validations: [list all validation rules from interview]
  - Add indexes: [if specified]
- [ ] Create [Entity2] model/schema
  - Add fields: [list all fields with types]
  - Add validations: [list all validation rules from interview]
- [ ] Set up relationships between entities
  - [Entity1] [relationship type] [Entity2]
- [ ] Create database migrations
- [ ] Create seed data script with sample data

### Phase 2: Validation Layer (Priority: Critical)

- [ ] Create [Entity1] model/schema
  - Add fields: [list all fields with types]
  - Add validations: [list all validation rules from interview]
  - Add indexes: [if specified]
- [ ] Create [Entity2] model/schema
  - Add fields: [list all fields with types]
  - Add validations: [list all validation rules from interview]
- [ ] Set up relationships between entities
  - [Entity1] [relationship type] [Entity2]
- [ ] Create database migrations
- [ ] Create seed data script with sample data

### Phase 3: Validation Layer (Priority: Critical)

- [ ] Create validation schemas for [Entity1]
  - Required fields: [list]
  - Format validations: [list from interview]
  - Custom validations: [list from interview]
- [ ] Create validation schemas for [Entity2]
  - [repeat structure]
- [ ] Create reusable validation utilities
- [ ] Add validation error formatting

### Phase 4: API Layer - [Resource 1] (Priority: High)

- [ ] Create GET /api/[resource] endpoint
  - Implement pagination (limit, offset)
  - Add filtering by [fields from interview]
  - Add sorting by [fields from interview]
  - Return format: [specific format from interview]
  - Add error handling for [cases from interview]
  - Add input validation
- [ ] Create POST /api/[resource] endpoint
  - Validate request body with schema
  - Check for duplicates: [specific logic from interview]
  - Hash sensitive fields if needed
  - Return 201 with created resource
  - Add error handling for [cases from interview]
- [ ] Create PUT /api/[resource]/:id endpoint
  - Validate ID format and existence
  - Validate update fields with schema
  - Handle partial updates
  - Return updated resource
  - Add error handling for [cases from interview]
- [ ] Create DELETE /api/[resource]/:id endpoint
  - Validate ID format and existence
  - Handle cascade deletes: [specific logic from interview]
  - Return 204 No Content
  - Add error handling for [cases from interview]

### Phase 5: API Layer - [Resource 2] (Priority: High)

[Repeat Phase 4 structure for each resource]

### Phase 6: Authentication (if applicable, Priority: High)

- [ ] Implement [auth strategy from interview]
- [ ] Create POST /api/auth/register endpoint
  - Validate email format and uniqueness
  - Validate password strength: [rules from interview]
  - Hash password with [library]
  - Create user record
  - Generate [token type] token
  - Return token and user data
- [ ] Create POST /api/auth/login endpoint
  - Validate credentials
  - Generate [token type] token
  - Return token and user data
- [ ] Create authentication middleware
  - Verify [token type] token
  - Attach user to request
  - Handle expired tokens
- [ ] Add authorization logic
  - Implement [role/permission system from interview]
  - Create authorization middleware
- [ ] Protect endpoints with auth middleware
  - [List which endpoints need auth]

### Phase 7: Frontend (if applicable, Priority: Medium)

- [ ] Initialize [frontend framework] with [build tool]
- [ ] Configure [styling solution]
- [ ] Set up routing
- [ ] Create API client utility
  - Base URL configuration
  - Error handling
  - Token management (if auth)
- [ ] Create [Component1] component
  - Props: [list from interview]
  - State: [list from interview]
  - Events: [list from interview]
  - Validation: [list from interview]
  - API integration
- [ ] Create [Component2] component
      [repeat structure]
- [ ] Implement loading states
- [ ] Implement error states
- [ ] Implement success feedback

### Phase 8: Testing (Priority: High)

- [ ] Write unit tests for [Entity1] model
  - Test validations
  - Test relationships
  - Test edge cases
- [ ] Write unit tests for [Entity2] model
      [repeat structure]
- [ ] Write integration tests for GET /api/[resource]
  - Test successful retrieval
  - Test pagination
  - Test filtering
  - Test sorting
  - Test error cases
- [ ] Write integration tests for POST /api/[resource]
  - Test successful creation
  - Test validation errors
  - Test duplicate handling
  - Test error cases
- [ ] Write integration tests for PUT /api/[resource]/:id
  - Test successful update
  - Test partial updates
  - Test validation errors
  - Test not found case
- [ ] Write integration tests for DELETE /api/[resource]/:id
  - Test successful deletion
  - Test not found case
  - Test cascade behavior
- [ ] Write E2E tests for [critical flow from interview]
- [ ] Achieve [X]% test coverage target from interview

### Phase 9: Documentation (Priority: Medium)

- [ ] Write README.md
  - Project description
  - Prerequisites
  - Installation steps
  - Environment variables
  - Running the app
  - Running tests
  - Project structure
- [ ] Document all API endpoints
  - [Use Swagger/OpenAPI if specified]
  - Request/response examples
  - Error codes and meanings
- [ ] Add code comments
  - JSDoc/docstrings for all functions
  - Explain complex logic
  - Document assumptions
- [ ] Create .env.example with all required variables
- [ ] Document database schema
- [ ] Add usage examples

### Phase 10: Security & Polish (Priority: High)

- [ ] Add input sanitization for [fields from interview]
- [ ] Implement rate limiting: [rules from interview]
- [ ] Add CORS configuration: [rules from interview]
- [ ] Implement [security requirements from interview]
- [ ] Add comprehensive error messages
- [ ] Add request logging
- [ ] Add response time logging
- [ ] Create npm/bun scripts:
  - start: Start production server
  - dev: Start development server
  - test: Run tests
  - test:watch: Run tests in watch mode
  - lint: Run linter
  - lint:fix: Fix linting issues
  - build: Build for production (if applicable)
  - migrate: Run database migrations
  - seed: Seed database
- [ ] Final integration testing
- [ ] Security audit
- [ ] Performance testing

## Validation Rules

[Comprehensive list of ALL validation rules from interview]

## Error Handling Strategy

[Error handling approach and formats from interview]

## Security Requirements

[All security requirements from interview]

## Constraints & Boundaries

[Any protected areas or limitations from interview]

## Success Criteria

- [ ] All CRUD operations work correctly
- [ ] All validations enforce business rules from interview
- [ ] All tests pass with [X]% coverage from interview
- [ ] API returns proper HTTP status codes and error messages
- [ ] Documentation is complete and accurate
- [ ] Code follows [style/pattern] conventions from interview
- [ ] No security vulnerabilities
- [ ] [Any additional criteria from interview]

````

**Key Points:**
- PRD should be 200-500 lines for a typical project
- Every task should be specific and actionable
- Include exact validation rules, not generic statements
- Specify exact API request/response formats
- Break down complex features into 3-5 subtasks
- Include error handling for each endpoint
- Specify test cases explicitly

### Step 2: Initialize Git Repository
```bash
cd [project-directory]
git init
git add .
git commit -m "initial commit"
````

### Step 3: Create .ralphy/config.yaml

Based on interview answers:

```yaml
project:
  name: "[project-name from interview]"
  language: "[language from interview]"
  framework: "[framework from interview]"

commands:
  test: "[test command from interview]"
  lint: "[lint command from interview]"
  build: "[build command from interview]"

rules:
  - "[specific rule 1 from interview]"
  - "[specific rule 2 from interview]"
  - "[specific rule 3 from interview]"
  - "add error handling to all endpoints"
  - "validate all inputs before processing"
  - "return proper HTTP status codes"
  - "add [comment style] comments to all functions"
  - "[any other rules from interview]"

boundaries:
  never_touch:
    - "node_modules/**"
    - "*.lock"
    - "[any protected areas from interview]"

capabilities:
  browser: "[auto/true/false based on project needs]"
```

### Step 4: Provide User with Command

**Template for handoff message:**

```
✅ Ralphy setup complete!

📁 Location: [project-path]
📋 PRD: [number] tasks defined across [number] phases
⚙️ Config: .ralphy/config.yaml created with [number] project rules
🔧 Git: Repository initialized
📝 Interview: [number] requirements captured

🚀 Run this in a SEPARATE terminal:

cd [project-path]
ralphy --opencode --model [recommended-model] --parallel --max-parallel 3 --verbose

⏱️  Estimated time: [calculated: tasks × 1.5-2 min] minutes
📊 Token usage: ~[calculated: tasks × 10k] tokens
💡 Monitor progress in that terminal. OpenCode is free for other work.

Model recommendations based on your project:
- Fast prototype: kiro-code-haiku (1-2 min/task, good for [project type])
- Balanced quality: gemini-3-flash (2-3 min/task, recommended)
- High quality: (default/Sisyphus) (3-5 min/task, for complex logic)

Next steps:
1. Review PRD.md to verify all requirements are captured
2. Run the command above in a separate terminal
3. Monitor progress with --verbose output
4. Return to OpenCode when complete for code review
```

## Why OpenCode Doesn't Run Ralphy Directly

**The Problem:**

- Ralphy runs for 30-60+ minutes
- Uses ~300k tokens (similar to 2-3 normal OpenCode conversations)
- Blocks OpenCode session completely during execution
- User can't use OpenCode for anything else

**The Solution:**

- OpenCode **prepares** the project (PRD, git, config)
- User **runs** Ralphy in a separate terminal
- OpenCode remains **free** for other work
- User can **monitor** Ralphy progress independently

**Benefits:**

- ✅ OpenCode available for other tasks
- ✅ User controls when Ralphy runs
- ✅ Can stop/restart Ralphy without affecting OpenCode
- ✅ Better resource management
- ✅ Clearer separation of concerns

## Integration with OpenCode

Ralphy uses OpenCode agents (Sisyphus, Oracle, etc.) for task execution:

1. **Task Parsing**: Ralphy reads PRD/YAML/Issues
2. **Loop Execution**: For each task, Ralphy invokes `opencode run` CLI
3. **OpenCode Agents**: Sisyphus orchestrates, delegates to specialists
4. **Verification**: Ralphy checks task completion, retries if needed
5. **Tracking**: Updates task status in source file
6. **Merge**: AI-assisted conflict resolution for parallel branches

## Requirements

- **OpenCode CLI**: Must be installed and configured
- **Git**: Required for parallel mode
- **Ralphy CLI**: `bun add -g ralphy-cli` (recommended) or `npm install -g ralphy-cli`
- **gh CLI**: Optional, for `--create-pr` and GitHub issues
- **agent-browser**: Optional, for `--browser` automation

## Troubleshooting (For User Running Ralphy)

### Git repository error (MOST COMMON)

**Problem**: `[ERROR] fatal: not a git repository`

**Solution**: OpenCode should have initialized git during setup. If not:

```bash
git init
git add .
git commit -m "initial commit"
```

Then retry with `--parallel` flag.

**Alternative**: Run without parallel mode (slower):

```bash
ralphy --opencode --verbose
```

### Ralphy not using OpenCode

**Problem**: Ralphy defaults to Claude Code.

**Solution**: Always include `--opencode` flag:

```bash
ralphy --opencode "your task"
```

### Model selection

**Problem**: Want to use specific OpenCode model.

**Solution**: Use `--model` flag:

```bash
# Fast (1-2 min/task)
ralphy --opencode --model kiro-code-haiku --parallel --max-parallel 3

# Balanced (2-3 min/task)
ralphy --opencode --model gemini-3-flash --parallel --max-parallel 3

# High quality (3-5 min/task)
ralphy --opencode --parallel --max-parallel 3
```

### Tasks not completing

**Problem**: Task stuck in retry loop.

**Solution**: Check logs with `--verbose`, increase `--max-retries`:

```bash
ralphy --opencode --verbose --max-retries 5
```

### Merge conflicts

**Problem**: AI couldn't resolve merge conflicts.

**Solution**:

1. Check which branch failed (shown in output)
2. Manually merge: `git merge <branch-name>`
3. Resolve conflicts in files
4. Commit: `git add . && git commit -m "resolve conflicts"`

Or use `--no-merge` to handle merges manually:

```bash
ralphy --opencode --parallel --no-merge
```

## Lessons Learned: Common Issues & Solutions

### Issue 1: Bun Cache Corruption (CRITICAL)

**Symptom**: Tasks fail with "FileNotFound: failed copying files from cache" or "Unknown error" when installing packages.

**Root Cause**: Bun's package cache can become corrupted, causing all `bun install` operations to fail.

**Solution**: Clear Bun cache BEFORE running Ralphy:

```bash
bun pm cache rm
cd ~/projects/your-project
ralphy --opencode --yaml tasks.yaml --parallel --max-parallel 5
```

**Prevention**: Add this to project setup workflow:

```bash
# In OpenCode's preparation step
bun pm cache rm  # Clear cache first
bun init -y      # Initialize project
git init && git add . && git commit -m "initial commit"
```

### Issue 2: Task Dependency Structure (CRITICAL)

**Symptom**: 80% of tasks fail because they depend on tasks that haven't completed yet.

**Root Cause**: All tasks in same `parallel_group` start from the same git commit. If Task 2 needs output from Task 1, but both are in `parallel_group: 1`, Task 2 will fail.

**Bad Example**:

```yaml
tasks:
  - title: Initialize Bun project
    parallel_group: 1 # ❌ WRONG - This shouldn't be a task at all!
  - title: Configure Biome
    parallel_group: 1 # ❌ WRONG - This shouldn't be a task at all!
  - title: Install dependencies
    parallel_group: 1 # ❌ WRONG - This shouldn't be a task at all!
```

**Why it's bad**: OpenCode should have done initialization BEFORE creating the PRD. These aren't feature tasks.

**Good Example**:

```yaml
tasks:
  # No initialization tasks - OpenCode already did that
  # Start directly with features

  # Phase 1: Data Models (parallel)
  - title: Create User model with email/password validation
    parallel_group: 1
  - title: Create Product model with name/price validation
    parallel_group: 1

  # Phase 2: API Endpoints (parallel after Phase 1)
  - title: Implement GET /api/users with pagination
    parallel_group: 2
  - title: Implement POST /api/users with validation
    parallel_group: 2
  - title: Implement GET /api/products with filtering
    parallel_group: 2
  - title: Implement POST /api/products with validation
    parallel_group: 2
```

**Dependency Rules**:

- `parallel_group: 0` = Sequential (runs alone, blocks next phase)
- `parallel_group: N` = All tasks in group N run together, AFTER all lower groups complete
- Tasks in same group start from same git commit
- Use sequential groups (0) for: project init, research tasks, critical dependencies
- Use parallel groups (2+) for: independent features, similar tasks, parallel APIs

### Issue 3: Foundation Not Initialized

**Symptom**: Tasks fail because no package.json, tsconfig.json, or project structure exists.

**Root Cause**: OpenCode didn't initialize the project foundation before creating the PRD. Ralphy expects a working foundation to exist.

**Solution**: OpenCode MUST initialize the project foundation BEFORE creating PRD:

```bash
# During Ralphy preparation (OpenCode does this FIRST)
cd ~/projects/your-project

# 1. Clear cache
bun pm cache rm

# 2. Initialize package manager
bun init -y  # or npm init -y

# 3. Create basic structure
mkdir -p src/{routes,services,models,utils}

# 4. Install core dependencies (based on interview)
bun add express zod
bun add -d @types/express @types/node typescript @biomejs/biome vitest

# 5. Create config files
# (tsconfig.json, biome.json, .gitignore, etc.)

# 6. Verify it works
bun install
bun run lint

# 7. Commit foundation
git init
git add .
git commit -m "chore: initialize project foundation"

# 8. NOW create PRD.md with ONLY feature tasks
# (no initialization tasks in the PRD)
```

**Prevention**: OpenCode's preparation workflow:

1. ✅ Conduct interview
2. ✅ **Initialize project foundation** (BEFORE creating PRD)
3. ✅ Create PRD.md (with ONLY feature tasks)
4. ✅ Create .ralphy/config.yaml
5. ✅ Provide command to user

**Key Point**: PRD/YAML should NOT have initialization tasks because OpenCode already did the initialization.

### Issue 4: Task Granularity

**Symptom**: Tasks succeed or fail inconsistently.

**Pattern Observed**:

- ✅ **Simple tasks succeed**: Create directories, create single files, copy templates
- ❌ **Complex tasks fail**: Install + configure + test tools, multi-step setups

**Solution**: Break complex tasks into atomic steps:

**Bad (Complex)**:

```yaml
- title: Set up testing with Vitest
  # This does: install vitest, create config, write sample test, run test
```

**Good (Atomic)**:

```yaml
- title: Install Vitest and dependencies
  parallel_group: 2
- title: Create vitest.config.ts
  parallel_group: 2
- title: Write sample test file
  parallel_group: 3 # After config exists
- title: Run tests to verify setup
  parallel_group: 3
```

**Atomic Task Guidelines**:

- One clear action per task
- No "and" in task titles
- Each task = 1 file created OR 1 package installed OR 1 config modified
- Complex features = 3-5 atomic tasks

### Issue 5: Retry Strategy

**Symptom**: Failed tasks don't automatically retry with fixes.

**How Ralphy Works**:

- Failed tasks stay `completed: false`
- Ralphy moves to next phase regardless
- **Does NOT retry in same run**

**Recovery Workflow**:

```bash
# 1. Let first run complete (even with failures)
ralphy --opencode --yaml tasks.yaml --parallel --max-parallel 5

# 2. Check what failed
cat tasks.yaml | grep "completed: false"

# 3. Fix root cause (e.g., clear Bun cache)
bun pm cache rm

# 4. Re-run Ralphy (only retries failed tasks)
ralphy --opencode --yaml tasks.yaml --parallel --max-parallel 5

# 5. Repeat until all tasks complete
```

**Expected Iterations**:

- **Simple projects**: 1-2 runs (90%+ success rate)
- **Complex projects**: 2-3 runs (70-80% success rate per run)
- **With cache issues**: 2 runs (first fails, second succeeds after cache clear)

### Issue 6: Parallel Execution Limits

**Symptom**: Too many parallel agents cause resource exhaustion or rate limiting.

**Observed Behavior**:

- 3 agents: Stable, good success rate
- 5 agents: Stable, faster
- 10 agents: Resource contention, some failures
- 15+ agents: High failure rate, rate limiting

**Recommendations**:

```bash
# Conservative (most stable)
ralphy --opencode --parallel --max-parallel 3

# Balanced (recommended)
ralphy --opencode --parallel --max-parallel 5

# Aggressive (only for simple tasks)
ralphy --opencode --parallel --max-parallel 8

# Too many (not recommended)
ralphy --opencode --parallel --max-parallel 10+  # ❌ High failure rate
```

**Factors**:

- CPU cores available
- OpenCode rate limits
- Task complexity
- Network bandwidth

### Pre-Flight Checklist (For OpenCode)

Before providing Ralphy command to user, verify:

```bash
# 1. Clear package manager cache
bun pm cache rm  # or npm cache clean --force

# 2. Initialize project foundation
bun init -y
mkdir -p src/{routes,services,models,utils}

# 3. Verify git repository
git status  # Should show initialized repo

# 4. Verify YAML structure
# - Phase 1 (foundation) uses parallel_group: 0
# - Subsequent phases use parallel_group: 2, 3, 4...
# - No circular dependencies
# - Atomic tasks (one action each)

# 5. Commit foundation
git add .
git commit -m "chore: initialize project foundation"

# 6. Mark foundation tasks as completed in YAML
# completed: true for initialization tasks
```

### Success Rate Expectations

**Realistic Expectations**:

- **First run**: 60-80% success rate (foundation + simple tasks)
- **Second run**: 80-95% success rate (retry failed tasks)
- **Third run**: 95-100% success rate (edge cases)

**Red Flags** (investigate if you see these):

- <50% success rate on first run → Check task dependencies
- Same tasks failing repeatedly → Check for cache/environment issues
- All install tasks failing → Clear package manager cache
- Random failures → Reduce parallel agents

## After Ralphy Completes

### 1. Review the Results

```bash
# Check what was built
ls -la

# Review git history
git log --oneline

# Check PRD completion
cat PRD.md
```

### 2. Test the Application

```bash
# Run tests if available
bun test

# Start the app
bun start

# Check functionality
```

### 3. Review Code Quality

- Check for proper error handling
- Verify validation logic
- Review API endpoints
- Test edge cases
- Check documentation

### 4. Cleanup (Optional)

```bash
# Remove Ralphy worktrees
rm -rf .ralphy-worktrees

# Clean up Ralphy branches if using --no-merge
git branch | grep ralphy | xargs git branch -D
```

### 5. Return to OpenCode

- Report results to OpenCode
- Request code review if needed
- Ask for improvements or refinements
- Continue development with OpenCode
