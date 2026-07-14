package com.historygame.backend.progress;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.Set;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
public class ProgressController {

    private final Set<Long> completedQuestIds = new LinkedHashSet<>();
    private final Set<Long> unlockedEventIds = new LinkedHashSet<>();
    private int totalPoints = 0;

    public ProgressController() {
        unlockedEventIds.add(1L);
        unlockedEventIds.add(2L);
    }

    @GetMapping("/api/progress")
    public UserProgress getProgress() {
        return buildProgress();
    }

    @PostMapping("/api/progress/complete-quest")
    public UserProgress completeQuest(@Valid @RequestBody CompleteQuestRequest request) {
        boolean isNewQuest = completedQuestIds.add(request.questId());

        if (isNewQuest) {
            totalPoints += request.rewardPoint();
            unlockedEventIds.add(request.eventId());
        }

        return buildProgress();
    }

    private UserProgress buildProgress() {
        String currentStage;

        if (totalPoints >= 100) {
            currentStage = "Sẵn sàng đến ngày 2/9/1945";
        } else if (totalPoints >= 50) {
            currentStage = "Đang tìm hiểu cao trào Cách mạng tháng Tám";
        } else {
            currentStage = "Bắt đầu hành trình 1945";
        }

        return new UserProgress(
                1L,
                new ArrayList<>(completedQuestIds),
                new ArrayList<>(unlockedEventIds),
                totalPoints,
                currentStage
        );
    }
}