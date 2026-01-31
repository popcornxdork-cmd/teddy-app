import React from 'react';
import { useAppStore } from '../store/useAppStore';
import { motion } from 'framer-motion';

interface Props {
    isOpen: boolean;
    onClose: () => void;
}

export const SettingsModal: React.FC<Props> = ({ isOpen, onClose }) => {
    const { streakData, toggleSickMode } = useAppStore();

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/40" onClick={onClose}></div>

            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white w-full max-w-sm rounded-3xl p-6 relative z-10 shadow-xl"
            >
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-poppins font-bold text-xl text-deep-navy">Settings</h3>
                    <button onClick={onClose} className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full text-gray-500">✕</button>
                </div>

                <div className="space-y-4">
                    {/* Sick Mode Toggle */}
                    <div className="bg-bg-light p-4 rounded-xl flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-xl shadow-sm">
                                🏥
                            </div>
                            <div>
                                <h4 className="font-bold text-deep-navy text-sm">Sick Mode</h4>
                                <p className="text-xs text-gray-500">Freeze streak while recovering</p>
                            </div>
                        </div>

                        <button
                            onClick={toggleSickMode}
                            className={`w-12 h-7 rounded-full px-1 transition-colors flex items-center ${streakData.isSickModeActive ? 'bg-success-green justify-end' : 'bg-gray-300 justify-start'}`}
                        >
                            <div className="w-5 h-5 bg-white rounded-full shadow-sm"></div>
                        </button>
                    </div>

                    <div className="pt-4 border-t border-gray-100 text-center">
                        <p className="text-xs text-gray-400">Project Teddy v1.0.0</p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};
