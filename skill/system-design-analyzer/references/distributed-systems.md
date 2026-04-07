# Distributed Systems Analysis

Guide for analyzing distributed systems, consistency models, and CAP theorem trade-offs.

## CAP Theorem

### The Theorem

In a distributed system, you can only guarantee **two out of three**:

- **Consistency (C)**: All nodes see the same data at the same time
- **Availability (A)**: Every request receives a response (success or failure)
- **Partition Tolerance (P)**: System continues operating despite network partitions

**Reality**: Network partitions are inevitable, so you must choose between **CP** or **AP**.

### CP Systems (Consistency + Partition Tolerance)

**Characteristics**:
- Prioritizes data correctness over availability
- Blocks or rejects requests during partitions
- All nodes must agree before responding

**Examples**:
- Traditional RDBMS with distributed transactions
- Zookeeper, etcd, Consul
- Banking systems, financial transactions

**Trade-offs**:
- ✅ Strong consistency guarantees
- ✅ No data conflicts or divergence
- ❌ Lower availability during failures
- ❌ Higher latency (coordination overhead)

**When to choose CP**:
- Data correctness is critical
- Inconsistency causes serious problems
- Can tolerate downtime
- Examples: Financial systems, inventory management, booking systems

### AP Systems (Availability + Partition Tolerance)

**Characteristics**:
- Prioritizes availability over consistency
- Always responds to requests (even with stale data)
- Nodes can diverge during partitions

**Examples**:
- Cassandra, DynamoDB, Riak
- DNS, CDNs
- Social media feeds, analytics

**Trade-offs**:
- ✅ High availability (always responsive)
- ✅ Low latency (no coordination needed)
- ❌ Eventual consistency (temporary divergence)
- ❌ Conflict resolution complexity

**When to choose AP**:
- Availability is critical
- Can tolerate temporary inconsistency
- Read-heavy workloads
- Examples: Social feeds, caching, analytics, recommendations

### CA Systems (Consistency + Availability)

**Reality**: CA systems don't exist in distributed environments because network partitions are inevitable.

**Single-node systems** can be CA:
- Traditional single-server databases
- In-memory data structures
- But they're not distributed systems

---

## Consistency Models

### Strong Consistency

**Definition**: All reads see the most recent write immediately.

**Guarantees**:
- Linearizability: Operations appear to execute atomically
- No stale reads
- Total ordering of operations

**Implementation**:
- Distributed locks
- Two-phase commit (2PC)
- Paxos/Raft consensus

**Cost**:
- High latency (coordination overhead)
- Lower availability (blocks during failures)
- Complex implementation

**Use cases**:
- Financial transactions
- Inventory management
- Booking systems
- Any system where stale data causes problems

### Eventual Consistency

**Definition**: All nodes will eventually converge to the same state, but may temporarily diverge.

**Guarantees**:
- Eventually all replicas will agree
- No guarantee on how long "eventually" takes
- Reads may return stale data

**Implementation**:
- Asynchronous replication
- Gossip protocols
- Conflict-free replicated data types (CRDTs)

**Cost**:
- Conflict resolution complexity
- Application must handle stale data
- Potential for data loss (depending on implementation)

**Use cases**:
- Social media feeds
- Analytics dashboards
- Caching layers
- DNS
- Content delivery

### Causal Consistency

**Definition**: Operations that are causally related are seen in the same order by all nodes.

**Guarantees**:
- If A causes B, all nodes see A before B
- Concurrent operations may be seen in different orders
- Stronger than eventual, weaker than strong

**Implementation**:
- Vector clocks
- Lamport timestamps
- Causal broadcast

**Cost**:
- Moderate complexity
- Moderate latency
- Requires tracking causality

**Use cases**:
- Collaborative editing
- Chat systems
- Comment threads
- Any system where causality matters

### Session Consistency

**Definition**: Within a session, reads reflect previous writes.

**Guarantees**:
- Read-your-writes: You see your own updates
- Monotonic reads: You don't see older data after newer data
- No guarantees across sessions

**Implementation**:
- Session affinity (sticky sessions)
- Client-side caching
- Session tokens with version numbers

**Cost**:
- Requires session tracking
- Limits load balancing flexibility
- Doesn't help with multi-user consistency

**Use cases**:
- User profiles
- Shopping carts
- User preferences
- Any single-user workflows

---

## Analyzing Your System

### Step 1: Identify Distribution

**Questions**:
- Is this a single-node or distributed system?
- How many nodes/instances are there?
- Do nodes communicate with each other?
- Is there shared state across nodes?

**If single-node**: CAP doesn't apply, focus on availability and performance.

**If distributed**: Continue to Step 2.

### Step 2: Identify Partition Behavior

**Test**: What happens when network partitions occur?

**Scenario A: System blocks/rejects requests**
- This is a **CP system**
- Prioritizes consistency over availability
- Example: "Service unavailable" during network issues

**Scenario B: System continues serving requests**
- This is an **AP system**
- Prioritizes availability over consistency
- Example: Serves potentially stale data

### Step 3: Identify Consistency Model

**Test**: What guarantees does the system provide?

**Strong consistency indicators**:
- Distributed locks or transactions
- Synchronous replication
- Consensus protocols (Paxos, Raft)
- Blocks until all nodes agree

**Eventual consistency indicators**:
- Asynchronous replication
- "Eventually consistent" in documentation
- Conflict resolution mechanisms
- Accepts writes immediately

**Causal consistency indicators**:
- Vector clocks or Lamport timestamps
- Tracks causality relationships
- Preserves order for related operations

**Session consistency indicators**:
- Sticky sessions or session affinity
- Read-your-writes guarantees
- Session tokens with versions

### Step 4: Document Trade-offs

**For each design decision, document**:

1. **What was chosen**: CP or AP? Which consistency model?
2. **Why it was chosen**: What requirements drove this decision?
3. **Trade-offs accepted**: What was sacrificed?
4. **Failure modes**: What happens when things go wrong?
5. **Alternatives considered**: What other options were evaluated?

---

## Common Patterns

### Pattern 1: Multi-Instance with Independent State

**Architecture**:
- Multiple proxy instances
- Each has its own account pool (JSON file)
- No inter-instance communication

**CAP Classification**: N/A (not truly distributed - no shared state)

**Actual trade-offs**:
- **Availability**: ✅ High (instances don't depend on each other)
- **Consistency**: ❌ None (each instance has separate state)
- **Partition Tolerance**: N/A (no communication to partition)

**Real-world impact**:
- Two instances might use the same account simultaneously
- Rate limit tracking is per-instance, not global
- Account exhaustion can happen unevenly

### Pattern 2: Shared State via Database/Redis

**Architecture**:
- Multiple instances
- Shared state in Redis/database
- Instances coordinate via locks

**Option A: CP System (Strong Consistency)**
- Use distributed locks
- Block if Redis is unavailable
- Guarantee no account is used twice

**Trade-offs**:
- ✅ Consistent account usage
- ❌ Lower availability (fails if Redis down)
- ❌ Higher latency (lock overhead)

**Option B: AP System (Eventual Consistency)**
- Use optimistic locking or no locks
- Continue with local cache if Redis unavailable
- Accept occasional double-usage

**Trade-offs**:
- ✅ High availability (works without Redis)
- ✅ Low latency (no lock overhead)
- ❌ Occasional inconsistency (double-usage)

### Pattern 3: Leader-Follower

**Architecture**:
- One leader handles writes
- Multiple followers handle reads
- Asynchronous replication

**CAP Classification**: CP (if blocks on leader failure) or AP (if promotes follower)

**Consistency**: Eventual (followers lag behind leader)

**Trade-offs**:
- ✅ Read scalability (many followers)
- ✅ Write consistency (single leader)
- ❌ Write bottleneck (single leader)
- ❌ Replication lag (stale reads)

---

## Failure Mode Analysis

### Network Partitions

**Scenario**: Network split separates nodes into groups.

**CP System Response**:
- Minority partition rejects requests
- Majority partition continues operating
- Ensures consistency but reduces availability

**AP System Response**:
- Both partitions continue operating
- Data diverges during partition
- Requires conflict resolution when healed

**Questions to answer**:
- How does the system detect partitions?
- Which partition continues serving requests?
- How is data reconciled after healing?

### Node Failures

**Scenario**: One or more nodes crash or become unresponsive.

**Questions to answer**:
- How are failures detected?
- How long until failover occurs?
- Is data lost or preserved?
- How does the system recover?

### Data Corruption

**Scenario**: Data becomes corrupted on one or more nodes.

**Questions to answer**:
- How is corruption detected?
- Which copy is considered authoritative?
- How is corrupted data repaired?
- Can corruption spread to other nodes?

---

## Documentation Template

```markdown
## Distributed Systems Analysis

### System Classification
- **Architecture**: [Single-node / Multi-instance / Distributed]
- **CAP Trade-off**: [CP / AP / N/A]
- **Consistency Model**: [Strong / Eventual / Causal / Session]

### Design Decisions

#### Decision 1: [Name]
- **Choice**: [What was chosen]
- **Reasoning**: [Why this choice]
- **Trade-offs**: [What was sacrificed]
- **Alternatives**: [What else was considered]

### Failure Modes

#### Network Partitions
- **Detection**: [How partitions are detected]
- **Response**: [What the system does]
- **Recovery**: [How it heals]

#### Node Failures
- **Detection**: [How failures are detected]
- **Failover**: [How failover works]
- **Data Loss**: [Is data lost?]

### Consistency Guarantees

- **Read-your-writes**: [Yes/No - explanation]
- **Monotonic reads**: [Yes/No - explanation]
- **Monotonic writes**: [Yes/No - explanation]
- **Causal consistency**: [Yes/No - explanation]

### Recommendations

1. **Current state**: [Assessment of current design]
2. **Improvements**: [Suggested enhancements]
3. **Trade-offs**: [What would be gained/lost]
```
