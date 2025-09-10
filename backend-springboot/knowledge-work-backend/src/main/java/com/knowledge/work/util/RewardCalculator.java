package com.knowledge.work.util;

import com.knowledge.work.entity.Task;
import com.knowledge.work.entity.TaskDifficulty;
import java.math.BigDecimal;
import java.math.RoundingMode;

public class RewardCalculator {
    
    public static BigDecimal calculateReward(Task task, double accuracy, int actualDuration) {
        BigDecimal baseReward = task.getBaseReward();
        
        // 质量系数 (0.5-2.0)
        BigDecimal qualityMultiplier = getQualityMultiplier(accuracy);
        
        // 难度系数 (1.0-4.0)
        BigDecimal difficultyMultiplier = getDifficultyMultiplier(task.getDifficulty());
        
        // 时间系数 (0.8-1.5)
        BigDecimal timeMultiplier = getTimeMultiplier(task.getExpectedDuration(), actualDuration);
        
        // 计算最终奖励
        BigDecimal finalReward = baseReward
                .multiply(qualityMultiplier)
                .multiply(difficultyMultiplier)
                .multiply(timeMultiplier);
        
        return finalReward.setScale(2, RoundingMode.HALF_UP);
    }
    
    private static BigDecimal getQualityMultiplier(double accuracy) {
        // 准确率在 0.5-1.0 之间，映射到 0.5-2.0 的系数
        return BigDecimal.valueOf(0.5 + (1.5 * accuracy));
    }
    
    private static BigDecimal getDifficultyMultiplier(TaskDifficulty difficulty) {
        switch (difficulty) {
            case EASY: return BigDecimal.valueOf(1.0);
            case MEDIUM: return BigDecimal.valueOf(2.0);
            case HARD: return BigDecimal.valueOf(3.0);
            case EXPERT: return BigDecimal.valueOf(4.0);
            default: return BigDecimal.valueOf(1.0);
        }
    }
    
    private static BigDecimal getTimeMultiplier(int expectedDuration, int actualDuration) {
        if (actualDuration <= 0) {
            return BigDecimal.valueOf(1.0);
        }
        
        double ratio = (double) expectedDuration / actualDuration;
        
        // 如果完成时间是预期时间的一半，系数为1.5
        // 如果完成时间是预期时间的两倍，系数为0.8
        if (ratio >= 2.0) {
            return BigDecimal.valueOf(1.5);
        } else if (ratio >= 1.0) {
            return BigDecimal.valueOf(1.0 + (ratio - 1.0) * 0.5);
        } else if (ratio >= 0.5) {
            return BigDecimal.valueOf(0.8 + (ratio - 0.5) * 0.4);
        } else {
            return BigDecimal.valueOf(0.8);
        }
    }
}
