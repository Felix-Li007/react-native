import { StyleSheet, useColorScheme, View } from 'react-native'
import React from 'react'
import { COLORS } from '../constants/Colors'

const ThemeCard = ({ style, ...props }) => {
    const colorScheme = useColorScheme();
    const theme = COLORS[colorScheme] || COLORS.light;
    return (
        <View style={[{ backgroundColor: theme.uiBackground }, styles.card, style]} {...props} />
    )
}

export default ThemeCard
const styles = StyleSheet.create({
    card: {
        borderRadius: 5,
        padding: 20,
    }
})