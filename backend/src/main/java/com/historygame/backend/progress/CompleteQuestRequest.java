package com.historygame.backend.progress;

import jakarta.validation.constraints.NotNull;

public record CompleteQuestRequest(
        @NotNull Long questId,
        @NotNull Long eventId,
        @NotNull Integer rewardPoint
) {
}