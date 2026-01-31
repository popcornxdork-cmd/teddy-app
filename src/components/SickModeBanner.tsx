import React from 'react';
import { useAppStore } from '../store/useAppStore';

export const SickModeBanner: React.FC = () => {
    const { streakData, toggleSickMode } = useAppStore();

    if (!streakData.isSickModeActive) return null;

    return (
        <div className="bg-caring-pink/50 p-4 rounded-2xl flex justify-between items-center mb-6 shadow-sm mx-4 mt-4">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/50 rounded-full flex items-center justify-center text-xl">
                    🏥
                </div>
                <div>
                    <h3 className="font-poppins font-bold text-deep-navy">Sick Mode Active</h3>
                    <p className="text-xs text-deep-navy/70">Get well soon ❤️</p>
                </div>
            </div>
            <button
                onClick={toggleSickMode}
                className="px-4 py-2 bg-white/50 rounded-full text-xs font-bold text-deep-navy hover:bg-white/80 transition-colors"
            >
                Turn Off
            </button>
        </div>
    );
};
