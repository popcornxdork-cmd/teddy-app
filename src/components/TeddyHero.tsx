import React from 'react';
import { useAppStore } from '../store/useAppStore';
import teddyImage from '../assets/teddy.png'; // MVP uses single image
import { motion } from 'framer-motion';

export const TeddyHero: React.FC = () => {
    const { streakData, teddyState } = useAppStore();

    const emotionMap = {
        'HAPPY': { emoji: '🤩', text: "We're doing great!", glow: 'bg-streak-gold/40' },
        'NEUTRAL': { emoji: '🙂', text: "Let's keep going.", glow: 'bg-white/50' },
        'ANGRY': { emoji: '😤', text: "Don't break the streak!", glow: 'bg-broken-red/30' },
        'SICK': { emoji: '🤒', text: "Get well soon.", glow: 'bg-frozen-blue/30' }
    };

    const currentEmotion = emotionMap[teddyState] || emotionMap['NEUTRAL'];

    return (
        <div className="flex flex-col items-center pt-8 pb-4">
            <div className="relative mb-6">
                <motion.div
                    animate={teddyState === 'HAPPY' ? { y: [0, -10, 0] } : {}}
                    className={`w-48 h-48 rounded-full border-4 shadow-lg overflow-hidden relative z-10 bg-bg-light ${teddyState === 'SICK' ? 'border-frozen-blue' : 'border-white'
                        }`}
                >
                    <img src={teddyImage} alt="Teddy" className="w-full h-full object-cover" />
                    {/* Emotion Overlay */}
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-white/80 px-2 rounded-full text-xl shadow-sm">
                        {currentEmotion.emoji}
                    </div>
                </motion.div>

                {/* Glow effect */}
                <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full blur-xl -z-0 ${currentEmotion.glow}`}></div>

                {/* Status indicator (Top Right) */}
                {streakData.isSickModeActive && (
                    <div className="absolute top-0 right-0 z-20 bg-frozen-blue w-8 h-8 rounded-full border-4 border-bg-light flex items-center justify-center shadow-md text-white font-bold text-xs">
                        ❄️
                    </div>
                )}
            </div>

            <div className="bg-white px-6 py-2 rounded-full shadow-sm mb-3 flex items-center gap-2">
                <span className="text-xl">🔥</span>
                <span className="font-poppins font-bold text-deep-navy text-lg">{streakData.currentStreak} Day Streak</span>
            </div>

            <p className="text-teddy-orange font-medium text-sm">{currentEmotion.text}</p>
        </div>
    );
};
