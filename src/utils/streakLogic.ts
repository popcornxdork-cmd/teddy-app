import type { DayStatus, DailyLog } from '../types';

/**
 * The Streak Algorithm (Section 4.2 of gemini-FINAL.md)
 * 
 * Evaluates a specific day's log to determine the visual status and streak impact.
 * 
 * Logic Flow:
 * 1. CHECK: Was Sick Mode active? -> BLUE (Frozen), Streak Unchanged
 * 2. CHECK: Were all missions completed? -> GOLD (Conquered), Streak +1
 * 3. ELSE: -> RED (Broken), Streak = 0
 */
export const calculateDayStatus = (
    log: DailyLog,
    previousStreak: number
): { currentStreak: number; visualStatus: DayStatus } => {

    // 1. CHECK: Was Sick Mode active?
    if (log.isSickDay) {
        return {
            currentStreak: previousStreak, // Unchanged
            visualStatus: 'BLUE'
        };
    }

    // 2. CHECK: Were all missions completed?
    // Note: "skipped" missions count as completed for streak purposes in terms of logic, 
    // but usually "completed" means explicitly done. 
    // Per Section 4.4: "Skipped missions count as 'completed' for streak purposes"
    // So we check if every assigned mission is either in completed list OR skipped list.

    const totalAssigned = log.missionIds.length;
    // If no missions were assigned (e.g. empty day), does it count? 
    // Assuming totalAssigned > 0 for a valid streak day, or if 0 missions, maybe free pass? 
    // Let's assume if missions exist, they must be done.

    if (totalAssigned === 0) {
        // Edge case: No missions. Treat as kept streak? Or neutral?
        // Let's assume neutral/unchanged for now to be safe, or 0 if it requires effort.
        // For MVP, user always has missions.
        return { currentStreak: previousStreak, visualStatus: 'RED' };
    }

    const completedOrSkippedCount = log.missionIds.filter(id =>
        log.completedMissionIds.includes(id) || log.skippedMissionIds.includes(id)
    ).length;

    const allCompleted = completedOrSkippedCount === totalAssigned;

    if (allCompleted) {
        return {
            currentStreak: previousStreak + 1,
            visualStatus: 'GOLD'
        };
    }

    // 3. ELSE (Some missions incomplete AND Sick Mode inactive)
    return {
        currentStreak: 0, // RESET - The "Crack" occurs
        visualStatus: 'RED'
    };
};
