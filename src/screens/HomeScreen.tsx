import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useHabits } from '../context/HabitContext';
import { HabitList } from '../components/HabitList';
import { MiniCalendarWidget } from '../components/widgets/MiniCalendarWidget';
import { StatsWidget } from '../components/widgets/StatsWidget';
import { Plus } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { CompositeNavigationProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList, TabParamList } from '../types';

type HomeScreenNavigationProp = CompositeNavigationProp<
    BottomTabNavigationProp<TabParamList, 'Today'>,
    NativeStackNavigationProp<RootStackParamList>
>;

export const HomeScreen = () => {
    const { habits, toggleHabitCompletion } = useHabits();
    const navigation = useNavigation<HomeScreenNavigationProp>();

    const today = new Date().toISOString().split('T')[0];

    const handleToggle = (id: string) => {
        toggleHabitCompletion(id, today);
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-900" edges={['top']}>
            <View className="flex-1 px-4">
                <View className="flex-row justify-between items-center mb-6">
                    <View>
                        <Text className="text-3xl font-bold text-white">
                            {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </Text>
                        <Text className="text-sm text-gray-400 mt-1">
                            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric' })}
                        </Text>
                    </View>
                </View>

                <StatsWidget habits={habits} />

                <Text className="text-lg font-bold text-white mb-3">Today's Habits</Text>
                <HabitList
                    habits={habits}
                    date={today}
                    onToggle={handleToggle}
                    onEdit={(id) => navigation.navigate('EditHabit', { habitId: id })}
                    emptyMessage="No habits yet. Start by adding one!"
                />

                <TouchableOpacity
                    onPress={() => navigation.navigate('AddHabit')}
                    className="absolute bottom-8 right-6 w-14 h-14 bg-indigo-600 rounded-full items-center justify-center shadow-lg"
                >
                    <Plus size={30} color="white" />
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};
