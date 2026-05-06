import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { rWidth, rHeight } from '../Themes/pixals'
import colors from '../Themes/Colors'

const Splashstyles = StyleSheet.create({
    container:{
        flex: 1,
        // backgroundColor: '#EDB985',
    },
    Image:{
        width:rWidth(300),
        height: rHeight(250),
        alignSelf: 'center',
        // justifyContent: 'center'
        marginTop: rHeight(280)
    },
})

export default Splashstyles