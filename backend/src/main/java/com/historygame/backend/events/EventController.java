package com.historygame.backend.events;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/events")
public class EventController {

    private final List<HistoricalEvent> events = List.of(
            new HistoricalEvent(
                    1L,
                    "15/8/1945",
                    "Nhật Bản đầu hàng Đồng Minh",
                    "Bối cảnh tạo thời cơ cho cách mạng Việt Nam.",
                    "Ngày 15/8/1945, Nhật Bản tuyên bố đầu hàng Đồng Minh. Sự kiện này tạo ra thời cơ lịch sử để nhân dân Việt Nam vùng lên giành chính quyền.",
                    "Việt Nam",
                    "unlocked"
            ),
            new HistoricalEvent(
                    2L,
                    "19/8/1945",
                    "Tổng khởi nghĩa tại Hà Nội",
                    "Quần chúng nhân dân giành chính quyền tại Hà Nội.",
                    "Ngày 19/8/1945, nhân dân Hà Nội xuống đường biểu tình, chiếm các cơ quan quan trọng và giành chính quyền.",
                    "Hà Nội",
                    "unlocked"
            ),
            new HistoricalEvent(
                    3L,
                    "23/8/1945",
                    "Khởi nghĩa giành chính quyền tại Huế",
                    "Phong trào cách mạng lan rộng tại miền Trung.",
                    "Ngày 23/8/1945, nhân dân Huế nổi dậy giành chính quyền, đánh dấu sự lan rộng mạnh mẽ của Cách mạng tháng Tám.",
                    "Huế",
                    "locked"
            ),
            new HistoricalEvent(
                    4L,
                    "25/8/1945",
                    "Sài Gòn giành chính quyền",
                    "Nhân dân Nam Bộ vùng lên trong khí thế cách mạng.",
                    "Ngày 25/8/1945, nhân dân Sài Gòn và Nam Bộ giành chính quyền, góp phần hoàn tất thắng lợi trên toàn quốc.",
                    "Sài Gòn",
                    "locked"
            ),
            new HistoricalEvent(
                    5L,
                    "2/9/1945",
                    "Tuyên ngôn Độc lập",
                    "Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Ba Đình.",
                    "Ngày 2/9/1945, tại Quảng trường Ba Đình, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập, khai sinh nước Việt Nam Dân chủ Cộng hòa.",
                    "Quảng trường Ba Đình",
                    "locked"
            )
    );

    @GetMapping
    public List<HistoricalEvent> getAllEvents() {
        return events;
    }

    @GetMapping("/{id}")
    public ResponseEntity<HistoricalEvent> getEventById(@PathVariable Long id) {
        return events.stream()
                .filter(event -> event.id().equals(id))
                .findFirst()
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}