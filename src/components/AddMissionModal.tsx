import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import type { MissionType } from '../types';
import { motion } from 'framer-motion';

interface Props {
    isOpen: boolean;
    onClose: () => void;
}

export const AddMissionModal: React.FC<Props> = ({ isOpen, onClose }) => {
    const { addMission } = useAppStore();
    const [title, setTitle] = useState('');
    const [type, setType] = useState<MissionType>('daily');

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;

        addMission(title, type);
        setTitle('');
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center pointer-events-none">
            {/* Backdrop */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/40 pointer-events-auto"
                onClick={onClose}
            />

            {/* Modal */}
            <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-6 pointer-events-auto relative z-10 pb-10 sm:pb-6"
            >
                <div className="w-12 h-1 bg-gray-200 rounded-full mx-auto mb-6 sm:hidden" />

                <h3 className="font-poppins font-bold text-lg mb-4 text-deep-navy">Add New Mission</h3>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-xs font-bold text-gray-500 mb-1">MISSION TITLE</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="e.g., Read 10 pages"
                            className="w-full bg-bg-light border border-gray-200 rounded-xl px-4 py-3 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teddy-orange"
                            autoFocus
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-500 mb-1">FREQUENCY</label>
                        <div className="flex gap-2">
                            {(['daily', 'weekday', 'one-off'] as MissionType[]).map((t) => (
                                <button
                                    key={t}
                                    type="button"
                                    onClick={() => setType(t)}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${type === t
                                        ? 'bg-deep-navy text-white'
                                        : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                                        }`}
                                >
                                    {t.charAt(0).toUpperCase() + t.slice(1)}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="pt-4 flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 py-3 bg-gray-100 rounded-xl font-bold text-gray-500"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 py-3 bg-teddy-orange rounded-xl font-bold text-white shadow-lg shadow-teddy-orange/30"
                        >
                            Save Mission
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};
