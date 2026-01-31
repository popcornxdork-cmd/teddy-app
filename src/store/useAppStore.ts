import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { format } from 'date-fns';
import { v4 as uuidv4 } from 'uuid';
import type {
    Mission,
    DailyLog,
    StreakData,
    TeddyEmotion,
    MissionType
} from '../types';
import { calculateDayStatus } from '../utils/streakLogic';
import { getTeddyEmotion } from '../utils/companionState';

interface Settings {
    notificationsEnabled: boolean;
    soundEnabled: boolean;
    reminderTimes: string[];
}

interface AppState {
    // Data
    missions: Mission[];
    dailyLogs: DailyLog[];
    streakData: StreakData;
    teddyState: TeddyEmotion;
    lastLoginDate: string;
    settings: Settings;

    // Actions
    addMission: (title: string, type: MissionType) => void;
    updateMission: (id: string, updates: Partial<Mission>) => void;
    deleteMission: (id: string) => void;
    toggleMission: (id: string) => void;
    skipMission: (id: string) => void;
    toggleSickMode: () => void;

    // System
    processMidnightReset: () => void;
}

export const useAppStore = create<AppState>()(
    persist(
        (set, get) => ({
            // Initial State
            missions: [
                {
                    id: '1',
                    title: 'Morning Meditation',
                    type: 'daily',
                    isCompleted: false,
                    isSkipped: false,
                    skipsUsedThisWeek: 0,
                    createdAt: new Date().toISOString()
                },
                {
                    id: '2',
                    title: 'Drink 2L Water',
                    type: 'daily',
                    isCompleted: false,
                    isSkipped: false,
                    skipsUsedThisWeek: 0,
                    createdAt: new Date().toISOString()
                },
                {
                    id: '3',
                    title: 'Read 10 Pages',
                    type: 'daily',
                    isCompleted: false,
                    isSkipped: false,
                    skipsUsedThisWeek: 0,
                    createdAt: new Date().toISOString()
                },
            ],
            dailyLogs: [],
            streakData: {
                currentStreak: 0,
                longestStreak: 0,
                totalConqueredDays: 0,
                lastActiveDate: '',
                streakStartDate: '',
                isSickModeActive: false
            },
            teddyState: 'NEUTRAL',
            lastLoginDate: format(new Date(), 'yyyy-MM-dd'),
            settings: {
                notificationsEnabled: true,
                soundEnabled: false,
                reminderTimes: ['08:00']
            },

            // Actions
            addMission: (title, type) => set((state) => ({
                missions: [
                    ...state.missions,
                    {
                        id: uuidv4(),
                        title,
                        type,
                        isCompleted: false,
                        isSkipped: false,
                        skipsUsedThisWeek: 0,
                        createdAt: new Date().toISOString()
                    }
                ]
            })),

            updateMission: (id, updates) => set((state) => ({
                missions: state.missions.map(m => m.id === id ? { ...m, ...updates } : m)
            })),

            deleteMission: (id) => set((state) => ({
                missions: state.missions.filter(m => m.id !== id)
            })),

            toggleMission: (id) => {
                set((state) => {
                    const today = format(new Date(), 'yyyy-MM-dd');
                    const missionIndex = state.missions.findIndex(m => m.id === id);
                    if (missionIndex === -1) return state;

                    const updatedMissions = [...state.missions];
                    const mission = updatedMissions[missionIndex];

                    updatedMissions[missionIndex] = {
                        ...mission,
                        isCompleted: !mission.isCompleted,
                        completedAt: !mission.isCompleted ? new Date().toISOString() : undefined
                    };

                    // Update Daily Log
                    let dailyLogs = [...state.dailyLogs];
                    let todayLogIndex = dailyLogs.findIndex(l => l.date === today);

                    if (todayLogIndex === -1) {
                        dailyLogs.push({
                            date: today,
                            missionIds: updatedMissions.map(m => m.id),
                            completedMissionIds: [],
                            skippedMissionIds: [],
                            allCompleted: false,
                            isSickDay: state.streakData.isSickModeActive, // Accessing from state.streakData directly not supported inside set callback argument? 
                            // Wait, 'state' is the argument. Yes.
                            visualStatus: 'CURRENT'
                        });
                        todayLogIndex = dailyLogs.length - 1;
                    }

                    const currentLog = dailyLogs[todayLogIndex];
                    const newCompletedIds = updatedMissions[missionIndex].isCompleted
                        ? [...currentLog.completedMissionIds, id]
                        : currentLog.completedMissionIds.filter(mid => mid !== id);

                    const newLog = {
                        ...currentLog,
                        completedMissionIds: newCompletedIds,
                        allCompleted: updatedMissions.every(m => m.isCompleted || m.isSkipped)
                    };
                    dailyLogs[todayLogIndex] = newLog;

                    // Recalculate Teddy
                    const completionRate = updatedMissions.length > 0
                        ? (newCompletedIds.length + currentLog.skippedMissionIds.length) / updatedMissions.length
                        : 0;

                    const newTeddyState = getTeddyEmotion({
                        isSickModeActive: state.streakData.isSickModeActive,
                        currentStreak: state.streakData.currentStreak,
                        mostRecentLogStatus: newLog.visualStatus,
                        completionRate,
                        currentHour: new Date().getHours()
                    });

                    return {
                        missions: updatedMissions,
                        dailyLogs,
                        teddyState: newTeddyState
                    };
                });
            },

            skipMission: (id) => {
                set((state) => {
                    const missionIndex = state.missions.findIndex(m => m.id === id);
                    if (missionIndex === -1) return state;

                    const mission = state.missions[missionIndex];
                    if (mission.skipsUsedThisWeek >= 3) return state;

                    const updatedMissions = [...state.missions];
                    updatedMissions[missionIndex] = {
                        ...mission,
                        isSkipped: true,
                        skipsUsedThisWeek: mission.skipsUsedThisWeek + 1
                    };

                    return { missions: updatedMissions };
                });
            },

            toggleSickMode: () => {
                set((state) => {
                    const isActive = !state.streakData.isSickModeActive;
                    const today = format(new Date(), 'yyyy-MM-dd');

                    const dailyLogs = state.dailyLogs.map(l =>
                        l.date === today ? { ...l, isSickDay: isActive } : l
                    );

                    return {
                        streakData: { ...state.streakData, isSickModeActive: isActive },
                        dailyLogs,
                        teddyState: isActive ? 'SICK' : 'NEUTRAL'
                    };
                });
            },

            processMidnightReset: () => {
                const state = get();
                const today = format(new Date(), 'yyyy-MM-dd');
                const lastLogin = state.lastLoginDate;

                if (lastLogin === today) return;

                const lastLoginLog = state.dailyLogs.find(l => l.date === lastLogin);
                let newStreakData = { ...state.streakData };

                if (lastLoginLog) {
                    const result = calculateDayStatus(lastLoginLog, state.streakData.currentStreak);

                    const updatedLogs = state.dailyLogs.map(l =>
                        l.date === lastLogin ? { ...l, visualStatus: result.visualStatus } : l
                    );

                    newStreakData.currentStreak = result.currentStreak;
                    if (result.currentStreak > newStreakData.longestStreak) {
                        newStreakData.longestStreak = result.currentStreak;
                    }
                    if (result.visualStatus === 'GOLD') {
                        newStreakData.totalConqueredDays += 1;
                    }

                    set({ dailyLogs: updatedLogs, streakData: newStreakData });
                }

                const resetMissions = state.missions.map(m => ({
                    ...m,
                    isCompleted: false,
                    isSkipped: false
                }));

                if (new Date().getDay() === 1) {
                    resetMissions.forEach(m => m.skipsUsedThisWeek = 0);
                }

                const newLog: DailyLog = {
                    date: today,
                    missionIds: resetMissions.map(m => m.id),
                    completedMissionIds: [],
                    skippedMissionIds: [],
                    allCompleted: false,
                    isSickDay: state.streakData.isSickModeActive,
                    visualStatus: 'CURRENT'
                };

                set((state) => ({
                    lastLoginDate: today,
                    missions: resetMissions,
                    dailyLogs: [...state.dailyLogs, newLog]
                }));
            }
        }),
        {
            name: 'teddy-storage',
            storage: createJSONStorage(() => localStorage),
        }
    )
);
