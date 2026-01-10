import { Stack, Tabs } from 'expo-router'
import { useColorScheme } from 'react-native'
import { StatusBar } from 'expo-status-bar'
import { Ionicons } from '@expo/vector-icons';

const DashboardLayout = () => {
    const colorScheme = useColorScheme(); // 'light' or 'dark'
    const theme = colorScheme === 'dark' ? 'dark' : 'light';
    return (
        <Tabs screenOptions={{
            headerShown: false, tabBarStyle: { backgroundColor: theme.navBackground, padding: 10, height: 90 }, tabBarActiveTintColor: theme.iconColorActive, tabBarInactiveTintColor: theme.iconColor
        }}>
            <Tabs.Screen name="profile" options={{
                title: 'Profile', tabBarIcon: ({ focused }) => (
                    <Ionicons name={focused ? "person-circle" : "person-circle-outline"} size={24} color={focused ? theme.iconColorActive : theme.iconColor} />
                )
            }} />
            <Tabs.Screen name="books" options={{
                title: 'Books', tabBarIcon: ({ focused }) => (
                    <Ionicons name={focused ? "book" : "book-outline"} size={24} color={focused ? theme.iconColorActive : theme.iconColor} />
                )
            }} />
            <Tabs.Screen name="create" options={{
                title: 'Create',
                tabBarIcon: ({ focused }) => (
                    <Ionicons
                        name={focused ? "add-circle" : "add-circle-outline"}
                        size={24}
                        color={focused ? theme.iconColorActive : theme.iconColor}
                    />
                )
            }} />
        </Tabs>
    )
}

export default DashboardLayout
