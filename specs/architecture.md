# Architecture

## 1. Tech Stack

### Frontend

- React
- Vite
- React Router
- CSS Modules hoặc Tailwind CSS
- Axios

### Backend

- Java Spring Boot
- Spring Web
- Spring Data JPA
- Spring Security
- Validation
- Lombok

### Database

- SQL Server

### AI Service

- Gemini API

### Optional Later

- Vector Database: ChromaDB / Qdrant / Pinecone
- Voice AI
- Admin Dashboard

---

## 2. System Flow

Browser  
→ React Frontend  
→ Spring Boot Backend  
→ SQL Server Database

Với tính năng chat AI:

Browser  
→ React Chat UI  
→ Spring Boot Chat API  
→ Gemini API  
→ Spring Boot xử lý phản hồi  
→ SQL Server lưu Conversation / Message  
→ React hiển thị câu trả lời

---

## 3. Frontend Routes

- `/login`
- `/`
- `/timeline`
- `/events/:id`
- `/map/:eventId`
- `/quests`
- `/chat/:npcId`
- `/progress`
- `/ending`
- `/settings`

---

## 4. Backend API Draft

### Historical Event API

- `GET /api/events`
- `GET /api/events/{id}`

### NPC API

- `GET /api/npcs`
- `GET /api/npcs/event/{eventId}`
- `GET /api/npcs/{id}`

### Quest API

- `GET /api/quests`
- `GET /api/quests/event/{eventId}`
- `POST /api/quests/{id}/complete`

### Progress API

- `GET /api/progress/me`
- `POST /api/progress/complete`

### Chat API

- `POST /api/chat`

---

## 5. MVP Rule

Trong phiên bản MVP đầu tiên:

- Ưu tiên frontend mock chạy được trước.
- Không tích hợp Gemini ngay từ đầu.
- Không làm map phức tạp.
- Không làm animation nặng.
- Không thêm tính năng ngoài specs.
