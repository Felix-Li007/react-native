import { StyleSheet, Text, View, useColorScheme } from 'react-native'
import React from 'react'
import { Slot, Stack } from 'expo-router'
import { COLORS } from '../constants/Colors'
import { StatusBar } from 'expo-status-bar'

const RootLayout = () => {
    const colorScheme = useColorScheme(); // 'light' or 'dark'
    console.log('Current color scheme:', colorScheme);
    const theme = COLORS[colorScheme] || COLORS.light;
    return (
        <>
            <StatusBar value="auto" />
            <Stack screenOptions={{ headerStyle: { backgroundColor: theme.background }, headerTintColor: colorScheme === 'dark' ? '#fff' : '#000' }}>
                <Stack.Screen name="index" options={{ title: 'Home' }} />
                <Stack.Screen name="about" options={{ title: 'About' }} />
                {/* <Stack.Screen name="(auth)" options={{ headerShown: false }} /> */}
                <Stack.Screen name="contact" options={{ title: 'Contact' }} />
            </Stack>
        </>
    )
}

export default RootLayout

const styles = StyleSheet.create({})