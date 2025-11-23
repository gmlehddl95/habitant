import React, { useMemo } from 'react';
import { View, Text, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { useHabits } from '../context/HabitContext';
import { Trophy, Flame, CheckCircle } from 'lucide-react-native';
import { Habit } from '../types';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const StatsScreen = () => {
    const { habits } = useHabits();
    const navigation = useNavigation<NavigationProp>();

    const stats = useMemo(() => {
        const totalHabits = habits.length;
        const totalCompletions = habits.reduce((acc, habit) => acc + habit.completedDates.length, 0);

        // Simple streak calculation (consecutive days ending today or yesterday)
        // This is a simplified version. For production, use a more robust algorithm.
        let maxStreak = 0;
        let currentStreak = 0;

        // Calculate completion rate
        // Assuming start date is the earliest creation date or today
        const now = new Date();
        const start = habits.length > 0
            ? new Date(Math.min(...habits.map(h => new Date(h.createdAt).getTime())))
            : now;

        const daysSinceStart = Math.max(1, Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1);
        const completionRate = totalHabits > 0
            ? Math.round((totalCompletions / (totalHabits * daysSinceStart)) * 100)
            : 0;

        return {
            totalHabits,
            totalCompletions,
            completionRate,
            currentStreak: 0, // Placeholder for complex logic
        };
    }, [habits]);

    const renderHabitItem = ({ item }: { item: Habit }) => (
        <TouchableOpacity
            onPress={() => navigation.navigate('EditHabit', { habitId: item.id })}
            activeOpacity={0.7}
        >
            <View className="flex-row items-center justify-between p-4 bg-gray-800 rounded-xl mb-3 border border-gray-700">
                <View className="flex-1">
                    <Text className="font-semibold text-white text-lg">{item.name}</Text>
                    <Text className="text-gray-400 text-sm">{item.completedDates.length} completions</Text>
                </View>
                <View className="items-end">
                    <View className="w-3 h-3 rounded-full mb-1" style={{ backgroundColor: item.color }} />
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView className="flex-1 bg-gray-900">
            <View className="flex-1 px-4 pt-4">
                {/* Fixed Achievements Section */}
                <Text className="text-2xl font-bold text-white mb-6">Achievements</Text>

                <View className="flex-row flex-wrap justify-between">
                    <TouchableOpacity
                        className="w-[48%]"
                        activeOpacity={0.7}
                        onPress={() => navigation.navigate('AllCompletions')}
                    >
                        <View className="bg-gray-800 p-4 rounded-xl mb-4 border border-gray-700">
                            <Flame size={32} color="#F59E0B" className="mb-2" />
                            <Text className="text-gray-400 text-sm">Total Completions</Text>
                            <Text className="text-2xl font-bold text-white">{stats.totalCompletions}</Text>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity
                        className="w-[48%]"
                        activeOpacity={0.7}
                        onPress={() => navigation.navigate('AllCompletions')}
                    >
                        <View className="bg-gray-800 p-4 rounded-xl mb-4 border border-gray-700">
                            <CheckCircle size={32} color="#10B981" className="mb-2" />
                            <Text className="text-gray-400 text-sm">Completion Rate</Text>
                            <Text className="text-2xl font-bold text-white">{stats.completionRate}%</Text>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity
                        className="w-full"
                        activeOpacity={0.7}
                        onPress={() => navigation.navigate('AllCompletions')}
                    >
                        <View className="bg-gray-800 p-4 rounded-xl mb-4 border border-gray-700">
                            <Trophy size={32} color="#8B5CF6" className="mb-2" />
                            <Text className="text-gray-400 text-sm">Active Habits</Text>
                            <Text className="text-2xl font-bold text-white">{stats.totalHabits}</Text>
                        </View>
                    </TouchableOpacity>
                </View>

                <Text className="text-xl font-bold text-white mb-4">Habit Breakdown</Text>

                {/* Scrollable Habit Breakdown */}
                <FlatList
                    data={habits}
                    keyExtractor={(item) => item.id}
                    renderItem={renderHabitItem}
                    ListEmptyComponent={
                        <View className="items-center justify-center py-20">
                            <Text className="text-gray-500 text-lg">No habits yet.</Text>
                        </View>
                    }
                    contentContainerStyle={{ paddingBottom: 100 }}
                />
            </View>
        </SafeAreaView>
    );
};
