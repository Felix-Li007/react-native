import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ThemeView from '../../components/ThemeView'
import Spacer from '../../components/Spacer'
import ThemeText from '../../components/ThemeText'
import ThemeButton from '../../components/ThemeButton'
import { Link } from 'expo-router'
import { COLORS } from '../../constants/Colors'

const Login = () => {
    const handleSubmit = () => {
        // Handle login logic here
        console.log('Login button pressed');
    }
    return (
        <ThemeView style={styles.container}>
            <Spacer />
            <ThemeText title={true} style={{ fontSize: 24, fontWeight: 'bold' }}>
                Login to Your Account
            </ThemeText>
            <ThemeButton onPress={handleSubmit}>
                <Text style={{ color: '#fff', fontSize: 16 }}>Login</Text>
            </ThemeButton>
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

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    }
})