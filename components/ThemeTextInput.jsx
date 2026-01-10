import { StyleSheet, TextInput, View, useColorScheme } from 'react-native'
import React from 'react'
import { COLORS } from '../constants/Colors';

const ThemeTextInput = ({ style, ...props }) => {
    const colorScheme = useColorScheme();
    const theme = COLORS[colorScheme] || COLORS.light;
    return (
        <TextInput style={[
            {
                backgroundColor: theme.uiBackground,
                color: theme.text,
                padding: 10,
                borderRadius: 5
            },
            style
        ]} {...props}
        />
    )
}

export default ThemeTextInput

const styles = StyleSheet.create({})