import {StyleSheet, Dimensions} from 'react-native';
import {flexVaraiables} from '../Themes/FlexVariables';
import {rWidth, rHeight} from '../Themes/pixals';
import colors from '../Themes/Colors';
import fonts from '../Themes/Fonts';
// import Password from '../Forgotpassword/Password';

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.WHITE,
  },
  password: {
    color: '#000',
    position: flexVaraiables.ABSOLUTE,
    right: 16,
    fontFamily: fonts.Font_400,
    fontSize: 14,
  },
  Image: {
    width: rWidth(160),
    height: rHeight(90),
    alignSelf: 'center',
  },
  title_container: {
    paddingVertical: rHeight(40),
    // marginTop: rHeight(10)
  },
  title: {
    color: colors.BLACK,
    fontFamily: fonts.Font_600,
    fontSize: rWidth(14),
    paddingHorizontal: rWidth(16),
    marginTop: rHeight(10),
  },
  input: {
    borderWidth: 1,
    borderRadius: rWidth(14),
    paddingHorizontal: rWidth(12),
    paddingVertical: rHeight(10),
    borderColor: colors.BORDER_COLOR,
    color: colors.BLACK,
    fontSize: rWidth(16),
    fontFamily: fonts.Font_400,
    marginTop: rHeight(10),
  },
  forgotText: {
    color: colors.PLACEHOLDER_COLOR,
    textAlign: 'right',
    /* Titles/7 - 14px */
    fontFamily: fonts.Font_700,
    fontSize: rWidth(14),
    top: rHeight(9),
  },
  button: {
    paddingTop: rHeight(16),
    paddingBottom: rHeight(16),
    backgroundColor: colors.BUTTON_COLOR,
    paddingLeft: rWidth(8),
    paddingRight: rWidth(8),
    borderRadius: 10,
    marginTop: rHeight(26),
    width: '90%',
    alignSelf: flexVaraiables.CENTER,
  },
  buttonText: {
    color: colors.WHITE,
    textAlign: flexVaraiables.CENTER,
    fontFamily: fonts.Font_700,
    fontSize: rWidth(16),
  },
  register: {
    textAlign: flexVaraiables.CENTER,
    color: colors.TEXT_COLOR,
    fontFamily: fonts.Font_500,
    fontSize: rWidth(14),
  },
  account: {
    fontSize: rWidth(14),
    fontFamily: fonts.Font_400,
    color: '#858585',
  },
  container: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#ffffff',
  },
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
    fontWeight: '400',
  },
  iconContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  iconWrapper: {
    paddingVertical: 8,
    paddingHorizontal: 30,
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
  guest: {
    color: colors.TEXT_COLOR,
    fontWeight: '400',
    fontSize: rWidth(14),
    textDecorationLine: 'underline',
  },
  guestContainer: {
    marginTop: rHeight(20),
    marginBottom: rHeight(20),
    alignSelf: 'center',
  },
  error: {
    color: colors.Red,
    marginTop: 5,
    marginLeft: rWidth(25),
  },
});

export default styles;
