import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { HabitItem } from './HabitItem';
import { Habit } from '../types';

interface HabitListProps {
    habits: Habit[];
    date: string;
    onToggle: (id: string) => void;
    onEdit: (id: string) => void;
    emptyMessage?: string;
    ListHeaderComponent?: React.ComponentType<any> | React.ReactElement | null;
}

export const HabitList: React.FC<HabitListProps> = ({
    habits,
    date,
    onToggle,
    onEdit,
    emptyMessage = "No habits found.",
    ListHeaderComponent
}) => {
    return (
        <FlatList
            data={habits}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
                <HabitItem
                    habit={item}
                    isCompleted={item.completedDates.includes(date)}
                    onToggle={() => onToggle(item.id)}
                    onEdit={() => onEdit(item.id)}
                />
            )}
            ListEmptyComponent={
                <View className="items-center justify-center py-20">
                    <Text className="text-gray-500 text-lg">{emptyMessage}</Text>
                </View>
            }
            ListHeaderComponent={ListHeaderComponent}
            contentContainerStyle={{ paddingBottom: 100 }}
        />
    );
};
