# Vietnam 1945: Path to Independence

## 1. Giới thiệu dự án

Vietnam 1945: Path to Independence là một web/game học lịch sử Việt Nam, tập trung vào giai đoạn Cách mạng tháng Tám năm 1945 và sự kiện Quốc khánh 2/9.

Dự án hướng đến việc giúp người học tiếp cận lịch sử theo cách trực quan hơn thông qua timeline, bản đồ 2D, NPC lịch sử, nhiệm vụ học tập, điểm tiến trình và màn kết thúc hành trình.

## 2. Mục tiêu MVP

MVP hiện tại tập trung vào trải nghiệm học lịch sử cơ bản:

- Xem timeline các sự kiện lịch sử năm 1945
- Mở chi tiết từng sự kiện
- Khám phá bản đồ 2D demo
- Trò chuyện với NPC lịch sử dạng demo
- Làm nhiệm vụ học tập
- Theo dõi tiến trình học tập
- Mở khóa màn kết thúc dựa trên điểm tiến trình

## 3. Công nghệ sử dụng

### Frontend

- React
- Vite
- React Router
- CSS custom

### Backend

- Java 21
- Spring Boot
- Spring Web
- Validation
- Lombok
- Maven Wrapper

### Dữ liệu hiện tại

- Backend đang sử dụng dữ liệu demo lưu trong RAM
- Chưa kết nối database
- Chat NPC hiện là phản hồi demo từ backend
- Gemini API và SQL Server sẽ được tích hợp ở giai đoạn sau

## 4. Cấu trúc thư mục

```txt
vietnam-1945-mvp/
├── backend/
│   ├── src/
│   ├── pom.xml
│   └── mvnw
├── frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
├── specs/
├── changes/
├── docs/
└── README.md
```
