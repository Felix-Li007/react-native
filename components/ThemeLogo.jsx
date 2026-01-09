import { StyleSheet, useColorScheme, Image } from 'react-native'
import React from 'react'
import DarkLogo from '../assets/favicon.png'
import LightLogo from '../assets/icon.png'

const ThemeLogo = ({ ...props }) => {
    const colorScheme = useColorScheme();
    console.log("Current color scheme:", colorScheme);
    const Logo = colorScheme === 'dark' ? DarkLogo : LightLogo;
    return (
        <Image source={Logo} {...props} />
    )
}

export default ThemeLogo

const styles = StyleSheet.create({})