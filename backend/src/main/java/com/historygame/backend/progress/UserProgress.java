package com.historygame.backend.progress;

import java.util.List;

public record UserProgress(
        Long userId,
        List<Long> completedQuestIds,
        List<Long> unlockedEventIds,
        Integer totalPoints,
        String currentStage
) {
}