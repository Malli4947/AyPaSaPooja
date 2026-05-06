import {View, Text, StyleSheet} from 'react-native';
import React from 'react';
import colors from '../Themes/Colors';
import fonts from '../Themes/Fonts';
import {flexVaraiables} from '../Themes/FlexVariables';
import constStyles from '../Themes/ConstStyles';
import {rHeight, rWidth} from '../Themes/pixals';
const Favoritestyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  Header: {
    backgroundColor: colors.BUTTON_COLOR,
      padding: rHeight(30),
      marginTop:rHeight(10),
      flexDirection: 'row',
      borderBottomLeftRadius: rWidth(16),
      borderBottomRightRadius: rWidth(16),
        
  },
  arrow: {
    height: rHeight(30),
    width: rWidth(30),
    alignItems: 'center',
    marginTop: rWidth(10),
  },
  Text: {
    fontSize: 16,
    fontWeight: '400',
    marginTop: rWidth(12),
    marginLeft: rWidth(15),
    color: colors.WHITE,
  },
  cart: {
    height: rHeight(169),
    width: rWidth(215),
  },
  empty: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.BLACK,
    alignSelf: 'center',
    marginTop: rHeight(24),
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '400',
    width: rWidth(350),
    marginTop: rWidth(4),
    alignSelf: 'center',
    textAlign: 'center',
  },
  button: {
    padding: rWidth(16),
    backgroundColor: colors.BUTTON_COLOR,
    borderRadius: rWidth(16),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: rWidth(24),
  },
  buttontext: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.WHITE,
  },
  //
  container1: {
    flexDirection: flexVaraiables.ROW,
    flexWrap: flexVaraiables.WRAP,
    // justifyContent:flexVaraiables.SPACEAROUND,
    // alignItems:flexVaraiables.CENTER,
    marginTop: rHeight(16),
  },
  flatlist_con: {
    width: rWidth(168),
    padding: 12,
    borderColor: '#E1E6EF',
    borderRadius: 16,
    borderWidth: 1,
    // marginLeft:rWidth(12),
    // backgroundColor: app_colors.light_con,
    marginTop: rHeight(16),
    alignItems: flexVaraiables.CENTER,
    marginLeft: rWidth(12),
  },
  product_listImage: {
    height: rHeight(139),
    width: rWidth(146),
  },
  flatlist_text: {
    marginTop: rHeight(14),
    width: rWidth(145),
    // color: app_colors.light_primary_text,
    fontFamily: fonts.Font_500,
    fontSize: rWidth(14),
  },
  type_text: {
    marginTop: rHeight(8),
    width: rWidth(145),
    // color: app_colors.light_primary_text,
    fontFamily: fonts.Font_400,
    fontSize: rWidth(12),
  },
});

export default Favoritestyles;
