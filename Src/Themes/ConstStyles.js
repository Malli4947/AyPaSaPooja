import {StyleSheet, Dimensions} from 'react-native';
import colors from '../Themes/Colors';
import {flexVaraiables} from '../Themes/FlexVariables';
import fonts from '../Themes/Fonts';
import {rHeight, rWidth} from './pixals';

const constStyles = StyleSheet.create({
  main_container: {
    flex: 1,
    backgroundColor: colors.BACK_GROUND,
    // height:'100%'
  },
  border_View: {
    width: rWidth(100),
    height: rHeight(8),
    backgroundColor: '#F0F5FA',
  },
  Primary_button:{
    backgroundColor: colors.BUTTON_COLOR,
    width: rWidth(350),
    height: rHeight(56),
    borderRadius: rWidth(10),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: rHeight(30),
    marginHorizontal: rHeight(20),
  },
  Primary_buttonText:{
    color: colors.WHITE,
    fontFamily: fonts.Font_700,
    fontSize: rWidth(18),
  },
  secondary_button:{
    borderWidth: 1,
    borderColor: colors.BUTTON_COLOR,
    borderRadius: rWidth(10),
  },
  secondary_buttontext:{
    fontSize: rWidth(12),
    padding:rWidth(8),
    color: colors.BUTTON_COLOR,
    fontFamily: fonts.Font_700,
    justifyContent:'center'
  },
  button: {
    height: rHeight(52),
    width:'90%',
    marginLeft: rWidth(16),
    marginRight: rWidth(16),
    backgroundColor: colors.ORENGE,
  marginTop:rHeight(70),
    borderRadius: 99,
    justifyContent: flexVaraiables.CENTER,
    alignItems: flexVaraiables.CENTER,
    flexDirection: flexVaraiables.ROW,
  },
});

export default constStyles;
