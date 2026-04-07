---
name: websockets
description: Real-time patterns, reconnection, state sync, scaling WebSocket applications
---

# WebSocket Standards

**Philosophy**: Real-time is complex. Plan for disconnections, duplicates, and ordering issues.

## 1. Connection Lifecycle

### Client-Side Pattern
```typescript
class WebSocketClient {
  private ws: WebSocket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 1000;

  connect(url: string) {
    this.ws = new WebSocket(url);
    
    this.ws.onopen = () => {
      this.reconnectAttempts = 0;
      this.onConnected();
    };
    
    this.ws.onclose = (event) => {
      if (!event.wasClean) {
        this.scheduleReconnect();
      }
    };
    
    this.ws.onerror = (error) => {
      console.error('WebSocket error:', error);
    };
    
    this.ws.onmessage = (event) => {
      this.handleMessage(JSON.parse(event.data));
    };
  }

  private scheduleReconnect() {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      this.onMaxRetriesReached();
      return;
    }
    
    const delay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts);
    this.reconnectAttempts++;
    
    setTimeout(() => this.connect(this.url), delay);
  }
}
```

### Server-Side (Python/FastAPI)
```python
from fastapi import WebSocket, WebSocketDisconnect

class ConnectionManager:
    def __init__(self):
        self.active_connections: dict[str, WebSocket] = {}

    async def connect(self, user_id: str, websocket: WebSocket):
        await websocket.accept()
        self.active_connections[user_id] = websocket

    def disconnect(self, user_id: str):
        self.active_connections.pop(user_id, None)

    async def send_to_user(self, user_id: str, message: dict):
        if ws := self.active_connections.get(user_id):
            await ws.send_json(message)

    async def broadcast(self, message: dict):
        for ws in self.active_connections.values():
            await ws.send_json(message)
```

---

## 2. Message Protocol Design

### Standard Message Format
```typescript
interface WebSocketMessage {
  type: string;           // Event type: "chat.message", "user.typing"
  id: string;             // Unique message ID (for deduplication)
  timestamp: number;      // Server timestamp
  payload: unknown;       // Event-specific data
}

// Acknowledgment for important messages
interface AckMessage {
  type: "ack";
  id: string;             // ID of message being acknowledged
}
```

### Message Types
```typescript
// Client → Server
type ClientMessage = 
  | { type: "subscribe"; channel: string }
  | { type: "unsubscribe"; channel: string }
  | { type: "message"; channel: string; content: string }
  | { type: "ping" }

// Server → Client
type ServerMessage =
  | { type: "subscribed"; channel: string }
  | { type: "message"; channel: string; from: string; content: string }
  | { type: "error"; code: string; message: string }
  | { type: "pong" }
```

---

## 3. State Synchronization

### Optimistic Updates
```typescript
// 1. Apply change locally immediately
function sendMessage(content: string) {
  const tempId = generateTempId();
  
  // Optimistic: add to UI immediately
  messages.value.push({
    id: tempId,
    content,
    status: 'sending',
  });
  
  // Send to server
  ws.send({ type: 'message', tempId, content });
}

// 2. Confirm or rollback on server response
function handleServerMessage(msg: ServerMessage) {
  if (msg.type === 'message.confirmed') {
    // Replace temp ID with real ID
    const message = messages.value.find(m => m.id === msg.tempId);
    if (message) {
      message.id = msg.id;
      message.status = 'sent';
    }
  } else if (msg.type === 'message.failed') {
    // Rollback
    messages.value = messages.value.filter(m => m.id !== msg.tempId);
    showError(msg.error);
  }
}
```

### Handling Reconnection
```typescript
async function onReconnected() {
  // 1. Get last known state
  const lastMessageId = messages.value.at(-1)?.id;
  
  // 2. Request missed messages
  ws.send({ 
    type: 'sync', 
    since: lastMessageId,
  });
  
  // 3. Re-subscribe to channels
  for (const channel of subscribedChannels) {
    ws.send({ type: 'subscribe', channel });
  }
}
```

---

## 4. Heartbeat / Keep-Alive

```typescript
// Client sends ping every 30s
const HEARTBEAT_INTERVAL = 30000;
const HEARTBEAT_TIMEOUT = 5000;

let heartbeatTimer: number;
let timeoutTimer: number;

function startHeartbeat() {
  heartbeatTimer = setInterval(() => {
    ws.send({ type: 'ping' });
    
    timeoutTimer = setTimeout(() => {
      // No pong received, connection is dead
      ws.close();
      scheduleReconnect();
    }, HEARTBEAT_TIMEOUT);
  }, HEARTBEAT_INTERVAL);
}

function onPong() {
  clearTimeout(timeoutTimer);
}
```

---

## 5. Scaling WebSockets

### The Problem
- WebSocket connections are stateful.
- Horizontal scaling means users connect to different servers.
- Server A can't send to users on Server B.

### Solutions

| Pattern | How It Works | Use When |
|---------|--------------|----------|
| **Redis Pub/Sub** | Servers subscribe to Redis channels, broadcast to local connections | < 100k connections |
| **Redis Streams** | Durable message queue with consumer groups | Need message persistence |
| **Dedicated WS Service** | Separate service handles all WS, app servers communicate via internal API | High scale, separation of concerns |

### Redis Pub/Sub Example
```python
# Publisher (any server)
await redis.publish(f"user:{user_id}", json.dumps(message))

# Subscriber (each WS server)
async def redis_listener():
    pubsub = redis.pubsub()
    await pubsub.psubscribe("user:*")
    
    async for message in pubsub.listen():
        if message["type"] == "pmessage":
            user_id = message["channel"].split(":")[1]
            await connection_manager.send_to_user(user_id, message["data"])
```

---

## 6. Security

- **Rule**: Authenticate on connection (token in query param or first message).
- **Rule**: Validate all incoming messages. Never trust client data.
- **Rule**: Rate limit messages per connection.
- **Rule**: Use WSS (TLS) in production.
