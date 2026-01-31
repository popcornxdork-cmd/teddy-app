import React from 'react';
import { format, startOfMonth, isAfter, isSameDay, addDays } from 'date-fns';
import { useAppStore } from '../store/useAppStore';

export const MiniCalendar: React.FC = () => {
    const { dailyLogs } = useAppStore();
    const today = new Date();

    const currentMonthStart = startOfMonth(today);
    // daysInCurrentMonth removed

    // NOTE: Simple implementation: Just rendering the days of the current month.
    const startDayOfWeek = currentMonthStart.getDay(); // 0 is Sunday

    const calendarDays = Array.from({ length: 42 }, (_, i) => {
        const dayOffset = i - startDayOfWeek;
        return addDays(currentMonthStart, dayOffset);
    });

    const getStatusColor = (date: Date) => {
        // 1. Future check
        if (isAfter(date, today) && !isSameDay(date, today)) return 'text-gray-300 bg-transparent';

        // 2. Identify log
        const dateStr = format(date, 'yyyy-MM-dd');
        const log = dailyLogs.find(l => l.date === dateStr);

        // 3. Current Day special styling
        const isToday = isSameDay(date, today);

        if (log) {
            if (log.visualStatus === 'GOLD') return 'bg-streak-gold text-white shadow-md font-bold';
            if (log.visualStatus === 'RED') return 'bg-broken-red text-white font-bold';
            if (log.visualStatus === 'BLUE') return 'bg-frozen-blue text-white font-bold';
            // Current/Pending status for today
            if (log.visualStatus === 'CURRENT') {
                return isToday ? 'border-2 border-teddy-orange text-teddy-orange bg-white font-bold' : 'bg-gray-100 text-gray-500';
            }
        }

        // Default/No Log (e.g. past days before app usage)
        return 'text-gray-400 bg-gray-50';
    };

    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm mx-4 mb-6">
            <div className="flex justify-between items-center mb-4">
                <button className="text-gray-400 hover:text-deep-navy">‹</button>
                <h3 className="font-poppins font-bold text-deep-navy">{format(today, 'MMMM yyyy')}</h3>
                <button className="text-gray-400 hover:text-deep-navy">›</button>
            </div>

            <div className="grid grid-cols-7 gap-2 text-center">
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(day => (
                    <div key={day} className="text-xs font-bold text-gray-400 mb-2">{day}</div>
                ))}

                {calendarDays.map((date, i) => {
                    const isCurrentMonth = date.getMonth() === today.getMonth();
                    if (!isCurrentMonth) return <div key={i} />; // Empty spacer

                    return (
                        <div
                            key={date.toString()}
                            className={`w-9 h-9 rounded-full flex items-center justify-center text-sm mx-auto transition-all ${getStatusColor(date)}`}
                        >
                            {format(date, 'd')}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
