package com.waterball.academy.dto;

public class SubmitResponse {
    private Boolean success;
    private Integer expGained;
    private Integer totalExp;
    private Integer newLevel;
    private Boolean leveledUp;

    public SubmitResponse() {
    }

    public SubmitResponse(Boolean success, Integer expGained, Integer totalExp, Integer newLevel, Boolean leveledUp) {
        this.success = success;
        this.expGained = expGained;
        this.totalExp = totalExp;
        this.newLevel = newLevel;
        this.leveledUp = leveledUp;
    }

    public Boolean getSuccess() {
        return success;
    }

    public void setSuccess(Boolean success) {
        this.success = success;
    }

    public Integer getExpGained() {
        return expGained;
    }

    public void setExpGained(Integer expGained) {
        this.expGained = expGained;
    }

    public Integer getTotalExp() {
        return totalExp;
    }

    public void setTotalExp(Integer totalExp) {
        this.totalExp = totalExp;
    }

    public Integer getNewLevel() {
        return newLevel;
    }

    public void setNewLevel(Integer newLevel) {
        this.newLevel = newLevel;
    }

    public Boolean getLeveledUp() {
        return leveledUp;
    }

    public void setLeveledUp(Boolean leveledUp) {
        this.leveledUp = leveledUp;
    }
}
