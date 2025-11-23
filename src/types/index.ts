export interface Habit {
    id: string;
    name: string;
    description?: string;
    color?: string;
    frequency: {
        type: 'daily' | 'weekly' | 'monthly';
        value: number;
    };
    createdAt: string;
    completedDates: string[]; // ISO date strings (YYYY-MM-DD)
}

export type RootStackParamList = {
    Main: undefined; // Tab Navigator
    AddHabit: undefined;
    EditHabit: { habitId: string };
    DayDetail: { date: string };
    MonthDetail: { month: string }; // YYYY-MM format
    AllCompletions: undefined; // All time completions detail
};

export type TabParamList = {
    Today: undefined;
    Calendar: undefined;
    Stats: undefined;
};
