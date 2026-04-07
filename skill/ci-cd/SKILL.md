---
name: ci-cd
description: Build robust CI/CD pipelines with GitHub Actions, Docker containers, and deployment strategies. Automate from commit to production.
---

# DevOps & CI/CD

Complete framework for building automated pipelines that let you ship faster with confidence.

## When to Use

- Setting up CI/CD for new projects
- Improving existing deployment pipelines
- Dockerizing applications
- Implementing deployment strategies
- Configuring GitHub Actions

## Pipeline Stages

```
COMMIT → BUILD → TEST → SECURITY → DEPLOY → MONITOR

1. COMMIT   - Code pushed, trigger pipeline, validate commit message
2. BUILD    - Install deps, compile, build Docker image, cache
3. TEST     - Lint, typecheck, unit tests, integration tests, coverage
4. SECURITY - SAST, dependency scan, secret detection, container scan
5. DEPLOY   - Deploy, migrations, health checks, smoke tests
6. MONITOR  - Metrics, errors, alerting, rollback if needed
```

## GitHub Actions CI/CD

### Complete Pipeline

```yaml
name: CI/CD

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm test -- --coverage
      - run: npm run build

  security:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: snyk/actions/node@master
        env:
          SNYK_TOKEN: ${{ secrets.SNYK_TOKEN }}

  docker:
    needs: [build, security]
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: docker/setup-buildx-action@v3
      - uses: docker/login-action@v3
        with:
          username: ${{ secrets.DOCKER_USERNAME }}
          password: ${{ secrets.DOCKER_PASSWORD }}

      - uses: docker/build-push-action@v5
        with:
          push: true
          tags: myapp/api:${{ github.sha }},myapp/api:latest
          cache-from: type=registry,ref=myapp/api:latest

  deploy:
    needs: [docker]
    runs-on: ubuntu-latest
    environment: production
    steps:
      - run: |
          ssh ${{ secrets.PROD_USER }}@${{ secrets.PROD_HOST }} << 'EOF'
            docker pull myapp/api:${{ github.sha }}
            docker-compose up -d --no-deps api
          EOF
```

## Docker Best Practices

### Multi-Stage Dockerfile

```dockerfile
# Stage 1: Build
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Production
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY --from=builder /app/dist ./dist

# Non-root user
RUN addgroup -S appgroup && adduser -S appuser -G appgroup
RUN chown -R appuser:appgroup /app
USER appuser

EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s \
  CMD node healthcheck.js || exit 1

CMD ["node", "dist/index.js"]
```

## Deployment Strategies

### Blue-Green

```
CONCEPT:
- Two identical environments (Blue/Green)
- One serves traffic, one is idle
- Deploy to idle, switch traffic
- Instant rollback by switching back
```

### Canary

```
CONCEPT:
- Release to small subset (5% traffic)
- Monitor for issues
- Gradually increase (25%, 50%, 100%)
- Rollback if problems detected
```

### Rolling Update (Kubernetes)

```yaml
spec:
  replicas: 10
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxUnavailable: 1
      maxSurge: 1
```

## Health Endpoints

```typescript
// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: Date.now() });
});

// Readiness check
app.get('/ready', async (req, res) => {
  try {
    await db.query('SELECT 1');
    await redis.ping();
    res.json({ status: 'ready' });
  } catch (error) {
    res.status(503).json({ status: 'not ready' });
  }
});
```

## Key Metrics (Golden Signals)

```
LATENCY     - How long requests take
TRAFFIC     - Requests per second
ERRORS      - Error rate percentage
SATURATION  - Resource utilization (CPU, memory)
```

## Checklist

- [ ] Pipeline runs on every PR
- [ ] Tests pass before merge
- [ ] Security scans included
- [ ] Docker uses multi-stage builds
- [ ] Non-root user in containers
- [ ] Health checks defined
- [ ] Secrets via env vars (not in code)
- [ ] Rollback mechanism in place
