import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Check, Circle } from 'lucide-react-native';
import { Habit } from '../types';

interface HabitItemProps {
    habit: Habit;
    isCompleted: boolean;
    onToggle: () => void;
    onEdit: () => void;
}

export const HabitItem: React.FC<HabitItemProps> = ({ habit, isCompleted, onToggle, onEdit }) => {
    const activeColor = habit.color || '#4F46E5';

    return (
        <View className="flex-row items-center justify-between p-4 mb-3 bg-gray-800 rounded-xl shadow-sm border border-gray-700">
            <TouchableOpacity onPress={onEdit} className="flex-1 mr-4">
                <Text className="text-lg font-semibold text-white">{habit.name}</Text>
                {habit.description ? (
                    <Text className="text-sm text-gray-400 mt-1">{habit.description}</Text>
                ) : null}
            </TouchableOpacity>

            <TouchableOpacity
                onPress={onToggle}
                className="w-10 h-10 rounded-full items-center justify-center"
                style={{
                    backgroundColor: isCompleted ? activeColor : '#374151' // gray-700 for unchecked
                }}
            >
                {isCompleted ? (
                    <Check size={24} color="white" />
                ) : (
                    <Circle size={24} color="#9CA3AF" />
                )}
            </TouchableOpacity>
        </View>
    );
};
