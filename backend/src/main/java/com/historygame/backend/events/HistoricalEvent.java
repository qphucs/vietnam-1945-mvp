package com.historygame.backend.events;

public record HistoricalEvent(
        Long id,
        String date,
        String title,
        String shortDescription,
        String fullDescription,
        String location,
        String status
) {
}