import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { enableScreens } from 'react-native-screens';
import { HabitProvider } from './src/context/HabitContext';
import { HomeScreen } from './src/screens/HomeScreen';
import { AddHabitScreen } from './src/screens/AddHabitScreen';
import { EditHabitScreen } from './src/screens/EditHabitScreen';
import { DayDetailScreen } from './src/screens/DayDetailScreen';
import { MonthDetailScreen } from './src/screens/MonthDetailScreen';
import { AllCompletionsScreen } from './src/screens/AllCompletionsScreen';
import { CalendarScreen } from './src/screens/CalendarScreen';
import { StatsScreen } from './src/screens/StatsScreen';
import { RootStackParamList, TabParamList } from './src/types';
import { Home, Calendar as CalendarIcon, BarChart2 } from 'lucide-react-native';

// Enable native screen optimization
enableScreens();

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

function TabNavigator() {
    return (
        <Tab.Navigator
            screenOptions={{
                headerStyle: {
                    backgroundColor: '#1F2937',
                },
                headerTintColor: '#fff',
                tabBarStyle: {
                    backgroundColor: '#1F2937',
                    borderTopColor: '#374151',
                },
                tabBarActiveTintColor: '#818CF8',
                tabBarInactiveTintColor: '#9CA3AF',
                sceneStyle: {
                    backgroundColor: '#111827',
                }
            }}
        >
            <Tab.Screen
                name="Today"
                component={HomeScreen}
                options={{
                    tabBarLabel: 'Today',
                    tabBarIcon: ({ color, size }) => <Home color={color} size={size} />
                }}
            />
            <Tab.Screen
                name="Calendar"
                component={CalendarScreen}
                options={{
                    title: 'Calendar',
                    tabBarIcon: ({ color, size }) => <CalendarIcon color={color} size={size} />
                }}
            />
            <Tab.Screen
                name="Stats"
                component={StatsScreen}
                options={{
                    title: 'Stats',
                    tabBarIcon: ({ color, size }) => <BarChart2 color={color} size={size} />
                }}
            />
        </Tab.Navigator>
    );
}

export default function App() {
    const navTheme = {
        dark: true,
        colors: {
            primary: '#818CF8',
            background: '#111827',
            card: '#1F2937',
            text: '#FFFFFF',
            border: '#374151',
            notification: '#818CF8',
        },
        fonts: {
            regular: {
                fontFamily: 'System',
                fontWeight: '400' as const,
            },
            medium: {
                fontFamily: 'System',
                fontWeight: '500' as const,
            },
            bold: {
                fontFamily: 'System',
                fontWeight: '700' as const,
            },
            heavy: {
                fontFamily: 'System',
                fontWeight: '900' as const,
            },
        },
    };

    return (
        <HabitProvider>
            <SafeAreaProvider>
                <NavigationContainer theme={navTheme}>
                    <Stack.Navigator
                        screenOptions={{
                            headerStyle: {
                                backgroundColor: '#1F2937',
                            },
                            headerTintColor: '#fff',
                            headerTitleStyle: {
                                fontWeight: 'bold',
                            },
                            contentStyle: {
                                backgroundColor: '#111827',
                            },
                            animation: 'slide_from_right',
                        }}
                    >
                        <Stack.Screen
                            name="Main"
                            component={TabNavigator}
                            options={{ headerShown: false }}
                        />
                        <Stack.Screen
                            name="AddHabit"
                            component={AddHabitScreen}
                            options={{ title: 'New Habit' }}
                        />
                        <Stack.Screen
                            name="EditHabit"
                            component={EditHabitScreen}
                            options={{ title: 'Edit Habit' }}
                        />
                        <Stack.Screen
                            name="DayDetail"
                            component={DayDetailScreen}
                            options={{ headerShown: false }}
                        />
                        <Stack.Screen
                            name="MonthDetail"
                            component={MonthDetailScreen}
                            options={{ title: 'Monthly Details' }}
                        />
                        <Stack.Screen
                            name="AllCompletions"
                            component={AllCompletionsScreen}
                            options={{ title: 'All Completions' }}
                        />
                    </Stack.Navigator>
                </NavigationContainer>
            </SafeAreaProvider>
        </HabitProvider>
    );
}
