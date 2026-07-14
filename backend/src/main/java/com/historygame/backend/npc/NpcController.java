package com.historygame.backend.npc;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api")
public class NpcController {

    private final List<Npc> npcs = List.of(
            new Npc(
                    1L,
                    2L,
                    "Cán bộ Việt Minh",
                    "Người hướng dẫn phong trào khởi nghĩa",
                    "🎖️",
                    "Tôi sẽ giúp bạn hiểu vì sao quần chúng nhân dân Hà Nội có thể vùng lên giành chính quyền trong tháng 8/1945."
            ),
            new Npc(
                    2L,
                    2L,
                    "Người dân Hà Nội",
                    "Nhân chứng lịch sử",
                    "👨‍🌾",
                    "Tôi đã chứng kiến không khí sục sôi của những ngày Tổng khởi nghĩa tại Hà Nội."
            ),
            new Npc(
                    3L,
                    5L,
                    "Chủ tịch Hồ Chí Minh",
                    "Người đọc Tuyên ngôn Độc lập",
                    "⭐",
                    "Ngày 2/9/1945 là thời khắc khai sinh nước Việt Nam Dân chủ Cộng hòa."
            )
    );

    @GetMapping("/events/{eventId}/npcs")
    public List<Npc> getNpcsByEventId(@PathVariable Long eventId) {
        return npcs.stream()
                .filter(npc -> npc.eventId().equals(eventId))
                .toList();
    }

    @GetMapping("/npcs/{id}")
    public ResponseEntity<Npc> getNpcById(@PathVariable Long id) {
        return npcs.stream()
                .filter(npc -> npc.id().equals(id))
                .findFirst()
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}