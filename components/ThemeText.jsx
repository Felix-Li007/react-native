import { StyleSheet, useColorScheme, Text } from 'react-native'
import React from 'react'
import { COLORS } from '../constants/Colors'

const ThemeText = ({ style, title = false, ...props }) => {
    const colorScheme = useColorScheme();
    const theme = COLORS[colorScheme] || COLORS.light;
    const textColor = title ? theme.title : theme.text;
    return (
        <Text style={[{ color: textColor }, style]} {...props} />
    )
}

export default ThemeText