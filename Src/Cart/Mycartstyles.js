import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import colors from '../Themes/Colors'
import { rHeight, rWidth } from '../Themes/pixals'
import { flexVaraiables } from '../Themes/FlexVariables'
import fonts from '../Themes/Fonts'
const Mycartstyles = StyleSheet.create({
    Header: {
        backgroundColor: colors.BUTTON_COLOR,
        padding: rHeight(18),
        flexDirection: flexVaraiables.ROW,
      },
      arrow: {
        height: rHeight(24),
        width: rWidth(24),
        marginTop: rWidth(20),
      },
      Text: {
        fontSize: rWidth(16),
        fontFamily: fonts.Font_600,
        color: colors.WHITE,
        marginTop: rHeight(24),
        marginLeft: rWidth(10)
      },
})

export default Mycartstyles