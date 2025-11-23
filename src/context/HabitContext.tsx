import React, { createContext, useState, useEffect, useContext } from 'react';
import { Habit } from '../types';
import { loadHabits, saveHabits } from '../utils/storage';

interface HabitContextType {
    habits: Habit[];
    addHabit: (name: string, description?: string, color?: string, frequency?: { type: 'daily' | 'weekly' | 'monthly', value: number }) => void;
    updateHabit: (id: string, updates: Partial<Omit<Habit, 'id' | 'createdAt' | 'completedDates'>>) => void;
    toggleHabitCompletion: (id: string, date: string) => void;
    deleteHabit: (id: string) => void;
    loading: boolean;
}

const HabitContext = createContext<HabitContextType | undefined>(undefined);

export const HabitProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [habits, setHabits] = useState<Habit[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHabits = async () => {
            const storedHabits = await loadHabits();
            // Migration logic for old frequency strings
            const migratedHabits = storedHabits.map((h: any) => {
                if (typeof h.frequency === 'string' || !h.frequency) {
                    let type: 'daily' | 'weekly' | 'monthly' = 'daily';
                    let value = 1;

                    if (h.frequency === 'weekly') { type = 'weekly'; value = 1; }
                    else if (h.frequency === 'biweekly') { type = 'weekly'; value = 2; } // Approximation or change to every 2 weeks? Let's map biweekly to weekly 2 times for now or stick to simple migration.
                    // Actually, biweekly usually means every 2 weeks, but our new model is "X times per Y". 
                    // If user meant "Every 2 weeks", that's different from "2 times per week".
                    // Let's map old 'biweekly' to 'weekly' with value 1 for safety, or reset to daily.
                    // Better: Map 'daily' -> {type: 'daily', value: 1}, 'weekly' -> {type: 'weekly', value: 1}, 'monthly' -> {type: 'monthly', value: 1}

                    return {
                        ...h,
                        frequency: { type, value }
                    };
                }
                return h;
            });
            setHabits(migratedHabits);
            setLoading(false);
        };
        fetchHabits();
    }, []);

    const addHabit = (name: string, description?: string, color?: string, frequency: { type: 'daily' | 'weekly' | 'monthly', value: number } = { type: 'daily', value: 1 }) => {
        const newHabit: Habit = {
            id: Date.now().toString(),
            name,
            description,
            color: color || '#4F46E5', // Default Indigo
            frequency,
            createdAt: new Date().toISOString(),
            completedDates: [],
        };
        setHabits((prev) => [...prev, newHabit]);
    };

    const toggleHabitCompletion = (id: string, date: string) => {
        setHabits((prev) =>
            prev.map((habit) => {
                if (habit.id === id) {
                    const isCompleted = habit.completedDates.includes(date);
                    const newCompletedDates = isCompleted
                        ? habit.completedDates.filter((d) => d !== date)
                        : [...habit.completedDates, date];
                    return { ...habit, completedDates: newCompletedDates };
                }
                return habit;
            })
        );
    };

    const updateHabit = (id: string, updates: Partial<Omit<Habit, 'id' | 'createdAt' | 'completedDates'>>) => {
        setHabits((prev) =>
            prev.map((habit) => {
                if (habit.id === id) {
                    return { ...habit, ...updates };
                }
                return habit;
            })
        );
    };

    const deleteHabit = (id: string) => {
        setHabits((prev) => prev.filter((habit) => habit.id !== id));
    };

    return (
        <HabitContext.Provider value={{ habits, addHabit, updateHabit, toggleHabitCompletion, deleteHabit, loading }}>
            {children}
        </HabitContext.Provider>
    );
};

export const useHabits = () => {
    const context = useContext(HabitContext);
    if (!context) {
        throw new Error('useHabits must be used within a HabitProvider');
    }
    return context;
};
