package com.waterball.academy.dto;

public class ProgressUpdateRequest {
    private Integer lastWatchSeconds;
    private Integer lastProgressPercent;

    public ProgressUpdateRequest() {
    }

    public ProgressUpdateRequest(Integer lastWatchSeconds, Integer lastProgressPercent) {
        this.lastWatchSeconds = lastWatchSeconds;
        this.lastProgressPercent = lastProgressPercent;
    }

    public Integer getLastWatchSeconds() {
        return lastWatchSeconds;
    }

    public void setLastWatchSeconds(Integer lastWatchSeconds) {
        this.lastWatchSeconds = lastWatchSeconds;
    }

    public Integer getLastProgressPercent() {
        return lastProgressPercent;
    }

    public void setLastProgressPercent(Integer lastProgressPercent) {
        this.lastProgressPercent = lastProgressPercent;
    }
}
