package com.historygame.backend.npc;

public record Npc(
        Long id,
        Long eventId,
        String name,
        String role,
        String avatar,
        String introduction
) {
}