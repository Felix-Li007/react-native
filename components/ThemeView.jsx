import { StyleSheet, useColorScheme, View } from 'react-native'
import React from 'react'
import { COLORS } from '../constants/Colors'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

const ThemeView = ({ style, safe = false, ...props }) => {
    const colorScheme = useColorScheme();
    const theme = COLORS[colorScheme] || COLORS.light;

    if (!safe) {
        return (
            <View style={[{ backgroundColor: theme.background }, style]} {...props} />
        )
    }

    const insets = useSafeAreaInsets();
    return (
        <View style={[{
            backgroundColor: theme.background,
            paddingTop: insets.top,
            paddingBottom: insets.bottom,
            paddingLeft: insets.left,
            paddingRight: insets.right,
        }, style]} {...props} />
    )
}

export default ThemeView

const styles = StyleSheet.create({})