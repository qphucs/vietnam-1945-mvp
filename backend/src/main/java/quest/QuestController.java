package com.historygame.backend.quest;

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
public class QuestController {

    private final List<Quest> quests = List.of(
            new Quest(
                    1L,
                    2L,
                    "Tìm hiểu thời cơ cách mạng",
                    "Đọc bối cảnh sự kiện và xác định vì sao tháng 8/1945 là thời cơ quan trọng.",
                    20,
                    "available"
            ),
            new Quest(
                    2L,
                    2L,
                    "Trò chuyện với nhân chứng",
                    "Nói chuyện với NPC Người dân Hà Nội để hiểu không khí Tổng khởi nghĩa.",
                    30,
                    "available"
            ),
            new Quest(
                    3L,
                    5L,
                    "Ý nghĩa Tuyên ngôn Độc lập",
                    "Tìm hiểu ý nghĩa của sự kiện ngày 2/9/1945 tại Quảng trường Ba Đình.",
                    50,
                    "locked"
            )
    );

    @GetMapping("/quests")
    public List<Quest> getAllQuests() {
        return quests;
    }

    @GetMapping("/events/{eventId}/quests")
    public List<Quest> getQuestsByEventId(@PathVariable Long eventId) {
        return quests.stream()
                .filter(quest -> quest.eventId().equals(eventId))
                .toList();
    }

    @GetMapping("/quests/{id}")
    public ResponseEntity<Quest> getQuestById(@PathVariable Long id) {
        return quests.stream()
                .filter(quest -> quest.id().equals(id))
                .findFirst()
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}