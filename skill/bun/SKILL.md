---
name: bun
description: Build fast applications with Bun JavaScript runtime. Use when creating Bun projects, using Bun APIs, bundling, testing, or working with Bun-specific features.
---

# Bun - The Fast JavaScript Runtime

Build and run JavaScript/TypeScript applications with Bun's all-in-one toolkit.

## When to Use

- Creating new JavaScript/TypeScript projects
- Replacing Node.js for faster development
- Using Bun's built-in APIs (SQLite, HTTP server, etc.)
- Bundling and building for production
- Running tests with built-in test runner

## Quick Start

```bash
# Install Bun
curl -fsSL https://bun.sh/install | bash

# Create new project
bun init

# Run TypeScript directly (no build step!)
bun run index.ts

# Install packages (faster than npm)
bun install

# Run scripts
bun run dev
```

## Package Management

```bash
bun install              # Install all from package.json
bun add express          # Add dependency
bun add -d typescript    # Add dev dependency
bun remove express       # Remove package
bun update               # Update packages
bunx prisma generate     # Run package binaries (like npx)
```

## Bun Runtime APIs

### File I/O (Super Fast)

```typescript
const file = Bun.file('data.json');
const content = await file.text();
const json = await file.json();

// Write files
await Bun.write('output.txt', 'Hello, Bun!');
await Bun.write('data.json', JSON.stringify({ key: 'value' }));

// File metadata
console.log(file.size, file.type, file.lastModified);

// Glob files
const glob = new Bun.Glob('**/*.ts');
for await (const file of glob.scan('.')) {
  console.log(file);
}
```

### HTTP Server

```typescript
const server = Bun.serve({
  port: 3000,
  fetch(req) {
    const url = new URL(req.url);
    
    if (url.pathname === '/') {
      return new Response('Hello, Bun!');
    }
    
    if (url.pathname === '/json') {
      return Response.json({ message: 'Hello!' });
    }
    
    return new Response('Not Found', { status: 404 });
  },
});
```

### WebSocket Server

```typescript
Bun.serve({
  fetch(req, server) {
    if (server.upgrade(req)) return;
    return new Response("WebSocket upgrade failed", { status: 500 });
  },
  websocket: {
    open(ws) { ws.subscribe('chat'); },
    message(ws, msg) { ws.publish('chat', msg); },
    close(ws) { ws.unsubscribe('chat'); },
  },
});
```

### SQLite (Built-in)

```typescript
import { Database } from 'bun:sqlite';

const db = new Database('mydb.sqlite');

// Query
const users = db.prepare('SELECT * FROM users').all();
const user = db.prepare('SELECT * FROM users WHERE id = ?').get(1);

// Insert
db.prepare('INSERT INTO users (name, email) VALUES (?, ?)').run('Alice', 'alice@example.com');

// Transaction
const insertMany = db.transaction((users) => {
  for (const user of users) {
    db.prepare('INSERT INTO users (name) VALUES (?)').run(user.name);
  }
});
```

### Password Hashing (Built-in)

```typescript
const hash = await Bun.password.hash('mypassword', {
  algorithm: 'argon2id',
});

const isValid = await Bun.password.verify('mypassword', hash);
```

### Spawn Processes

```typescript
const proc = Bun.spawn(['ls', '-la'], { cwd: '/home/user' });
const output = await new Response(proc.stdout).text();

// Shell command
const { stdout } = Bun.spawn({
  cmd: ['sh', '-c', 'echo $HOME'],
  stdout: 'pipe',
});
```

## Testing

```typescript
import { describe, test, expect, mock } from 'bun:test';

describe('Math', () => {
  test('addition', () => {
    expect(1 + 1).toBe(2);
  });
  
  test('async', async () => {
    const result = await Promise.resolve(42);
    expect(result).toBe(42);
  });
});

// Mocking
const mockFn = mock(() => 'mocked');
mockFn();
expect(mockFn).toHaveBeenCalled();
```

```bash
bun test              # Run tests
bun test --watch      # Watch mode
bun test --coverage   # With coverage
```

## Bundler

```bash
bun build ./src/index.ts --outdir ./dist --minify --sourcemap
```

```typescript
const result = await Bun.build({
  entrypoints: ['./src/index.ts'],
  outdir: './dist',
  minify: true,
  target: 'browser',
});
```

## Node.js Compatibility

```typescript
// Most Node.js APIs work out of the box
import fs from 'fs';
import path from 'path';
import express from 'express';

const app = express();
app.get('/', (req, res) => res.send('Hello!'));
app.listen(3000);
```

## Environment Variables

```typescript
// .env support built-in (no dotenv needed!)
const dbUrl = Bun.env.DATABASE_URL;
const apiKey = process.env.API_KEY;  // Also works
```

## Performance vs Node.js

| Operation | Node.js | Bun | Speedup |
|-----------|---------|-----|---------|
| Start time | ~40ms | ~7ms | 5.7x |
| Package install | ~10s | ~1s | 10x |
| File read | baseline | 10x faster | 10x |
| HTTP server | baseline | 4x faster | 4x |
| TypeScript | compile needed | native | ∞ |

## Key Differences from Node.js

| Feature | Node.js | Bun |
|---------|---------|-----|
| TS Support | Requires build | Native |
| .env | Needs dotenv | Built-in |
| SQLite | External package | Built-in |
| Test runner | External (Jest) | Built-in |
| Bundler | External (Webpack) | Built-in |
| Package manager | npm/yarn/pnpm | Built-in (bun) |

## Preferred Over Node.js When

- Starting new projects
- Need fast startup and execution
- Want built-in TypeScript support
- Need SQLite without external dependencies
- Want simpler toolchain (no build step)
