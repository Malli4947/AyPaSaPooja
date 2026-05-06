import {Platform, StyleSheet} from 'react-native';
import { flexVaraiables } from '../Themes/FlexVariables';
import { rWidth,rHeight } from '../Themes/pixals';

import fonts from '../Themes/Fonts';

import colors from '../Themes/Colors';



const Styles = StyleSheet.create({
    
  avatarContainer: {
    backgroundColor: '#F0F5FF',
    // color: app_colors.primary_pink,
    borderColor: 'rgba(47, 111, 237, 0.15)',
    borderWidth: 1,
  },
  avatarText: {
    color:colors.BUTTON_COLOR,
    fontSize: rWidth(18),
    fontFamily: fonts.Font_700,
  },
  editIcon: {
    position: flexVaraiables.ABSOLUTE,
    bottom: rWidth(5),
    right: rWidth(5),
  },
  profileImage: {
    marginTop: rHeight(16),
    alignSelf: flexVaraiables.CENTER,
    flexDirection: flexVaraiables.ROW,
  },
  genderName:{
    fontFamily:fonts.Font_400,
fontSize: rHeight(16),
color:colors.BLACK,

  },
  modalCon: {
    flex: 1,
    backgroundColor: 'rgba(27, 31, 39, 0.50)',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(27, 31, 39, 0.1)',
  },
  modalClose: {
    position: flexVaraiables.ABSOLUTE,
    alignSelf: flexVaraiables.CENTER,
    bottom: rHeight(350),
    // height: rHeight(50),
    width: rHeight(50),
    borderRadius: 99,
    justifyContent: flexVaraiables.CENTER,
    alignItems: flexVaraiables.CENTER,
  },
  photoText:{
    fontFamily:fonts.Font_400,
fontSize:rWidth(16),
color:colors.BLACK,
marginLeft:rWidth(16),
  },
  modalView_1: {
    backgroundColor:colors.WHITE,
       position: flexVaraiables.ABSOLUTE,
       width: '100%',
       bottom: 0,
       borderTopLeftRadius: rWidth(16),
       borderTopRightRadius: rWidth(16),
    
       elevation: 1,
     },
     modal_view:{
      borderBottomColor:'#E1E6EF',
      width:`100%`,
      borderBottomWidth:1,
      
      flexDirection:flexVaraiables.ROW,
      paddingBottom:rHeight(16),
      paddingTop:rHeight(16),
      paddingLeft:rWidth(16),
      paddingRight:rHeight(16),
      alignItems:flexVaraiables.CENTER,
    },
    // headercon:{
    //   position:flexVaraiables.ABSOLUTE,
    //   right:40,
    // },
    // headerText: {
      
    //   color:colors.WHITE,
    //   fontFamily: fonts.Font_500,
    //   fontSize: rWidth(14),
     
    // },
})
export default Styles;