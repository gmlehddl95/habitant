import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useHabits } from '../context/HabitContext';
import { HabitList } from '../components/HabitList';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../types';
import { ChevronLeft } from 'lucide-react-native';

type DayDetailRouteProp = RouteProp<RootStackParamList, 'DayDetail'>;

export const DayDetailScreen = () => {
    const route = useRoute<DayDetailRouteProp>();
    const navigation = useNavigation();
    const { date } = route.params;
    const { habits, toggleHabitCompletion } = useHabits();

    const handleToggle = (id: string) => {
        toggleHabitCompletion(id, date);
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-900" edges={['top']}>
            <View className="flex-1 px-4 pt-4">
                <View className="flex-row items-center mb-6">
                    <TouchableOpacity onPress={() => navigation.goBack()} className="mr-4 p-2">
                        <ChevronLeft size={24} color="white" />
                    </TouchableOpacity>
                    <View>
                        <Text className="text-2xl font-bold text-white">Habits</Text>
                        <Text className="text-gray-400">{new Date(date).toDateString()}</Text>
                    </View>
                </View>

                <HabitList
                    habits={habits}
                    date={date}
                    onToggle={handleToggle}
                    onEdit={(id) => (navigation as any).navigate('EditHabit', { habitId: id })}
                    emptyMessage="No habits found for this day."
                />
            </View>
        </SafeAreaView>
    );
};
