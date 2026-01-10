import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ThemeView from '../../components/ThemeView'
import Spacer from '../../components/Spacer'
import ThemeText from '../../components/ThemeText'
import { Link } from 'expo-router'
import ThemeButton from '../../components/ThemeButton'

const Register = () => {
    const handleSubmit = () => {
        // Handle login logic here
        console.log('Login button pressed');
    }
    return (
        <ThemeView style={styles.container}>
            <Spacer />
            <ThemeText title={true} style={{ fontSize: 24, fontWeight: 'bold' }}>
                Register a New Account
            </ThemeText>
            <ThemeButton onPress={handleSubmit}>
                <Text style={{ color: '#fff', fontSize: 16 }}>Register</Text>
            </ThemeButton>
            <Spacer height={20} />
            <Link href="/login" style={{ marginTop: 20, color: 'blue' }}>
                <ThemeText style={{ textAlign: 'center' }}>
                    Login Instead
                </ThemeText>
            </Link>
        </ThemeView>
    )
}

export default Register

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    }
})