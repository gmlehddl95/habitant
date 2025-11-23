import React, { useMemo, useState } from 'react';
import { View, Text, SafeAreaView } from 'react-native';
import { CalendarList } from 'react-native-calendars';
import { useHabits } from '../context/HabitContext';
import { useNavigation } from '@react-navigation/native';
import { MonthlyStatsWidget } from '../components/widgets/MonthlyStatsWidget';

export const CalendarScreen = () => {
    const { habits } = useHabits();
    const [currentMonth, setCurrentMonth] = useState(new Date().toISOString().slice(0, 7));

    const markedDates = useMemo(() => {
        const marks: any = {};

        habits.forEach((habit) => {
            habit.completedDates.forEach((date) => {
                if (!marks[date]) {
                    marks[date] = { dots: [] };
                }
                // Limit dots to 6 (2 rows) to show more habits
                if (marks[date].dots.length < 6) {
                    marks[date].dots.push({ key: habit.id, color: habit.color || '#4F46E5' });
                }
            });
        });

        return marks;
    }, [habits]);

    const navigation = useNavigation<any>();

    return (
        <SafeAreaView className="flex-1 bg-gray-900">
            <View className="flex-1">
                <CalendarList
                    horizontal={true}
                    pagingEnabled={true}
                    pastScrollRange={24}
                    futureScrollRange={24}
                    markingType={'multi-dot'}
                    markedDates={markedDates}
                    onDayPress={(day: { dateString: any; }) => {
                        navigation.navigate('DayDetail', { date: day.dateString });
                    }}
                    onVisibleMonthsChange={(months) => {
                        if (months.length > 0) {
                            setCurrentMonth(months[0].dateString.slice(0, 7));
                        }
                    }}
                    theme={{
                        backgroundColor: '#111827',
                        calendarBackground: '#111827',
                        textSectionTitleColor: '#6B7280', // Softer gray for days
                        selectedDayBackgroundColor: '#6366F1', // Indigo-500
                        selectedDayTextColor: '#ffffff',
                        todayTextColor: '#818CF8', // Indigo-400
                        dayTextColor: '#E5E7EB', // Gray-200
                        textDisabledColor: '#374151', // Gray-700
                        dotColor: '#6366F1',
                        selectedDotColor: '#ffffff',
                        arrowColor: '#818CF8',
                        monthTextColor: '#F3F4F6', // Gray-100
                        indicatorColor: '#6366F1',
                        textDayFontWeight: '500',
                        textMonthFontWeight: 'bold',
                        textDayHeaderFontWeight: '600',
                        textDayFontSize: 16,
                        textMonthFontSize: 20,
                        textDayHeaderFontSize: 13,
                        'stylesheet.calendar.header': {
                            root: {
                                backgroundColor: '#111827',
                                paddingBottom: 20,
                                paddingTop: 10,
                            },
                            week: {
                                marginTop: 10,
                                flexDirection: 'row',
                                justifyContent: 'space-around',
                                paddingBottom: 10,
                                borderBottomWidth: 0, // Remove border for cleaner look
                            }
                        }
                    } as any}
                />
                <MonthlyStatsWidget habits={habits} currentMonth={currentMonth} />
            </View>
        </SafeAreaView>
    );
};
