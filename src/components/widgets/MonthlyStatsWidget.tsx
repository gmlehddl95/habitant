import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Habit } from '../../types';
import { Calendar as CalendarIcon, TrendingUp } from 'lucide-react-native';
import { calculateOverallMonthlyRate, calculateHabitStats } from '../../utils/stats';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types';

interface MonthlyStatsWidgetProps {
    habits: Habit[];
    currentMonth?: string; // YYYY-MM format, defaults to current month
}

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const MonthlyStatsWidget: React.FC<MonthlyStatsWidgetProps> = ({ habits, currentMonth }) => {
    const targetMonth = currentMonth || new Date().toISOString().slice(0, 7); // YYYY-MM
    const navigation = useNavigation<NavigationProp>();

    // Calculate total completions for the month
    let totalCompletions = 0;
    habits.forEach(habit => {
        const stats = calculateHabitStats(habit, 'month', targetMonth);
        totalCompletions += stats.completions;
    });

    const percentage = calculateOverallMonthlyRate(habits, targetMonth);

    const year = parseInt(targetMonth.split('-')[0]);
    const month = parseInt(targetMonth.split('-')[1]); // 1-12
    const monthName = new Date(year, month - 1).toLocaleString('default', { month: 'long' });

    const handlePress = () => {
        navigation.navigate('MonthDetail', { month: targetMonth });
    };

    return (
        <TouchableOpacity onPress={handlePress} activeOpacity={0.7}>
            <View className="flex-row gap-3 mx-4 mb-4">
                <View className="flex-1 bg-gray-800 rounded-2xl p-4 border border-gray-700 shadow-sm">
                    <View className="flex-row items-center mb-2">
                        <CalendarIcon size={20} color="#3B82F6" />
                        <Text className="text-gray-400 text-xs ml-2 font-medium uppercase">{monthName}</Text>
                    </View>
                    <Text className="text-2xl font-bold text-white">
                        {totalCompletions}
                    </Text>
                    <Text className="text-gray-400 text-xs mt-1">Total Completions</Text>
                </View>

                <View className="flex-1 bg-gray-800 rounded-2xl p-4 border border-gray-700 shadow-sm">
                    <View className="flex-row items-center mb-2">
                        <TrendingUp size={20} color="#8B5CF6" />
                        <Text className="text-gray-400 text-xs ml-2 font-medium">RATE</Text>
                    </View>
                    <Text className="text-2xl font-bold text-white">{percentage}%</Text>
                    <Text className="text-gray-400 text-xs mt-1">Monthly Completion</Text>
                </View>
            </View>
        </TouchableOpacity>
    );
};
