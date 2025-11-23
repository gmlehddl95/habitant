import { Habit } from '../types';

export const calculateHabitStats = (habit: Habit, range: 'day' | 'week' | 'month', date?: string) => {
    const now = date ? new Date(date) : new Date();
    const frequency = habit.frequency || { type: 'daily', value: 1 };

    let target = 0;
    let completions = 0;

    if (range === 'month') {
        const year = now.getFullYear();
        const month = now.getMonth();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const monthPrefix = now.toISOString().slice(0, 7); // YYYY-MM

        completions = habit.completedDates.filter(d => d.startsWith(monthPrefix)).length;

        if (frequency.type === 'daily') {
            target = daysInMonth;
        } else if (frequency.type === 'weekly') {
            // Approximation: 4.3 weeks in a month
            target = Math.round(frequency.value * 4.3);
        } else if (frequency.type === 'monthly') {
            target = frequency.value;
        }
    } else if (range === 'day') {
        // For daily stats, we usually just check if done today.
        // But for "Rate", we might want to look at the overall trend?
        // For now, let's keep it simple: 1 if done, 0 if not.
        // But wait, if it's a weekly habit, "Today" might not be required.
        // This is tricky for "Today's Rate". 
        // Let's stick to the requested "Monthly Rate" logic for now.
    }

    // Ensure target is at least 1 to avoid division by zero
    target = Math.max(target, 1);

    // Cap rate at 100% for visualization, but return raw counts too
    const rate = Math.min(Math.round((completions / target) * 100), 100);

    return {
        completions,
        target,
        rate
    };
};

export const calculateOverallMonthlyRate = (habits: Habit[], currentMonth?: string) => {
    let totalRateSum = 0;
    let activeHabitsCount = 0;

    habits.forEach(habit => {
        const stats = calculateHabitStats(habit, 'month', currentMonth);
        totalRateSum += stats.rate;
        activeHabitsCount++;
    });

    return activeHabitsCount > 0 ? Math.round(totalRateSum / activeHabitsCount) : 0;
};
