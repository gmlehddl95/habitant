import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useHabits } from '../context/HabitContext';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { Check, Trash2 } from 'lucide-react-native';
import { RootStackParamList } from '../types';

import { HABIT_COLORS } from '../constants/colors';

type EditHabitRouteProp = RouteProp<RootStackParamList, 'EditHabit'>;

export const EditHabitScreen = () => {
    const route = useRoute<EditHabitRouteProp>();
    const { habitId } = route.params;
    const { habits, updateHabit, deleteHabit } = useHabits();
    const navigation = useNavigation();

    const habit = habits.find(h => h.id === habitId);

    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [selectedColor, setSelectedColor] = useState(HABIT_COLORS[0]);
    const [frequencyType, setFrequencyType] = useState<'daily' | 'weekly' | 'monthly'>('daily');
    const [frequencyValue, setFrequencyValue] = useState('1');

    useEffect(() => {
        if (habit) {
            setName(habit.name);
            setDescription(habit.description || '');
            setSelectedColor(habit.color || HABIT_COLORS[0]);
            if (habit.frequency) {
                setFrequencyType(habit.frequency.type);
                setFrequencyValue(habit.frequency.value.toString());
            }
        }
    }, [habit]);

    const handleSave = () => {
        if (!name.trim()) {
            Alert.alert('Error', 'Please enter a habit name');
            return;
        }
        const value = parseInt(frequencyValue);
        if (isNaN(value) || value < 1) {
            Alert.alert('Error', 'Please enter a valid frequency number');
            return;
        }

        updateHabit(habitId, {
            name,
            description,
            color: selectedColor,
            frequency: { type: frequencyType, value }
        });
        navigation.goBack();
    };

    const handleDelete = () => {
        Alert.alert(
            'Delete Habit',
            'Are you sure you want to delete this habit? This action cannot be undone.',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: () => {
                        deleteHabit(habitId);
                        navigation.goBack();
                    }
                }
            ]
        );
    };

    if (!habit) return null;

    return (
        <SafeAreaView className="flex-1 bg-gray-900" edges={['bottom']}>
            <ScrollView className="flex-1 p-4">
                <View className="flex-row justify-between items-center mb-6">
                    <Text className="text-2xl font-bold text-white">Edit Habit</Text>
                    <TouchableOpacity onPress={handleDelete} className="p-2">
                        <Trash2 size={24} color="#EF4444" />
                    </TouchableOpacity>
                </View>

                <View className="mb-4">
                    <Text className="text-gray-300 mb-2 font-medium">Name</Text>
                    <TextInput
                        className="w-full p-4 bg-gray-800 rounded-xl border border-gray-700 text-lg text-white"
                        value={name}
                        onChangeText={setName}
                    />
                </View>

                <View className="mb-6">
                    <Text className="text-gray-300 mb-2 font-medium">Description (Optional)</Text>
                    <TextInput
                        className="w-full p-4 bg-gray-800 rounded-xl border border-gray-700 text-base text-white"
                        value={description}
                        onChangeText={setDescription}
                    />
                </View>

                <View className="mb-6">
                    <Text className="text-gray-300 mb-2 font-medium">Frequency</Text>
                    <View className="flex-row flex-wrap gap-2 mb-3">
                        {(['daily', 'weekly', 'monthly'] as const).map((freq) => (
                            <TouchableOpacity
                                key={freq}
                                onPress={() => setFrequencyType(freq)}
                                className={`px-4 py-2 rounded-full border ${frequencyType === freq
                                        ? 'bg-indigo-600 border-indigo-600'
                                        : 'bg-gray-800 border-gray-700'
                                    }`}
                            >
                                <Text className={`capitalize ${frequencyType === freq ? 'text-white font-semibold' : 'text-gray-400'
                                    }`}>
                                    {freq}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {frequencyType !== 'daily' && (
                        <View className="flex-row items-center bg-gray-800 rounded-xl border border-gray-700 p-3">
                            <TextInput
                                className="flex-1 text-white text-lg"
                                value={frequencyValue}
                                onChangeText={setFrequencyValue}
                                keyboardType="numeric"
                            />
                            <Text className="text-gray-400 ml-2">times per {frequencyType.slice(0, -2)}</Text>
                        </View>
                    )}
                </View>

                <View className="mb-8">
                    <Text className="text-gray-300 mb-2 font-medium">Color</Text>
                    <View className="flex-row flex-wrap gap-3">
                        {HABIT_COLORS.map((color) => (
                            <TouchableOpacity
                                key={color}
                                onPress={() => setSelectedColor(color)}
                                className="w-10 h-10 rounded-full items-center justify-center"
                                style={{ backgroundColor: color }}
                            >
                                {selectedColor === color && (
                                    <Check size={20} color="white" strokeWidth={3} />
                                )}
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                <TouchableOpacity
                    onPress={handleSave}
                    className="w-full bg-indigo-600 p-4 rounded-xl items-center shadow-md mb-8"
                    style={{ backgroundColor: selectedColor }}
                >
                    <Text className="text-white font-bold text-lg">Save Changes</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
};
