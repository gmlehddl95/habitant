import React, { useMemo } from 'react';
import { View, Text } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { Habit } from '../../types';

interface MiniCalendarWidgetProps {
    habits: Habit[];
}

export const MiniCalendarWidget: React.FC<MiniCalendarWidgetProps> = ({ habits }) => {
    const markedDates = useMemo(() => {
        const marks: any = {};
        habits.forEach((habit) => {
            habit.completedDates.forEach((date: string) => {
                if (!marks[date]) {
                    marks[date] = { dots: [] };
                }
                if (marks[date].dots.length < 3) {
                    marks[date].dots.push({ key: habit.id, color: habit.color || '#4F46E5' });
                }
            });
        });
        return marks;
    }, [habits]);

    return (
        <View className="bg-gray-800 rounded-2xl p-4 mb-6 border border-gray-700 shadow-sm">
            <Text className="text-white font-bold text-lg mb-3">Weekly Overview</Text>
            <Calendar
                current={new Date().toISOString().split('T')[0]}
                hideExtraDays={true}
                disableMonthChange={true}
                firstDay={1}
                hideDayNames={false}
                showWeekNumbers={false}
                hideArrows={true}
                markingType={'multi-dot'}
                markedDates={markedDates}
                theme={{
                    backgroundColor: '#1F2937',
                    calendarBackground: '#1F2937',
                    textSectionTitleColor: '#9CA3AF',
                    selectedDayBackgroundColor: '#4F46E5',
                    selectedDayTextColor: '#ffffff',
                    todayTextColor: '#818CF8',
                    dayTextColor: '#E5E7EB',
                    textDisabledColor: '#4B5563',
                    dotColor: '#4F46E5',
                    selectedDotColor: '#ffffff',
                    monthTextColor: '#1F2937', // Hide month title by making it same color as bg
                    textMonthFontSize: 1, // Minimize size
                    textDayHeaderFontSize: 12,
                    textDayFontSize: 14,
                    'stylesheet.calendar.header': {
                        header: {
                            height: 0, // Hide header completely
                            opacity: 0,
                        }
                    }
                } as any}
                style={{
                    height: 200, // Limit height for widget feel
                }}
            />
        </View>
    );
};
