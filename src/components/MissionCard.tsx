import React from 'react';
import type { Mission } from '../types';
import { useAppStore } from '../store/useAppStore';
import { motion } from 'framer-motion';

interface Props {
    mission: Mission;
    disabled?: boolean;
}

export const MissionCard: React.FC<Props> = ({ mission, disabled }) => {
    const { toggleMission, skipMission, deleteMission } = useAppStore();
    const isCompleted = mission.isCompleted;
    const isSkipped = mission.isSkipped;

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`bg-white p-4 rounded-2xl shadow-sm flex items-center justify-between mb-3 ${disabled ? 'opacity-50 pointer-events-none' : ''}`}
        >
            <div className="flex items-center gap-4">
                {/* Checkbox */}
                <button
                    onClick={() => toggleMission(mission.id)}
                    disabled={isSkipped}
                    className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center transition-all ${isCompleted
                            ? 'bg-success-green border-success-green'
                            : isSkipped
                                ? 'bg-gray-200 border-gray-200 cursor-not-allowed'
                                : 'border-gray-200 hover:border-teddy-orange'
                        }`}
                    aria-label={`Complete mission: ${mission.title}`}
                >
                    {isCompleted && <span className="text-white text-xs font-bold">✓</span>}
                    {isSkipped && <span className="text-gray-400 text-xs font-bold">⏭️</span>}
                </button>

                <div>
                    <h4 className={`font-medium text-sm ${isCompleted || isSkipped ? 'text-gray-400 line-through' : 'text-deep-navy'}`}>
                        {mission.title}
                    </h4>
                    <span className="text-xs text-gray-400">
                        {isSkipped ? 'Skipped' : 'Daily Mission'}
                    </span>
                </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
                {!isCompleted && !isSkipped && mission.skipsUsedThisWeek < 3 && (
                    <button
                        onClick={() => skipMission(mission.id)}
                        className="text-gray-300 hover:text-teddy-orange text-xs"
                        title={`Skip (${mission.skipsUsedThisWeek}/3 used)`}
                    >
                        ⏭️
                    </button>
                )}
                <button
                    onClick={() => deleteMission(mission.id)}
                    className="text-gray-300 hover:text-broken-red transition-colors"
                    title="Delete Mission"
                >
                    🗑️
                </button>
            </div>
        </motion.div>
    );
};
