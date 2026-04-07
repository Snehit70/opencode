---
name: database-design
description: Database schema design, indexing strategies, migrations, and performance optimization. Use when designing schemas or optimizing queries.
---

# Database Design

Comprehensive patterns for designing robust, scalable database schemas.

## When to Use

- Designing new database schemas
- Creating migrations
- Optimizing query performance
- Planning indexes
- Reviewing schema designs

## Design Principles

### Model the Domain, Not the UI

```sql
-- ❌ Bad: Mirrors UI structure
CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  customer_name TEXT,
  customer_email TEXT,
  items JSONB, -- Nested from UI
  total TEXT
);

-- ✅ Good: Proper relational model
CREATE TABLE customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL
);

CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID REFERENCES customers(id),
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  quantity INT NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL
);
```

### Use UUIDs for Primary Keys

```sql
-- ✅ Preferred: UUIDv7 (time-sortable)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v7(),
  email TEXT UNIQUE NOT NULL
);
```

**Why UUIDs over integers:**
- No collision in distributed systems
- No enumeration attacks
- Can generate client-side
- Easier merging/sharding

### Proper Timestamps

```sql
CREATE TABLE posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  deleted_at TIMESTAMPTZ -- Soft delete
);

-- Auto-update trigger
CREATE OR REPLACE FUNCTION update_modified_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_posts_modtime
  BEFORE UPDATE ON posts
  FOR EACH ROW EXECUTE FUNCTION update_modified_column();
```

## Indexing Strategy

### Index Foreign Keys

```sql
-- Always index foreign keys
CREATE INDEX idx_orders_customer_id ON orders(customer_id);
CREATE INDEX idx_order_items_order_id ON order_items(order_id);
CREATE INDEX idx_order_items_product_id ON order_items(product_id);
```

### Compound Indexes for Query Patterns

```sql
-- Query: SELECT * FROM orders WHERE customer_id = ? AND status = 'pending'
CREATE INDEX idx_orders_customer_status ON orders(customer_id, status);

-- Query: SELECT * FROM posts WHERE user_id = ? ORDER BY created_at DESC
CREATE INDEX idx_posts_user_created ON posts(user_id, created_at DESC);
```

### Partial Indexes

```sql
-- Only index active users
CREATE INDEX idx_users_active ON users(email) WHERE deleted_at IS NULL;

-- Only index pending orders
CREATE INDEX idx_orders_pending ON orders(customer_id) WHERE status = 'pending';
```

### Covering Indexes

```sql
-- Include columns to avoid table lookup
CREATE INDEX idx_orders_covering ON orders(customer_id, status)
  INCLUDE (created_at, total);
```

## Common Patterns

### One-to-Many

```sql
CREATE TABLE authors (
  id UUID PRIMARY KEY,
  name TEXT NOT NULL
);

CREATE TABLE books (
  id UUID PRIMARY KEY,
  author_id UUID REFERENCES authors(id),
  title TEXT NOT NULL
);

CREATE INDEX idx_books_author ON books(author_id);
```

### Many-to-Many

```sql
CREATE TABLE students (
  id UUID PRIMARY KEY,
  name TEXT NOT NULL
);

CREATE TABLE courses (
  id UUID PRIMARY KEY,
  name TEXT NOT NULL
);

CREATE TABLE enrollments (
  student_id UUID REFERENCES students(id),
  course_id UUID REFERENCES courses(id),
  enrolled_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (student_id, course_id)
);

CREATE INDEX idx_enrollments_course ON enrollments(course_id);
```

### Hierarchical Data

```sql
-- Adjacency list (simple, common)
CREATE TABLE categories (
  id UUID PRIMARY KEY,
  parent_id UUID REFERENCES categories(id),
  name TEXT NOT NULL
);

CREATE INDEX idx_categories_parent ON categories(parent_id);

-- Or materialized path for deep trees
CREATE TABLE categories (
  id UUID PRIMARY KEY,
  path TEXT, -- e.g., '1/4/7' for depth
  name TEXT NOT NULL
);

CREATE INDEX idx_categories_path ON categories(path);
```

## Query Optimization

### Avoid N+1 Queries

```sql
-- ❌ Bad: N+1 queries
SELECT * FROM orders WHERE customer_id = 123;
-- Then for each order:
SELECT * FROM order_items WHERE order_id = ?;

-- ✅ Good: Single query with JOIN
SELECT o.*, oi.*
FROM orders o
LEFT JOIN order_items oi ON o.id = oi.order_id
WHERE o.customer_id = 123;
```

### Use EXPLAIN ANALYZE

```sql
EXPLAIN ANALYZE
SELECT * FROM orders WHERE customer_id = 123 AND status = 'pending';

-- Look for:
-- - Seq Scan (bad) vs Index Scan (good)
-- - High cost values
-- - Missing indexes
```

### Pagination Best Practices

```sql
-- ❌ Bad: OFFSET is slow for large offsets
SELECT * FROM posts ORDER BY created_at DESC LIMIT 20 OFFSET 10000;

-- ✅ Good: Keyset pagination (cursor-based)
SELECT * FROM posts
WHERE created_at < '2024-01-15 10:30:00'
ORDER BY created_at DESC
LIMIT 20;
```

## Migrations

### Safe Schema Changes

```sql
-- ✅ Adding a column (safe)
ALTER TABLE users ADD COLUMN bio TEXT;

-- ✅ Adding a nullable column (safe)
ALTER TABLE users ADD COLUMN phone TEXT;

-- ⚠️ Adding NOT NULL column (requires default)
ALTER TABLE users ADD COLUMN role TEXT NOT NULL DEFAULT 'user';

-- ⚠️ Adding unique constraint (may fail on existing data)
CREATE UNIQUE INDEX CONCURRENTLY idx_users_email_unique ON users(email);
```

### Zero-Downtime Pattern

```sql
-- Step 1: Add new column as nullable
ALTER TABLE users ADD COLUMN new_email TEXT;

-- Step 2: Backfill data
UPDATE users SET new_email = email WHERE new_email IS NULL;

-- Step 3: Add NOT NULL (after backfill complete)
ALTER TABLE users ALTER COLUMN new_email SET NOT NULL;

-- Step 4: Update application to use new column

-- Step 5: Remove old column (after deployment)
ALTER TABLE users DROP COLUMN email;
ALTER TABLE users RENAME COLUMN new_email TO email;
```

## Soft Deletes

```sql
CREATE TABLE posts (
  id UUID PRIMARY KEY,
  title TEXT NOT NULL,
  deleted_at TIMESTAMPTZ
);

-- Query active posts
SELECT * FROM posts WHERE deleted_at IS NULL;

-- Soft delete
UPDATE posts SET deleted_at = NOW() WHERE id = ?;

-- Restore
UPDATE posts SET deleted_at = NULL WHERE id = ?;
```

## Checklist

- [ ] UUID primary keys
- [ ] All foreign keys indexed
- [ ] Compound indexes for query patterns
- [ ] TIMESTAMPTZ for timestamps
- [ ] Soft delete column
- [ ] Proper constraints (NOT NULL, UNIQUE)
- [ ] Tested with realistic data volumes
- [ ] EXPLAIN ANALYZE on slow queries

## Performance Rules

| Rule | Impact |
|------|--------|
| Index foreign keys | Critical |
| Use compound indexes | High |
| Avoid SELECT * | Medium |
| Keyset pagination | High |
| Partition large tables | High |
| Use connection pooling | Critical |
