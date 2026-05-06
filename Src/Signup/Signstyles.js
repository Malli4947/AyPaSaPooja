import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import colors from '../Themes/Colors'
import { rHeight,rWidth } from '../Themes/pixals';
import fonts from '../Themes/Fonts';
import { flexVaraiables } from '../Themes/FlexVariables';
// import { Colors } from 'react-native/Libraries/NewAppScreen';


const Signstyles = StyleSheet.create({
    main_Container: {
        flex: 1,
        backgroundColor: colors.WHITE,
    },
    header:{
marginTop:rHeight(30),
flexDirection:flexVaraiables.ROW,
backgroundColor: colors.BUTTON_COLOR,
  padding: rHeight(18),
  flexDirection: flexVaraiables.ROW,
  alignItems:flexVaraiables.CENTER

    },
  
    title: {
        
      marginLeft:rWidth(100),
        fontSize: 24,
       fontFamily:fonts.Font_500,
        color: colors.WHITE,
      
    },
    name:{
        color:colors.TEXT_COLOR,
        // marginLeft: rWidth(25),
        fontSize: rWidth(14),
        fontFamily:fonts.Font_600,
        marginTop: rWidth(11),
    },
    input:{
        borderWidth: 1,
        width:'100%',
        paddingVertical:10,
        // height: rHeight(56),
        borderRadius: 14,
        paddingLeft: rWidth(16),
        borderColor: colors.BORDER_COLOR,
        color: colors.BLACK,
        fontSize: rWidth(16),
        fontFamily: fonts.Font_400,
      
        marginTop: rHeight(10)
    },
     countryCode: {
    fontSize: 16,
    color: '#333',
    marginLeft: 30,
    position:'absolute',
    bottom: rHeight(15)
  },
    error: {
        color: colors.Red,
        marginTop:rHeight(5),
        // marginLeft:rWidth(25),
      },
    account:{
        fontSize: rWidth(14),
        fontWeight: fonts.Font_500,
        color: colors.BORDER_COLOR,
    },
    sign:{
        fontSize: rWidth(14),
        fontWeight: fonts.Font_500,
        color: colors.TEXT_COLOR,
        marginLeft: rWidth(5)
    },
//     container: {
//   alignItems: 'center',
//   padding: 15,
//   backgroundColor: '#ffffff',
// },
    orContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
      },
      line: {
        flex: 1,
        height: 1,
        backgroundColor: '#ccc',
        // shadowOpacity:0
      
      },
      orText: {
        marginHorizontal: 10,
        color: '#888',
        fontWeight: 'bold',
      },
      iconContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
      },
      iconWrapper: {
        paddingVertical: 8, 
        paddingHorizontal:30,
        borderRadius: 15,
        borderWidth: 1,
        borderColor: '#ccc',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
      },
      icon: {
        width: 30,
        height: 30,
        resizeMode: 'contain',
      },
      register:{
        textAlign: 'center',
        color: '#858585',
        fontFamily: fonts.Font_400,
        fontSize: rWidth(14),
      },


})

export default Signstyles