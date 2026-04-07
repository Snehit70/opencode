---
name: system-design-analyzer
description: Comprehensive system design analysis and documentation for any application. Use when users request deep architectural analysis, system design reviews, performance analysis (throughput/latency/CAP theorem), or comprehensive technical documentation of existing codebases. Triggers include "system design", "architecture review", "analyze the system", "throughput analysis", "latency breakdown", "CAP theorem", "create documentation", or requests for deep technical understanding of how an application works.
---

# System Design Analyzer

Comprehensive framework for analyzing and documenting system architecture, performance characteristics, and design trade-offs.

## Core Analysis Workflow

### Phase 1: Context Gathering (Parallel)

**Objective**: Build complete understanding of the system before analysis.

**Actions**:
1. **Codebase Exploration** (2-3 explore agents in parallel):
   - Entry points and request flow
   - Core components and their responsibilities
   - Data models and persistence layer
   - External integrations and APIs
   - Configuration and deployment setup

2. **External Dependencies** (1-2 librarian agents if applicable):
   - Framework documentation
   - Third-party service APIs
   - Protocol specifications

3. **Direct Analysis** (parallel with agents):
   - Read package.json/requirements.txt for tech stack
   - Read README.md for project overview
   - Glob for configuration files
   - Check for existing documentation

**Stop Condition**: Sufficient context to answer:
- What does this system do?
- What are the major components?
- What technologies are used?
- What are the external dependencies?

### Phase 2: Component Analysis

**For each major component, document**:

1. **Purpose**: What problem does it solve?
2. **Implementation**: How is it built? (framework, patterns, key files)
3. **Interfaces**: How does it communicate? (APIs, events, data formats)
4. **Dependencies**: What does it depend on?
5. **State Management**: How is state stored and synchronized?
6. **Error Handling**: How are failures managed?

**Analysis Checklist**:
- [ ] HTTP/API layer (routes, middleware, handlers)
- [ ] Business logic layer (services, managers, controllers)
- [ ] Data layer (databases, caches, storage)
- [ ] Authentication/Authorization system
- [ ] Background jobs/workers (if applicable)
- [ ] External integrations (third-party APIs, webhooks)
- [ ] Configuration management
- [ ] Deployment infrastructure

### Phase 3: Data Flow Analysis

**Document the complete request lifecycle**:

1. **Happy Path Flow**: Step-by-step trace of successful request
2. **Error Handling Flows**: How failures are detected and handled
3. **Edge Cases**: Rate limits, retries, fallbacks, circuit breakers

**Flow Diagram Template**:
```
1. Client sends request
   ↓
2. [Component A] processes (what happens)
   ↓
3. [Component B] handles (what happens)
   ↓
4. Response returned
```

Include timing estimates and decision points.

### Phase 4: Performance Analysis

See [references/performance-analysis.md](references/performance-analysis.md) for detailed methodology.

**Key Metrics to Document**:

1. **Throughput**:
   - Requests per second/minute
   - Bottlenecks and constraints
   - Scaling characteristics (linear, sublinear, etc.)
   - Theoretical vs practical limits

2. **Latency**:
   - Component breakdown (network, processing, I/O)
   - P50, P95, P99 percentiles
   - Best/typical/worst case scenarios
   - Retry and failover impact

3. **Resource Usage**:
   - Memory footprint
   - CPU utilization
   - Network bandwidth
   - Storage requirements

4. **Capacity Planning**:
   - Current limits
   - Scaling strategies (horizontal, vertical, hybrid)
   - Cost implications

### Phase 5: Distributed Systems Analysis (if applicable)

See [references/distributed-systems.md](references/distributed-systems.md) for CAP theorem and consistency models.

**For distributed systems, analyze**:

1. **CAP Theorem Trade-offs**:
   - Consistency guarantees
   - Availability characteristics
   - Partition tolerance handling
   - Which two of CAP are prioritized?

2. **Consistency Models**:
   - Strong consistency
   - Eventual consistency
   - Causal consistency
   - Which model is used where?

3. **Failure Modes**:
   - Network partitions
   - Node failures
   - Data corruption
   - How are these handled?

### Phase 6: Security & Reliability Analysis

**Document**:

1. **Authentication/Authorization**:
   - Auth mechanisms (OAuth, JWT, API keys, etc.)
   - Permission models
   - Token management
   - Security vulnerabilities

2. **Data Protection**:
   - Encryption (at rest, in transit)
   - Secrets management
   - PII handling
   - Compliance considerations

3. **Reliability Patterns**:
   - Retry logic
   - Circuit breakers
   - Rate limiting
   - Health checks
   - Monitoring/alerting

### Phase 7: Documentation Generation

**Create comprehensive markdown document** using [references/documentation-template.md](references/documentation-template.md).

**Required Sections**:

1. **Executive Summary**
   - System purpose and capabilities
   - Key features
   - Primary use cases

2. **System Architecture**
   - High-level diagram (ASCII art)
   - Component descriptions
   - Technology stack

3. **Core Components**
   - Detailed breakdown of each component
   - Responsibilities and interfaces
   - Implementation details

4. **Data Flow**
   - Request lifecycle diagrams
   - Error handling flows
   - Edge case handling

5. **Performance Characteristics**
   - Throughput analysis
   - Latency breakdown
   - Resource usage
   - Scaling strategies

6. **Distributed Systems Analysis** (if applicable)
   - CAP theorem trade-offs
   - Consistency models
   - Failure modes

7. **Key Features**
   - Feature descriptions
   - Implementation approaches
   - Benefits and trade-offs

8. **Configuration**
   - Environment variables
   - Configuration files
   - Deployment options

9. **Deployment Considerations**
   - Production setup recommendations
   - Security considerations
   - Scaling strategies
   - Monitoring recommendations

10. **Known Limitations**
    - Current constraints
    - Technical debt
    - Missing features

11. **Future Enhancements**
    - Prioritized roadmap (high/medium/low)
    - Estimated effort
    - Dependencies

12. **Appendices**
    - API reference
    - Troubleshooting guide
    - Development setup
    - Comparison tables

**Documentation Quality Standards**:
- Use tables for comparisons and structured data
- Include code examples where relevant
- Add ASCII diagrams for flows and architecture
- Provide concrete numbers (not just "fast" or "slow")
- Include both theoretical and practical limits
- Document trade-offs explicitly
- Add troubleshooting sections for common issues

## Output Guidelines

### File Naming
- Main document: `SYSTEM_DESIGN.md` or `ARCHITECTURE.md`
- Place in project root or docs/ directory
- Use uppercase for visibility

### Writing Style
- **Concise but comprehensive**: Every section should justify its existence
- **Concrete over abstract**: Use specific numbers, not vague terms
- **Trade-offs explicit**: Document why decisions were made
- **Actionable**: Include recommendations and next steps
- **Scannable**: Use tables, bullet points, clear headers

### Diagrams
Use ASCII art for architecture and flow diagrams:

```
┌─────────────┐
│   Client    │
└──────┬──────┘
       │ HTTP POST
       ▼
┌─────────────┐
│   Proxy     │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│  Upstream   │
└─────────────┘
```

### Tables
Use markdown tables for structured comparisons:

| Metric | Value | Notes |
|--------|-------|-------|
| Throughput | 150 req/min | With 10 accounts |
| Latency P50 | 900ms | Dominated by model inference |

## Common Pitfalls to Avoid

1. **Over-exploration**: Stop gathering context when you have enough to proceed
2. **Vague descriptions**: Always use concrete examples and numbers
3. **Missing trade-offs**: Every design decision has trade-offs - document them
4. **Ignoring edge cases**: Document failure modes and error handling
5. **No actionable recommendations**: Include next steps and improvements
6. **Token waste**: Don't repeat information - reference other sections
7. **Missing performance data**: Always include throughput, latency, resource usage

## When to Use This Skill

**Primary triggers**:
- "Analyze the system design"
- "Create architecture documentation"
- "Review the system architecture"
- "Explain how this application works"
- "What's the throughput/latency/performance?"
- "Analyze CAP theorem trade-offs"
- "Create a deep dive on the system"

**Implicit triggers**:
- User asks for comprehensive understanding of codebase
- Need to document existing system for onboarding
- Performance optimization requires understanding bottlenecks
- Scaling decisions require architecture analysis

## Integration with Other Skills

- **debugging**: Use system design analysis to understand failure points
- **refactoring**: Architecture analysis informs refactoring decisions
- **security**: Security analysis is part of system design review
- **quality**: Performance analysis guides quality improvements

## Success Criteria

A successful system design analysis should enable someone to:
1. Understand what the system does and how it works
2. Identify bottlenecks and scaling limits
3. Make informed decisions about changes and improvements
4. Onboard new developers quickly
5. Troubleshoot issues effectively
6. Plan capacity and scaling strategies
