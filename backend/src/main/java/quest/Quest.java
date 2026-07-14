package com.historygame.backend.quest;

public record Quest(
        Long id,
        Long eventId,
        String title,
        String description,
        Integer rewardPoint,
        String status
) {
}