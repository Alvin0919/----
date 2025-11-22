package com.waterball.academy.service;

import org.springframework.stereotype.Service;

@Service
public class LevelService {
    
    private static final int EXP_PER_LEVEL = 200;
    
    /**
     * Calculate level from total experience
     * Formula: level = floor(exp / 200) + 1
     */
    public int calculateLevel(int totalExp) {
        return (totalExp / EXP_PER_LEVEL) + 1;
    }
    
    /**
     * Check if user leveled up
     */
    public boolean hasLeveledUp(int oldExp, int newExp) {
        int oldLevel = calculateLevel(oldExp);
        int newLevel = calculateLevel(newExp);
        return newLevel > oldLevel;
    }
    
    /**
     * Get experience needed for next level
     */
    public int getExpForNextLevel(int currentExp) {
        int currentLevel = calculateLevel(currentExp);
        int nextLevelExp = currentLevel * EXP_PER_LEVEL;
        return nextLevelExp - currentExp;
    }
}
