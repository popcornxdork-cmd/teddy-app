export type DayStatus = 'GOLD' | 'RED' | 'BLUE' | 'FUTURE' | 'CURRENT';
export type TeddyEmotion = 'HAPPY' | 'NEUTRAL' | 'ANGRY' | 'SICK';
export type MissionType = 'daily' | 'permanent' | 'weekday' | 'one-off';

export interface Mission {
    id: string; // UUID
    title: string;
    description?: string;
    type: MissionType;
    isCompleted: boolean;
    isSkipped: boolean;
    skipsUsedThisWeek: number; // 0-3
    createdAt: string; // ISO Date string
    completedAt?: string; // ISO Date string
}

export interface DailyLog {
    date: string; // YYYY-MM-DD
    missionIds: string[]; // IDs of missions assigned that day
    completedMissionIds: string[]; // IDs of missions completed
    skippedMissionIds: string[]; // IDs of missions skipped
    allCompleted: boolean;
    isSickDay: boolean; // Renamed from sickMode to match MVP usage, or stick to sickMode? Using isSickDay for consistency with prev code, but checking doc... Doc says "sickMode: boolean". Let's map it.
    visualStatus: DayStatus;
    completionTime?: string;
}

export interface StreakData {
    currentStreak: number;
    longestStreak: number;
    totalConqueredDays: number;
    lastActiveDate: string; // YYYY-MM-DD
    streakStartDate: string; // YYYY-MM-DD
    isSickModeActive: boolean; // Kept as part of StreakData for store convenience, or should be root state? Doc has it in AppState. We'll keep it here for now or move to AppState. The Doc has it in AppState. Let's keep it here for now to avoid breaking too much existing code yet.
}
