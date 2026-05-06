import {StyleSheet} from 'react-native';
import {rWidth, rHeight} from '../Themes/pixals';
import fonts from '../Themes/Fonts';
import colors from '../Themes/Colors';
import {flexVaraiables} from '../Themes/FlexVariables';
const ProfileStyles = StyleSheet.create({
  container: {
    // padding: 16,
  },
  header: {
    backgroundColor: '#F77C00',
    // borderRadius: rWidth(20),
    padding: rHeight(30),
    marginTop: rHeight(20),
    borderBottomRightRadius: 25,
    borderBottomLeftRadius: 25,
  },
  profile: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  image: {
    height: rHeight(60),
    width: rWidth(60),
    // padding: rHeight(26),
    marginRight: rWidth(16),
    borderRadius: 99,
  },
  profileText: {
    marginLeft: rWidth(5),
  },
  text1: {
    fontSize: rWidth(17),
    color: colors.WHITE,
    // fontWeight: ,
    fontFamily: fonts.Font_600,
  },
  text2: {
    fontSize: rWidth(14),
    color: colors.WHITE,
    // fontWeight: '700',
    fontFamily: fonts.Font_400,
  },
  accountTxt: {
    fontFamily: fonts.Font_700,
    fontSize: rWidth(16),
    color: '#3E3734',
  },
  main: {
    padding: 16,
    backgroundColor: '#FFF',
    // borderRadiusTop: 16,
  },
  orderTxt: {
    fontFamily: fonts.Font_400,
    fontSize: rWidth(14),
    color: '#3E3734',
  },
  sub: {
    borderBottomWidth: 1,
    borderBlockColor: '#EBEBEB',
    paddingBottom: rHeight(13),
    paddingTop: rHeight(13),
  },
  img: {
    width: rWidth(18),
    height: rHeight(18),
    // marginRight: rWidth(16),
  },
  imgs: {
    flexDirection: flexVaraiables.ROW,
    alignItems: 'center',
  },
  right: {
    height: rHeight(30),
    width: rWidth(30),
    color: colors.GREY_APP,
  },
});
export default ProfileStyles;
