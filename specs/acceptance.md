# Acceptance Criteria

## Feature 1: Timeline lịch sử

### AC1

Given người dùng đã vào trang timeline  
When hệ thống tải dữ liệu sự kiện  
Then các mốc lịch sử từ 15/8 đến 2/9 được hiển thị đúng thứ tự thời gian.

### AC2

Given người dùng đang ở trang timeline  
When người dùng chọn một mốc lịch sử  
Then hệ thống chuyển sang màn hình chi tiết sự kiện tương ứng.

---

## Feature 2: Chi tiết sự kiện lịch sử

### AC1

Given người dùng chọn một sự kiện  
When màn hình chi tiết sự kiện được mở  
Then hệ thống hiển thị tên sự kiện, ngày tháng, mô tả, địa điểm, NPC liên quan và nhiệm vụ cần hoàn thành.

### AC2

Given người dùng đang xem chi tiết sự kiện  
When người dùng bấm "Bắt đầu khám phá"  
Then hệ thống chuyển sang bản đồ 2D của sự kiện đó.

---

## Feature 3: Bản đồ 2D top-down

### AC1

Given người dùng đã chọn một sự kiện  
When bản đồ 2D được mở  
Then hệ thống hiển thị khu vực lịch sử, nhân vật người chơi, NPC và điểm nhiệm vụ.

### AC2

Given người dùng đang ở bản đồ  
When người dùng bấm vào NPC  
Then hệ thống mở khung trò chuyện với NPC tương ứng.

---

## Feature 4: NPC AI Chat

### AC1

Given người dùng đang trò chuyện với NPC  
When người dùng gửi một câu hỏi liên quan đến sự kiện lịch sử  
Then hệ thống trả lời theo đúng ngữ cảnh sự kiện và vai trò NPC.

### AC2

Given người dùng hỏi nội dung ngoài phạm vi lịch sử 1945  
When hệ thống xử lý câu hỏi  
Then hệ thống nhắc người dùng quay lại chủ đề lịch sử đang học.

### AC3

Given AI service bị lỗi  
When người dùng gửi câu hỏi  
Then hệ thống hiển thị câu trả lời mặc định từ dữ liệu lịch sử đã chuẩn hóa.

---

## Feature 5: Quest / Nhiệm vụ

### AC1

Given người dùng đang ở một sự kiện  
When người dùng mở bảng nhiệm vụ  
Then hệ thống hiển thị danh sách nhiệm vụ của sự kiện đó.

### AC2

Given người dùng hoàn thành điều kiện nhiệm vụ  
When người dùng bấm hoàn thành  
Then hệ thống cập nhật trạng thái nhiệm vụ là completed và cộng điểm cho người dùng.

---

## Feature 6: User Progress

### AC1

Given người dùng đã hoàn thành một nhiệm vụ  
When hệ thống lưu tiến trình  
Then sự kiện đó được đánh dấu hoàn thành trong hồ sơ tiến trình.

### AC2

Given người dùng hoàn thành sự kiện hiện tại  
When hệ thống cập nhật tiến trình  
Then sự kiện tiếp theo được mở khóa.
