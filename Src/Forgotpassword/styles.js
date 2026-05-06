import {StyleSheet, Dimensions} from 'react-native';
import {flexVaraiables} from '../Themes/FlexVariables';
import {rWidth, rHeight} from '../Themes/pixals';
import colors from '../Themes/Colors';
import fonts from '../Themes/Fonts';

const styles = StyleSheet.create({
    main_Container:{
            flex: 1,
            backgroundColor: colors.WHITE,
            // padding: flexVaraiables.baseSpace,
    },
    icons:{
        color: colors.BLACK,
        marginTop:55,
        marginLeft:20
    },
    header:{
        flexDirection:'row',
        // bottom:10
        // marginTop:50
    },
    title:{
        marginTop:rWidth(60),
        alignSelf:'center',
        marginLeft:rWidth(80),
        fontSize:rWidth(20),
        fontWeight:fonts.FONT_700,
        color: colors.BLACK,
    },
    image:{
        height:rHeight(250),
        width:rWidth(250),
        alignSelf:'center',
        marginTop:rWidth(90),
    },
    text:{
        fontSize:rWidth(26),
        fontWeight:fonts. Font_700,
        color: colors.BLACK,
        marginTop:rWidth(50),
        // marginLeft:rWidth(60),
        textAlign:'center'
    },
    text1:{
        fontSize:rWidth(14),
        fontWeight:fonts.Font_700,
        color: colors.TEXT_COLOR,
        marginTop:rWidth(30),
        textAlign:'center',
        // width:rWidth(250),
        // textAlign:'center'
    },
    text2:{
        fontSize:rWidth(16),
        fontWeight:fonts.Font_700,
        color: colors.TEXT_COLOR,
        marginTop:rWidth(30),
        marginLeft:rWidth(20),
    },
    input:{
        borderWidth: 1,
        width: rWidth(340),
        height: rHeight(56),
        borderRadius: 14,
        paddingLeft: rWidth(12),
        borderColor: colors.BORDER_COLOR,
        color: colors.BLACK,
        fontSize: rWidth(16),
        fontFamily: fonts.Font_500,
        marginHorizontal: rWidth(25),
        marginTop: rHeight(10)
    },
    error: {
        color: colors.Red,
        marginTop: 5,
        marginLeft:rWidth(25),
      },
    button:{
        backgroundColor: colors.BUTTON_COLOR,
        width: rWidth(350),
        height: rHeight(56),
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: rHeight(40),
        marginHorizontal: rHeight(20),
      },
      buttonText:{
        color: colors.WHITE,
        fontWeight: fonts.Font_700,
        fontSize: rWidth(18),
      },
    
});

export default styles;