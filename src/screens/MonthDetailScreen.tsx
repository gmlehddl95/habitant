import React, { useMemo } from 'react';
import { View, Text, SafeAreaView, FlatList } from 'react-native';
import { useHabits } from '../context/HabitContext';
import { useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList, Habit } from '../types';
import { calculateHabitStats } from '../utils/stats';

type MonthDetailRouteProp = RouteProp<RootStackParamList, 'MonthDetail'>;

export const MonthDetailScreen = () => {
    const route = useRoute<MonthDetailRouteProp>();
    const { habits } = useHabits();
    const { month } = route.params; // YYYY-MM format

    const year = parseInt(month.split('-')[0]);
    const monthNum = parseInt(month.split('-')[1]); // 1-12
    const monthName = new Date(year, monthNum - 1).toLocaleString('default', { month: 'long', year: 'numeric' });

    const habitStats = useMemo(() => {
        return habits.map(habit => {
            const stats = calculateHabitStats(habit, 'month', month);
            return {
                habit,
                ...stats
            };
        });
    }, [habits, month]);

    const renderHabitItem = ({ item }: { item: typeof habitStats[0] }) => (
        <View className="p-4 bg-gray-800 rounded-xl mb-3 border border-gray-700">
            <View className="flex-row items-center justify-between mb-2">
                <View className="flex-row items-center flex-1">
                    <View className="w-3 h-3 rounded-full mr-3" style={{ backgroundColor: item.habit.color }} />
                    <Text className="font-semibold text-white text-lg flex-1">{item.habit.name}</Text>
                </View>
            </View>
            <View className="flex-row justify-between items-center">
                <View>
                    <Text className="text-gray-400 text-sm">Completions</Text>
                    <Text className="text-white text-xl font-bold">{item.completions} / {item.target}</Text>
                </View>
                <View className="items-end">
                    <Text className="text-gray-400 text-sm">Rate</Text>
                    <Text className="text-white text-xl font-bold">{item.rate}%</Text>
                </View>
            </View>
        </View>
    );

    return (
        <SafeAreaView className="flex-1 bg-gray-900">
            <View className="flex-1 px-4 pt-4">
                <Text className="text-2xl font-bold text-white mb-6">{monthName}</Text>
                <FlatList
                    data={habitStats}
                    keyExtractor={(item) => item.habit.id}
                    renderItem={renderHabitItem}
                    ListEmptyComponent={
                        <View className="items-center justify-center py-20">
                            <Text className="text-gray-500 text-lg">No habits for this month.</Text>
                        </View>
                    }
                    contentContainerStyle={{ paddingBottom: 100 }}
                />
            </View>
        </SafeAreaView>
    );
};
