import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ThemeView from '../../components/ThemeView'
import Spacer from '../../components/Spacer'
import ThemeText from '../../components/ThemeText'
import { Link } from 'expo-router'

const Login = () => {
    return (
        <ThemeView style={styles.container}>
            <Spacer />
            <ThemeText title={true} style={{ fontSize: 24, fontWeight: 'bold' }}>
                Login to Your Account
            </ThemeText>
            <Spacer height={20} />
            <Link href="/register" style={{ marginTop: 20, color: 'blue' }}>
                <ThemeText style={{ textAlign: 'center' }}>
                    Register Instead
                </ThemeText>
            </Link>
        </ThemeView>
    )
}

export default Login

const styles = StyleSheet.create({})