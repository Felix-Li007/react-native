import { StyleSheet, useColorScheme, View } from 'react-native'
import React from 'react'
import { COLORS } from '../constants/Colors'

const ThemeView = ({ style, ...props }) => {
    const colorScheme = useColorScheme();
    const theme = COLORS[colorScheme] || COLORS.light;
    return (
        <View style={[{ backgroundColor: theme.background }, style]} {...props} />
    )
}

export default ThemeView

const styles = StyleSheet.create({})