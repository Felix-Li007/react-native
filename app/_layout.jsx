import { StyleSheet, Text, View, useColorScheme } from 'react-native'
import React from 'react'
import { Slot, Stack } from 'expo-router'
import { COLORS } from '../constants/Colors'
import { StatusBar } from 'expo-status-bar'
import { UserProvider } from '../contexts/UserContext'

const RootLayout = () => {
    const colorScheme = useColorScheme(); // 'light' or 'dark'
    console.log('Current color scheme:', colorScheme);
    const theme = COLORS[colorScheme] || COLORS.light;
    return (
        <UserProvider>
            <Stack screenOptions={{ headerShown: false, headerStyle: { backgroundColor: theme.background }, headerTintColor: colorScheme === 'dark' ? '#fff' : '#000' }}>
                <Stack.Screen name="index" options={{ title: 'Home' }} />
                <Stack.Screen name="(auth)" options={{ title: "Login", headerShown: false }} />
                {/* <Stack.Screen name="(dashboard)" options={{ title: "Dashboard", headerShown: false }} /> */}
            </Stack >
        </UserProvider>
    )
}

export default RootLayout

const styles = StyleSheet.create({})