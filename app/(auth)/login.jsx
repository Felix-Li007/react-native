import { StyleSheet, Text, View, TextInput, TouchableWithoutFeedback, Keyboard } from 'react-native'
import { React, useState } from 'react'
import ThemeView from '../../components/ThemeView'
import Spacer from '../../components/Spacer'
import ThemeText from '../../components/ThemeText'
import ThemeButton from '../../components/ThemeButton'
import ThemeTextInput from '../../components/ThemeTextInput'
import { useUser } from '../../hooks/useUser'
import { Link } from 'expo-router'


const Login = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const { user, login } = useUser()

    const handleSubmit = async () => {
        // Handle login logic here
        console.log('Current User:', user)
        console.log('Email:', email)
        console.log('Password:', password)
        try {
            await login(email, password)
        } catch (error) {
            console.error('Login failed:', error)
        }

    }
    return (
        <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
            <ThemeView style={styles.container}>
                <Spacer />
                <ThemeText
                    title={true}
                    style={{ fontSize: 24, fontWeight: 'bold' }}
                >
                    Login to Your Account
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
                    <Text style={{ color: '#fff', fontSize: 16 }}>Login</Text>
                </ThemeButton>
                <Spacer height={20} />
                <Link href="/register" style={{ marginTop: 20, color: 'blue' }}>
                    <ThemeText style={{ textAlign: 'center' }}>
                        Register Instead
                    </ThemeText>
                </Link>
            </ThemeView>
        </TouchableWithoutFeedback>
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