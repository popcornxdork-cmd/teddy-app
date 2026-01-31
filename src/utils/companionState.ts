import type { TeddyEmotion, DayStatus } from '../types';

/**
 * The Companion State Machine (Section 4.3 of gemini-FINAL.md)
 * 
 * Derives Teddy's emotional state based on priority rules.
 */

interface CompanionStateInput {
    isSickModeActive: boolean;
    currentStreak: number;
    mostRecentLogStatus: DayStatus | null; // From yesterday or today if already processed
    completionRate: number; // 0 to 1
    currentHour: number; // 0-23
}

export const getTeddyEmotion = ({
    isSickModeActive,
    currentStreak,
    mostRecentLogStatus,
    completionRate,
    currentHour
}: CompanionStateInput): TeddyEmotion => {

    // 1. IF sickModeActive === true
    if (isSickModeActive) {
        return 'SICK';
    }

    // 2. IF currentStreak === 0 AND mostRecentLog.visualStatus === 'RED'
    // (This implies the streak was JUST broken yesterday)
    if (currentStreak === 0 && mostRecentLogStatus === 'RED') {
        return 'ANGRY';
    }

    // 3. IF currentTime > 20:00 (8 PM) AND todayCompletionRate < 50%
    if (currentHour >= 20 && completionRate < 0.5) {
        return 'ANGRY'; // Urgent/Worried
    }

    // 4. IF todayCompletionRate === 100%
    if (completionRate === 1) {
        return 'HAPPY';
    }

    // 5. DEFAULT
    return 'NEUTRAL';
};
