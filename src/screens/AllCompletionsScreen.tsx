import React, { useMemo } from 'react';
import { View, Text, SafeAreaView, FlatList } from 'react-native';
import { useHabits } from '../context/HabitContext';
import { Habit } from '../types';

export const AllCompletionsScreen = () => {
    const { habits } = useHabits();

    // Get all completions sorted by date (most recent first)
    const allCompletions = useMemo(() => {
        const completions: { date: string; habits: Habit[] }[] = [];
        const dateMap = new Map<string, Habit[]>();

        habits.forEach(habit => {
            habit.completedDates.forEach(date => {
                if (!dateMap.has(date)) {
                    dateMap.set(date, []);
                }
                dateMap.get(date)!.push(habit);
            });
        });

        // Convert to array and sort by date descending
        Array.from(dateMap.entries())
            .sort((a, b) => b[0].localeCompare(a[0]))
            .forEach(([date, habits]) => {
                completions.push({ date, habits });
            });

        return completions;
    }, [habits]);

    const renderDateItem = ({ item }: { item: typeof allCompletions[0] }) => {
        const dateObj = new Date(item.date);
        const formattedDate = dateObj.toLocaleDateString('en-US', {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });

        return (
            <View className="mb-4">
                <Text className="text-gray-400 text-sm mb-2">{formattedDate}</Text>
                <View className="bg-gray-800 rounded-xl border border-gray-700 p-4">
                    {item.habits.map((habit, index) => (
                        <View
                            key={habit.id}
                            className={`flex-row items-center ${index < item.habits.length - 1 ? 'mb-3 pb-3 border-b border-gray-700' : ''}`}
                        >
                            <View className="w-3 h-3 rounded-full mr-3" style={{ backgroundColor: habit.color }} />
                            <Text className="text-white flex-1">{habit.name}</Text>
                        </View>
                    ))}
                </View>
            </View>
        );
    };

    const totalCompletions = habits.reduce((acc, habit) => acc + habit.completedDates.length, 0);

    return (
        <SafeAreaView className="flex-1 bg-gray-900">
            <View className="flex-1 px-4 pt-4">
                <View className="mb-6">
                    <Text className="text-4xl font-bold text-white">{totalCompletions}</Text>
                    <Text className="text-gray-400 text-sm mt-1">Total Completions</Text>
                </View>

                <FlatList
                    data={allCompletions}
                    keyExtractor={(item) => item.date}
                    renderItem={renderDateItem}
                    ListEmptyComponent={
                        <View className="items-center justify-center py-20">
                            <Text className="text-gray-500 text-lg">No completions yet.</Text>
                        </View>
                    }
                    contentContainerStyle={{ paddingBottom: 100 }}
                />
            </View>
        </SafeAreaView>
    );
};
