# Entity Model

## 1. User

Đại diện cho người dùng hệ thống.

### Fields

- id
- name
- email
- password
- role
- createdAt
- updatedAt

### Relationships

- User 1 - N Conversation
- User 1 - N UserProgress

---

## 2. HistoricalEvent

Đại diện cho một mốc lịch sử trong timeline.

### Fields

- id
- title
- date
- shortDescription
- fullDescription
- location
- imageUrl
- orderIndex
- isLocked
- createdAt
- updatedAt

### Relationships

- HistoricalEvent 1 - N NPC
- HistoricalEvent 1 - N Quest
- HistoricalEvent 1 - N UserProgress

---

## 3. NPC

Đại diện cho nhân vật lịch sử hoặc nhân vật hướng dẫn trong game.

### Fields

- id
- name
- role
- description
- avatarUrl
- historicalEventId
- systemPrompt
- createdAt
- updatedAt

### Relationships

- NPC N - 1 HistoricalEvent
- NPC 1 - N Conversation

---

## 4. Quest

Đại diện cho nhiệm vụ học tập trong từng sự kiện.

### Fields

- id
- title
- description
- objective
- rewardPoint
- historicalEventId
- createdAt
- updatedAt

### Relationships

- Quest N - 1 HistoricalEvent
- Quest 1 - N UserProgress

---

## 5. Conversation

Đại diện cho một phiên trò chuyện giữa người dùng và NPC.

### Fields

- id
- userId
- npcId
- historicalEventId
- createdAt
- updatedAt

### Relationships

- Conversation N - 1 User
- Conversation N - 1 NPC
- Conversation 1 - N Message

---

## 6. Message

Đại diện cho từng tin nhắn trong cuộc trò chuyện.

### Fields

- id
- conversationId
- sender
- content
- createdAt

### Relationships

- Message N - 1 Conversation

---

## 7. UserProgress

Đại diện cho tiến trình học tập của người dùng.

### Fields

- id
- userId
- historicalEventId
- questId
- status
- score
- completedAt
- createdAt
- updatedAt

### Relationships

- UserProgress N - 1 User
- UserProgress N - 1 HistoricalEvent
- UserProgress N - 1 Quest
