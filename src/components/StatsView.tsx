import React from 'react';
import { useAppStore } from '../store/useAppStore';
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { format, subDays } from 'date-fns';

export const StatsView: React.FC = () => {
    const { dailyLogs } = useAppStore();

    const data = Array.from({ length: 7 }).map((_, i) => {
        const date = subDays(new Date(), 6 - i);
        const dateStr = format(date, 'yyyy-MM-dd');
        const log = dailyLogs.find(l => l.date === dateStr);

        return {
            name: format(date, 'EEE'),
            completed: log?.completedMissionIds.length || 0,
            total: log?.missionIds.length || 0,
            amt: log ? log.missionIds.length : 0 // For scale
        };
    });

    return (
        <div className="pt-6 px-4 pb-24">
            <h2 className="text-2xl font-poppins font-bold text-deep-navy mb-6">Weekly Progress</h2>

            <div className="bg-white p-4 rounded-3xl shadow-sm mb-6 h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9CA3AF' }} />
                        <YAxis hide />
                        <Tooltip
                            cursor={{ fill: '#F3F4F6', radius: 4 }}
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Bar dataKey="total" stackId="a" fill="#F3F4F6" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="completed" stackId="a" fill="#FFD700" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                    <span className="text-gray-500 font-medium">This Week</span>
                    <span className="text-deep-navy font-bold">{data.reduce((acc, d) => acc + d.completed, 0)} Missions Done</span>
                </div>
                <div className="flex items-center justify-between">
                    <span className="text-gray-500 font-medium">Completion Rate</span>
                    <span className="text-success-green font-bold">
                        {Math.round((data.reduce((acc, d) => acc + d.completed, 0) / Math.max(1, data.reduce((acc, d) => acc + d.total, 0))) * 100)}%
                    </span>
                </div>
            </div>
        </div>
    );
};
