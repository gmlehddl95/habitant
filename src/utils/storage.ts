import AsyncStorage from '@react-native-async-storage/async-storage';
import { Habit } from '../types';

const HABITS_KEY = '@habitant_habits';

export const saveHabits = async (habits: Habit[]) => {
    try {
        const jsonValue = JSON.stringify(habits);
        await AsyncStorage.setItem(HABITS_KEY, jsonValue);
    } catch (e) {
        console.error('Failed to save habits', e);
    }
};

export const loadHabits = async (): Promise<Habit[]> => {
    try {
        const jsonValue = await AsyncStorage.getItem(HABITS_KEY);
        return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (e) {
        console.error('Failed to load habits', e);
        return [];
    }
};
