---
name: convex
description: Convex backend development with schema design, queries, mutations, actions, and authentication. Use when building with Convex as your preferred backend.
---

# Convex Backend Development

Complete guide for building with Convex - your preferred reactive backend.

## When to Use

- Starting a new project with Convex
- Adding Convex to existing React/Next.js apps
- Creating schemas, queries, mutations, actions
- Setting up authentication
- Implementing real-time features

## Quick Start

### Install and Initialize

```bash
npm install convex
npx convex dev  # Creates convex/ directory and starts dev server
```

## Schema Design

Create `convex/schema.ts`:

```typescript
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    tokenIdentifier: v.string(),
    name: v.string(),
    email: v.string(),
  }).index("by_token", ["tokenIdentifier"]),

  tasks: defineTable({
    userId: v.id("users"),
    title: v.string(),
    completed: v.boolean(),
    createdAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_user_and_completed", ["userId", "completed"]),
});
```

### Schema Patterns

**One-to-Many:**
```typescript
users: defineTable({
  name: v.string(),
}),

posts: defineTable({
  userId: v.id("users"),
  title: v.string(),
}).index("by_user", ["userId"]),
```

**Many-to-Many:**
```typescript
projectMembers: defineTable({
  userId: v.id("users"),
  projectId: v.id("projects"),
  role: v.union(v.literal("owner"), v.literal("member")),
})
  .index("by_user", ["userId"])
  .index("by_project", ["projectId"])
  .index("by_project_and_user", ["projectId", "userId"]),
```

### Validator Reference

```typescript
v.string()
v.number()
v.boolean()
v.null()
v.id("tableName")
v.optional(v.string())
v.union(v.literal("a"), v.literal("b"))
v.object({ key: v.string() })
v.array(v.string())
v.record(v.string(), v.boolean())
```

## Function Types

### Queries (Read-Only)

```typescript
import { query } from "./_generated/server";
import { v } from "convex/values";

export const getTask = query({
  args: { taskId: v.id("tasks") },
  returns: v.union(v.object({
    _id: v.id("tasks"),
    text: v.string(),
    completed: v.boolean(),
  }), v.null()),
  handler: async (ctx, args) => {
    return await ctx.db.get(args.taskId);
  },
});
```

### Mutations (Transactional Writes)

```typescript
import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const createTask = mutation({
  args: {
    text: v.string(),
    priority: v.optional(v.union(
      v.literal("low"),
      v.literal("medium"),
      v.literal("high")
    )),
  },
  returns: v.id("tasks"),
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");

    return await ctx.db.insert("tasks", {
      text: args.text,
      priority: args.priority ?? "medium",
      completed: false,
      createdAt: Date.now(),
    });
  },
});
```

### Actions (External APIs)

```typescript
"use node"; // Required for Node.js APIs

import { action } from "./_generated/server";
import { v } from "convex/values";
import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export const generateSuggestion = action({
  args: { prompt: v.string() },
  returns: v.string(),
  handler: async (ctx, args) => {
    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [{ role: "user", content: args.prompt }],
    });
    return completion.choices[0].message.content;
  },
});
```

## Authentication

### Auth Helper

```typescript
// convex/lib/auth.ts
import { QueryCtx, MutationCtx } from "../_generated/server";

export async function getCurrentUser(ctx: QueryCtx | MutationCtx) {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) throw new Error("Not authenticated");

  const user = await ctx.db
    .query("users")
    .withIndex("by_token", q =>
      q.eq("tokenIdentifier", identity.tokenIdentifier)
    )
    .unique();

  if (!user) throw new Error("User not found");
  return user;
}
```

### Store User on Sign-In

```typescript
// convex/users.ts
import { mutation } from "./_generated/server";

export const store = mutation({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authenticated");

    const existing = await ctx.db
      .query("users")
      .withIndex("by_token", q =>
        q.eq("tokenIdentifier", identity.tokenIdentifier)
      )
      .unique();

    if (existing) return existing._id;

    return await ctx.db.insert("users", {
      tokenIdentifier: identity.tokenIdentifier,
      name: identity.name ?? "Anonymous",
      email: identity.email ?? "",
    });
  },
});
```

### Protected Functions

```typescript
export const listMyTasks = query({
  args: {},
  handler: async (ctx) => {
    const user = await getCurrentUser(ctx);
    return await ctx.db
      .query("tasks")
      .withIndex("by_user", q => q.eq("userId", user._id))
      .collect();
  },
});
```

## React Integration

```typescript
import { useQuery, useMutation } from "convex/react";
import { api } from "../convex/_generated/api";

function TasksPage() {
  const tasks = useQuery(api.tasks.list);
  const create = useMutation(api.tasks.create);

  return (
    <div>
      <button onClick={() => create({ title: "New task" })}>
        Add Task
      </button>
      {tasks?.map(task => (
        <div key={task._id}>{task.title}</div>
      ))}
    </div>
  );
}
```

## Checklist

- [ ] Schema with proper indexes
- [ ] `args` defined with validators
- [ ] `returns` defined with validator
- [ ] Authentication check in protected functions
- [ ] Authorization check for resource access
- [ ] Use `.withIndex()` not `.filter()` on queries
- [ ] `"use node"` for actions needing Node.js APIs

## Key Rules

1. **Always index foreign keys** - `userId`, `teamId`, etc.
2. **Always define `args` and `returns`** - Type safety
3. **Always check auth** - `ctx.auth.getUserIdentity()`
4. **Never use `.filter()` on queries** - Use indexes
5. **Use `npx convex dev`** - NOT `deploy` for development
