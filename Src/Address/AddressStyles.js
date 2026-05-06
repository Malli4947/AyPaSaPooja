import {View, Text, StyleSheet} from 'react-native';
import React from 'react';
import {flexVaraiables} from '../Themes/FlexVariables';
import {rWidth, rHeight} from '../Themes/pixals';
import colors from '../Themes/Colors';
import fonts from '../Themes/Fonts';

const AddressStyles = StyleSheet.create({
  Header: {
    backgroundColor: colors.BUTTON_COLOR,
    padding: rHeight(20),
    flexDirection: flexVaraiables.ROW,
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
  container: {
    flex: 1,
    backgroundColor: colors.WHITE,
  },
  addTxt: {
    color: colors.BLACK,
    fontFamily: fonts.Font_500,
    fontSize: rWidth(14),
    marginTop: rHeight(10),
    padding: rWidth(16),
  },
  cancel: {
    borderWidth: 1,
    borderColor: '#F77C00',
    borderRadius: rWidth(8),
    width: rWidth(170),
  },
  save: {
    borderWidth: 1,
    borderColor: colors.BUTTON_COLOR,
    borderRadius: rWidth(8),
    width: rWidth(170),
    marginLeft: rHeight(12),
    backgroundColor: colors.BUTTON_COLOR,
  },
  form: {
    flexDirection: flexVaraiables.ROW,
    justifyContent: flexVaraiables.SPACEAROUND,
  },
  input: {
    marginTop: rWidth(16),
    borderRadius: rWidth(16),
    borderColor: '#EBEBEB',
    borderWidth: 1,
    color: '#3E3734',
    padding: rHeight(12),
    fontSize: rWidth(12),
    width: rWidth(170),
    height: rHeight(50),
    fontFamily: fonts.Font_400,
  },
  input1: {
    color: colors.BUTTON_COLOR,
    paddingHorizontal: rHeight(24),
    paddingVertical: rHeight(16),
    fontSize: rWidth(12),
    fontFamily: fonts.Font_400,
    justifyContent: flexVaraiables.CENTER,
    alignSelf: flexVaraiables.CENTER,
  },
  input2: {
    color: colors.WHITE,
    paddingHorizontal: rHeight(24),
    paddingVertical: rHeight(16),
    fontSize: rWidth(12),
    fontFamily: fonts.Font_400,
    justifyContent: flexVaraiables.CENTER,
    alignSelf: flexVaraiables.CENTER,
  },
  checkcontainer: {
    flexDirection: flexVaraiables.ROW,
    marginRight: rWidth(12),
  },
});

export default AddressStyles;
