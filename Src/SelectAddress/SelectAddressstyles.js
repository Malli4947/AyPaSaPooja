import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import colors from '../Themes/Colors';
import { rWidth, rHeight } from '../Themes/pixals';
import { flexVaraiables } from '../Themes/FlexVariables';
import fonts from '../Themes/Fonts';

const SelectAddressstyles = StyleSheet.create({
    Header: {
      backgroundColor: colors.BUTTON_COLOR,
      padding: rHeight(30),
      marginTop:rHeight(10),
      flexDirection: 'row',
      borderBottomLeftRadius: rWidth(16),
      borderBottomRightRadius: rWidth(16),
        
      },
      arrow: {
        height: rHeight(30),
        width: rWidth(30),
        marginTop: rWidth(20),
      },
      Text: {
        fontSize: rWidth(16),
        fontFamily: fonts.Font_600,
        color: colors.WHITE,
        marginTop: rHeight(24),
        marginLeft: rWidth(10),
      
      },
      addaddress:{
        borderColor: colors.BORDER_COLOR,
        borderWidth: 1,
        borderRadius: rWidth(12),
        marginTop: rHeight(20),
        marginHorizontal: rWidth(15),        
        width: rWidth(360),
        backgroundColor:colors.WHITE,
        flexDirection: flexVaraiables.ROW
      },
      add:{
        height: rHeight(24),
        width: rWidth(24),
      },
      right:{
        height: rHeight(20),
        width: rWidth(20),
        color: colors.GREY_APP,

      },
      address:{
        fontFamily:fonts.Font_600,
        fontSize:rWidth(16),
        color: colors.BUTTON_COLOR,
        paddingLeft: rWidth(10)
      },
      savedcontainer:{
        marginTop: rHeight(10),
        backgroundColor: colors.WHITE,
        padding: rWidth(16),
    
      },
      saved:{
        fontFamily: fonts.Font_600,
        fontSize: rWidth(16),
        color: colors.BLACK
      },
      cardaddress:{
        marginTop: rHeight(10),
        borderColor: colors.BORDER_COLOR,
        borderWidth: 1,
        borderRadius: rWidth(16),
      },
      home:{
        fontFamily: fonts.Font_400,
        fontSize: rWidth(12),
        backgroundColor: '#E1E6EF',
        borderRadius: rWidth(10),
        width: rWidth(60),
        height: rHeight(30),
        paddingTop: rHeight(7),
        paddingLeft: rWidth(12),
        marginTop: rHeight(8),
        color:colors.BUTTON_COLOR
      },
      more: {
        backgroundColor: '#E1E6EF',
        borderRadius: rWidth(99),
        position:'absolute',
        right: rWidth(0),
        top: rHeight(8),
        height: rHeight(16),
        width: rWidth(16),
        marginTop: rHeight(6),
        padding: rWidth(12),
        color: colors.PLACEHOLDER_COLOR
      },
      namecontainer:{
        flexDirection: flexVaraiables.ROW,
        alignItems:flexVaraiables.CENTER,
        padding: rWidth(12),
      },
      peter:{
        fontFamily: fonts.Font_600,
        fontSize: rWidth(14),
        color: colors.BLACK,
      },
      number:{
        fontFamily: fonts.Font_400,
        fontSize: rWidth(14),
        color: colors.BLACK,
        marginLeft: rWidth(25),        
      },
      goldentext:{
        fontFamily:fonts.Font_400,
        fontSize: rWidth(14),
        color: colors.BLACK,
        padding: rWidth(14),
        width: `100%`,
        height: 'auto'
      }
})

export default SelectAddressstyles