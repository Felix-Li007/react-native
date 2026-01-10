import { StyleSheet, Text, View } from 'react-native'
import React, { Component } from 'react'
import ThemeView from '../../components/ThemeView'
import ThemeText from '../../components/ThemeText'

const Books = () => {
    return (
        <ThemeView style={styles.container} safe={true}>
            <ThemeText>Books</ThemeText>
        </ThemeView>
    )
}

export default Books
const styles = StyleSheet.create({
    container: {
        flex: 1,
        // justifyContent: 'center',
        alignItems: 'center',
    }
})