package com.historygame.backend.chat;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
public class ChatController {

    @PostMapping("/api/chat")
    public ChatResponse chatWithNpc(@Valid @RequestBody ChatRequest request) {
        String reply = createDemoReply(request.npcId(), request.message());

        return new ChatResponse(request.npcId(), reply);
    }

    private String createDemoReply(Long npcId, String message) {
        if (npcId == 1L) {
            return "Là một cán bộ Việt Minh, tôi muốn nhấn mạnh rằng thắng lợi tháng 8/1945 đến từ sự chuẩn bị lâu dài, tinh thần đoàn kết và thời cơ lịch sử. Câu hỏi của bạn là: \"" + message + "\".";
        }

        if (npcId == 2L) {
            return "Tôi là một người dân Hà Nội trong ngày Tổng khởi nghĩa. Không khí khi ấy rất sôi nổi, mọi người cùng xuống đường với niềm tin giành độc lập. Câu hỏi của bạn là: \"" + message + "\".";
        }

        if (npcId == 3L) {
            return "Ngày 2/9/1945 là thời khắc thiêng liêng của dân tộc Việt Nam. Tuyên ngôn Độc lập khẳng định quyền tự do, độc lập của đất nước. Câu hỏi của bạn là: \"" + message + "\".";
        }

        return "Đây là phản hồi demo từ backend. Ở giai đoạn sau, phần này sẽ được kết nối với Gemini API.";
    }
}