# Use Case

## Use Case 1: Người dùng bắt đầu hành trình lịch sử

### Actor

Học sinh / sinh viên / người học lịch sử.

### Goal

Người dùng bắt đầu trải nghiệm học lịch sử Việt Nam 1945 thông qua timeline, bản đồ 2D và NPC AI.

### Main Flow

1. Người dùng truy cập vào hệ thống.
2. Người dùng đăng nhập hoặc dùng tài khoản demo.
3. Hệ thống hiển thị trang chủ "Vietnam 1945: Path to Independence".
4. Người dùng bấm "Bắt đầu hành trình".
5. Hệ thống chuyển đến timeline lịch sử từ 15/8 đến 2/9.
6. Người dùng chọn một mốc sự kiện.
7. Hệ thống hiển thị chi tiết sự kiện.
8. Người dùng vào bản đồ 2D tương ứng.
9. Người dùng gặp NPC lịch sử.
10. Người dùng nhận nhiệm vụ.
11. Người dùng trò chuyện với NPC hoặc đọc tư liệu.
12. Người dùng hoàn thành nhiệm vụ.
13. Hệ thống cập nhật tiến trình.
14. Người dùng mở khóa sự kiện tiếp theo.

### Alternative Flow

- Người dùng có thể bỏ qua chat NPC và đọc tóm tắt sự kiện.
- Người dùng có thể quay lại timeline để chọn mốc lịch sử khác.
- Người dùng có thể xem lại nhật ký kháng chiến / tiến trình học tập.

### Exception Flow

- Nếu dữ liệu sự kiện chưa tải được, hệ thống hiển thị thông báo lỗi.
- Nếu AI không phản hồi, hệ thống hiển thị câu trả lời mặc định dựa trên dữ liệu lịch sử có sẵn.
- Nếu người dùng chưa hoàn thành nhiệm vụ, sự kiện tiếp theo vẫn bị khóa.

---

## Use Case 2: Người dùng trò chuyện với NPC AI

### Actor

Người dùng.

### Goal

Người dùng đặt câu hỏi cho NPC lịch sử để hiểu thêm về sự kiện.

### Main Flow

1. Người dùng chọn NPC trong bản đồ 2D.
2. Hệ thống mở khung chat.
3. Người dùng nhập câu hỏi.
4. Hệ thống gửi câu hỏi kèm ngữ cảnh sự kiện đến AI service.
5. AI trả lời theo vai NPC lịch sử.
6. Hệ thống hiển thị câu trả lời.
7. Hệ thống lưu tin nhắn vào conversation.

### Alternative Flow

- Người dùng chọn câu hỏi gợi ý có sẵn thay vì tự nhập.
- Người dùng kết thúc đoạn hội thoại và quay lại bản đồ.

### Exception Flow

- Nếu AI trả lời lỗi, hệ thống hiển thị phản hồi mặc định.
- Nếu câu hỏi nằm ngoài phạm vi lịch sử 1945, hệ thống nhắc người dùng hỏi đúng chủ đề.
