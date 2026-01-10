import { StyleSheet, Text, Pressable } from 'react-native'
import React from 'react'
import { COLORS } from '../constants/Colors'

const ThemeButton = ({ style, ...props }) => {
    return (
        <Pressable style={({ pressed }) => [styles.button, pressed && styles.pressed]} {...props} />
    )
}

export default ThemeButton

const styles = StyleSheet.create({
    button: {
        backgroundColor: COLORS.primary,
        padding: 10,
        borderRadius: 5
    },
    pressed: {
        opacity: 0.8
    }
})