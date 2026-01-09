import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'

const About = () => {
  return (
    <View>
          <Text>About</Text>
        <Link href="/" style={{ marginTop: 20, color: 'blue' }}>Back Home</Link>
    </View>
  )
}

export default About

const styles = StyleSheet.create({

})