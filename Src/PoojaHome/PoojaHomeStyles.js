import {StyleSheet} from 'react-native';
import {rWidth, rHeight} from '../Themes/pixals';
import fonts from '../Themes/Fonts';
import colors from '../Themes/Colors';
import { flexVaraiables } from '../Themes/FlexVariables';

const PoojaHomeStyles = StyleSheet.create({
  header: {
    backgroundColor: '#F77C00',

    padding: 20,
    marginTop: rHeight(30),
    borderBottomRightRadius: 25,
    borderBottomLeftRadius: 25,
  },
  image_con:{
width:rWidth(60),
borderRadius:50,
height:rHeight(50),
borderColor:'#fff',
// borderWidth:1,
alignItems:flexVaraiables.CENTER,
justifyContent:flexVaraiables.CENTER
  },
  profile: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  img: {
    height: rHeight(50),
    width: rWidth(50), 
    borderRadius:100
  },
  profileText: {
    marginLeft: rWidth(5),
  },
  text1: {
    fontSize: rWidth(14),
    color: colors.WHITE,

    fontFamily: fonts.Font_500,
  },
  text2: {
    fontSize: rWidth(14),
    color: colors.WHITE,

    fontFamily: fonts.Font_500,
  },

  search: {
    marginTop: rHeight(20),
    backgroundColor: colors.WHITE,
    borderRadius: rWidth(12),
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: rWidth(16),
    width: rWidth(355),
  },

  scrollContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',

    // backgroundColor:'#fff',
  },
  cont: {
    flex: 1,
    margin: rWidth(10),
  },

  innerContainer: {
    marginTop: rHeight(10),
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ddd',
    overflow: 'hidden',
    // padding:20
  },
  image: {
    // padding:20,
    width: rWidth(259),
    height: rHeight(200),
    alignItems: 'stretch',
    // borderTopLeftRadius: 20,
    // borderTopRightRadius: 20,
  },
  data: {
    fontSize: rHeight(16),
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: fonts.Font_500,
    color: '#050505',
    paddingVertical: rHeight(20),
  },
});

export default PoojaHomeStyles;
