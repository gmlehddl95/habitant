import React from 'react';
import { View, Text } from 'react-native';
import { Habit } from '../../types';
import { CheckCircle, TrendingUp } from 'lucide-react-native';
import { calculateOverallMonthlyRate } from '../../utils/stats';

interface StatsWidgetProps {
    habits: Habit[];
}

export const StatsWidget: React.FC<StatsWidgetProps> = ({ habits }) => {
    const today = new Date().toISOString().split('T')[0];
    const currentMonth = today.slice(0, 7);

    const completedToday = habits.filter(h => h.completedDates.includes(today)).length;
    const totalActive = habits.length;

    // Daily Completion rate based on today
    const percentage = totalActive > 0 ? Math.round((completedToday / totalActive) * 100) : 0;

    return (
        <View className="flex-row gap-3 mb-6">
            <View className="flex-1 bg-gray-800 rounded-2xl p-4 border border-gray-700 shadow-sm">
                <View className="flex-row items-center mb-2">
                    <CheckCircle size={20} color="#10B981" />
                    <Text className="text-gray-400 text-xs ml-2 font-medium">TODAY</Text>
                </View>
                <Text className="text-2xl font-bold text-white">
                    {completedToday}<Text className="text-gray-500 text-lg">/{totalActive}</Text>
                </Text>
                <Text className="text-gray-400 text-xs mt-1">Habits Completed</Text>
            </View>

            <View className="flex-1 bg-gray-800 rounded-2xl p-4 border border-gray-700 shadow-sm">
                <View className="flex-row items-center mb-2">
                    <TrendingUp size={20} color="#8B5CF6" />
                    <Text className="text-gray-400 text-xs ml-2 font-medium">RATE</Text>
                </View>
                <Text className="text-2xl font-bold text-white">{percentage}%</Text>
                <Text className="text-gray-400 text-xs mt-1">Daily Completion</Text>
            </View>
        </View>
    );
};
