package com.historygame.backend.chat;

public record ChatResponse(
        Long npcId,
        String reply
) {
}