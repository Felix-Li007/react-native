import { StyleSheet, Text, View } from 'react-native'
import { React, useState } from 'react'
import ThemeView from '../../components/ThemeView'
import Spacer from '../../components/Spacer'
import ThemeText from '../../components/ThemeText'
import { Link } from 'expo-router'
import ThemeButton from '../../components/ThemeButton'
import ThemeTextInput from '../../components/ThemeTextInput'
import { useUser } from '../../hooks/useUser'

const Register = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const { user, register } = useUser()
    const handleSubmit = async () => {
        // Handle login logic here
        console.log('Register button pressed');
        try {
            await register(email, password);
        } catch (error) {
            console.error('Registration failed:', error);
        }
    }
    return (
        <ThemeView style={styles.container}>
            <Spacer />
            <ThemeText title={true} style={{ fontSize: 24, fontWeight: 'bold' }}>
                Register a New Account
            </ThemeText>
            <ThemeTextInput
                placeholder="Email"
                keyboardType="email-address"
                style={{ width: '80%', marginBottom: 10 }}
                onChangeText={setEmail}
                value={email}
            />
            <ThemeTextInput
                placeholder="Password"
                secureTextEntry={true}
                style={{ width: '80%', marginBottom: 10 }}
                onChangeText={setPassword}
                value={password}
            />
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