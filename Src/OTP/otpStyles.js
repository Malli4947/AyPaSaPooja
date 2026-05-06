import {View, Text, StyleSheet} from 'react-native';
import React from 'react';
import colors from '../Themes/Colors';
import {rHeight, rWidth} from '../Themes/pixals';
import fonts from '../Themes/Fonts';
import {flexVaraiables} from '../Themes/FlexVariables';
import { color } from '@rneui/themed/dist/config';
const otpStyles = StyleSheet.create({
  edit_number: {
    color: colors.ORENGE,
    
    width:'70%',
    fontFamily: fonts.Font_500,
    fontSize: rWidth(16),
    marginTop: rHeight(10),
    textAlign: 'center',
  },
  inputs_con: {
    flexDirection: flexVaraiables.ROW,
    alignItems: flexVaraiables.CENTER,
    justifyContent: flexVaraiables.CENTER,
    marginTop: rHeight(30),
  },
  loginInputsOTP: {
    flexDirection: flexVaraiables.ROW,
    justifyContent: flexVaraiables.SPACEAROUND,
    marginTop: rHeight(32),
    width: rWidth(361),
    marginLeft: rWidth(16),
   
  },
  errorText: {
    color: '#FF0000',
    fontFamily: fonts.Font_500,
    fontSize: rWidth(14),
   
  },
  otpView: {
    width: rWidth(54),
    height: rHeight(60),
    borderWidth: 1,
    borderColor: colors.BORDER_COLOR,
    borderRadius: 16,
    color: colors.BLACK,
    fontFamily: fonts.Font_400,
    fontSize: rWidth(28),
    textAlign: flexVaraiables.CENTER,
  },
  text_input: {
    width: rWidth(52),
    height: rHeight(60),
    borderWidth: 1,
    borderColor: colors.light_disabled_background,
    borderRadius: 20,
    color: colors.light_primary_text,
    fontFamily: fonts.Font_500,
    fontSize: rWidth(24),
    textAlign: flexVaraiables.CENTER,
    backgroundColor: colors.light_con,
    marginHorizontal: rWidth(12),
  },
  text_input_1: {
    borderColor: colors.dark_disabled_background,
    color: colors.dark_primary_text,
    backgroundColor: colors.dark_theme_background,
  },
  resend_otp_1: {
    color: colors.ORENGE,
    textAlign: flexVaraiables.CENTER,
    fontFamily: fonts.Font_400,
    fontSize: rWidth(12),
  },
  resend_otp2: {
    color: colors.ORENGE,
    textAlign: flexVaraiables.CENTER,
    fontFamily: fonts.Font_400,
    fontSize: rWidth(12),
  },
  resend_otp_2: {
    color: colors.dark_primary_text,
  },
  con_1: {
    position: flexVaraiables.ABSOLUTE,
    alignSelf: flexVaraiables.CENTER,
    bottom: rHeight(70),
    textAlign:flexVaraiables.CENTER,
    color:'orange'
  },
  // ---
  modalView: {
    backgroundColor: colors.light_con,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    marginLeft: rWidth(16),
    marginRight: rWidth(16),
    height: rHeight(218),
    marginTop: rHeight(250),
    padding: 16,
  },
  modalView_2: {
    backgroundColor: colors.dark_con,
  },
  modalText_1: {
    color: colors.light_primary_text,
    fontFamily: fonts.Font_700,
    fontSize: rWidth(22),
  },
  modalText_2: {
    color: colors.dark_primary_text,
  },
  modalHint_1: {
    color: colors.light_disabled_text,
    fontFamily: fonts.Font_400,
    fontSize: rWidth(12),
    marginTop: rHeight(3),
  },
  modalHint_2: {
    color: colors.dark_disabled_text,
  },
  modal_button: {
    marginTop: rHeight(20),
    alignSelf: flexVaraiables.FLEXEND,
    marginRight: rWidth(20),
  },
  modalButton_text: {
    color: colors.ORENGE,
    fontFamily: fonts.Font_500,
    fontSize: rWidth(16),
  },
  // errorText: {
  //   color: colors.Red,
  //   fontFamily: fonts.Font_400,
  //   fontSize: rWidth(12),
  //   marginLeft: rWidth(6),
  // },

  errorView: {
    flexDirection: flexVaraiables.ROW,
    marginTop: rHeight(8),
    marginLeft: rWidth(70),
    alignItems: flexVaraiables.CENTER,
  },
});

export default otpStyles;
