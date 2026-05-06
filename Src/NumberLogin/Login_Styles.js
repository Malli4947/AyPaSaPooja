import {View, Text, StyleSheet} from 'react-native';
import React from 'react';
import {flexVaraiables} from '../Themes/FlexVariables';
import {rHeight, rWidth} from '../Themes/pixals';
import fonts from '../Themes/Fonts';
import colors from '../Themes/Colors';
const Login_Styles = StyleSheet.create({
  con_1: {
    flexDirection: flexVaraiables.ROW,
    alignItems: flexVaraiables.CENTER,
    marginLeft: rWidth(16),
    // marginTop:
    //   Platform.OS === 'ios'
    //     ? statusBarHeight + rHeight(18)
    //     : statusBarHeight + rHeight(15),
  },
  txt: {
    color: '#fff',
    fontFamily: fonts.Font_600,
    fontSize: rWidth(16),
  },
  Header: {
    backgroundColor: colors.BUTTON_COLOR,
    padding: rHeight(30),
    marginTop:rHeight(10),
    flexDirection: 'row',
    borderBottomLeftRadius: rWidth(16),
    borderBottomRightRadius: rWidth(16),
  },
  header_Text_1: {
    color: colors.light_primary_text,
    fontFamily: fonts.Font_500,
    fontSize: rWidth(16),
    marginLeft: rWidth(5),
    bottom: rHeight(2),
  },
  header_Text_2: {
    color: colors.dark_primary_text,
  },
  con_2: {
    marginTop: rHeight(0),
    justifyContent: flexVaraiables.CENTER,
    alignItems: flexVaraiables.CENTER,
    // alignSelf: 'center'
  },
  number_Text_1: {
    // marginBottom: rHeight(50),
    color: '#1D2433',
    fontFamily: fonts.Font_700,
    fontSize: rWidth(28),
  },
  number_Text_2: {
    color: '#fff',
  },
  number_hint_1: {
    color: colors.light_disabled_text,
// marginTop: rHeight(80),
    fontFamily: fonts.Font_400,
    fontSize: rWidth(14),
    marginTop: rHeight(8),
    alignItems: 'center'
  },
  number_hint_2: {
    color: colors.dark_disabled_text,
  },
  Lcon_3: {
    width: '100%',
    backgroundColor: colors.light_con,
    marginTop: rHeight(22),
    paddingTop: rHeight(14),
    paddingBottom: rHeight(14),
    paddingRight: rWidth(16),
    paddingLeft: rWidth(16),
    borderBottomColor: colors.light_disabled_background,
    borderBottomWidth: rWidth(1),
  },
  Dcon_3: {
    backgroundColor: colors.dark_con,
  },
  con_3: {
    flexDirection: flexVaraiables.ROW,
    alignItems: flexVaraiables.CENTER,
  },
  country_Text_1: {
    fontFamily: fonts.Font_500,
    fontSize: rWidth(14),
    color: colors.light_primary_text,
    marginLeft: rWidth(10),
    bottom: rHeight(4.4),
  },
  country_Text_2: {
    color: colors.dark_primary_text,
  },
  Lcon_4: {
    width: '100%',
    backgroundColor: colors.light_con,
    paddingTop: rHeight(14),
    paddingBottom: rHeight(14),
    paddingRight: rWidth(16),
    paddingLeft: rWidth(16),
  },
  Dcon_4: {
    backgroundColor: colors.dark_con,
  },
  country_code_1: {
    color: colors.light_primary_text,

    fontFamily: fonts.Font_400,
    fontSize: rWidth(24),
  },
  country_code_2: {
    color: colors.dark_primary_text,
  },
  vertical_line_1: {
    height: rHeight(16),
    width: rWidth(2),
    backgroundColor: colors.light_disabled_background,
    marginHorizontal: rWidth(10),
    top: rHeight(3),
  },
  vertical_line_2: {
    backgroundColor: colors.dark_disabled_background,
  },
  text_Input_1: {
    height: rHeight(50),
    width: rWidth(283),
    fontFamily: fonts.Font_500,
    fontSize: rWidth(24),
    color: colors.light_primary_text,
    top: rHeight(2),
  },
  text_Input_2: {
    color: colors.dark_primary_text,
  },
  otp_Text_1: {
    color: colors.light_disabled_text,
    textAlign: flexVaraiables.CENTER,
    // position: flexVaraiables.ABSOLUTE,
    // bottom: 90,
    fontFamily: fonts.Font_400,
    fontSize: rWidth(12),
    alignSelf: flexVaraiables.CENTER,
    marginHorizontal: rWidth(15),
    
  },
  otp_Text_2: {
    color: colors.dark_disabled_text,
  },
  errorCon: {
    marginLeft: rWidth(16),
    marginTop: rHeight(8),
    flexDirection: flexVaraiables.ROW,
    alignItems: flexVaraiables.CENTER,
  },
  errorText: {
    color: '#E02D3C',

    fontFamily: fonts.Font_400,
    fontSize: rWidth(12),
    marginLeft: rWidth(5),
  },
  remove: {
    right: rWidth(25),
  },
  tabs_con: {
    alignItems: flexVaraiables.CENTER,
    paddingVertical: rHeight(10),
    alignItems: flexVaraiables.CENTER,
    backgroundColor: colors.light_disabled_background,
    borderRadius: 16,
  },
  tabs: {},
  tabs_text: {
    color: '#000',
    fontFamily: fonts.Font_600,
    fontSize: rWidth(12),
  },
  selectedTab: {
    backgroundColor: colors.primary_skyblue,
  },
  selectedTabText: {
    color: colors.white,
  },
  number_button_text: {
    color: colors.light_con,
    fontFamily: fonts.Font_500,
    fontSize: rWidth(16),
    marginLeft: rWidth(5),
  },
  number_button: {
    height: rHeight(52),
    width:'95%',
    marginLeft: rWidth(16),
    marginRight: rWidth(16),
    backgroundColor: colors.ORENGE,
  
    borderRadius: 99,
    justifyContent: flexVaraiables.CENTER,
    alignItems: flexVaraiables.CENTER,
    flexDirection: flexVaraiables.ROW,
  },
  
});

export default Login_Styles;
