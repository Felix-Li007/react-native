import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import Logo from '../assets/icon.png'
import { Link } from 'expo-router'
import ThemeView from '../components/ThemeView'
import ThemeText from '../components/ThemeText'
import ThemeLogo from '../components/ThemeLogo'
import Spacer from '../components/Spacer'

const Home = () => {
  return (
    <ThemeView style={styles.container}>
      <ThemeLogo style={{ width: 100, height: 100 }} />
      <ThemeText style={[styles.title, { color: 'red' }]}>Home</ThemeText>
      <ThemeText style={{ margin: 10 }}>Welcome to the Home Screen!</ThemeText>
      <Spacer height={20} />
      <Link href="/login" style={{ marginTop: 20, color: 'blue' }}>
        <ThemeText>Login Page</ThemeText>
      </Link>
      <Link href="/register" style={{ marginTop: 20, color: 'blue' }}>
        <ThemeText>Register Page</ThemeText>
      </Link>
      <Link href="/profile" style={{ marginTop: 20, color: 'blue' }}>
        <ThemeText>Profile Page</ThemeText>
      </Link>
    </ThemeView>
  )
}

export default Home

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  }
})