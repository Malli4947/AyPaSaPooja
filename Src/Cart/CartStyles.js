import {View, Text, StyleSheet} from 'react-native';
import React from 'react';
import colors from '../Themes/Colors';
import fonts from '../Themes/Fonts';
import {flexVaraiables} from '../Themes/FlexVariables';
import constStyles from '../Themes/ConstStyles';
import {rHeight, rWidth} from '../Themes/pixals';

const CartStyles = StyleSheet.create({
  container: {
    // flex:1,
    backgroundColor: '#f5f5f5',
  },
  dotted_line: {
    borderBottomColor: '#EBEBEB', // Set the color of the dotted line
    borderBottomWidth: 1, // Set the thickness of the line
    borderStyle: 'dashed', // Make the line dotted
    marginTop: 20,
  },
  apply_con: {
    backgroundColor: colors.BUTTON_COLOR,
    borderRadius: 8,
    paddingVertical: rHeight(5),
    paddingHorizontal: rWidth(10),
    position: flexVaraiables.ABSOLUTE,
    right: 16,
    alignSelf: 'center',
  },

  apply_text: {
    color: colors.WHITE,
    fontSize: 16,
    fontFamily: fonts.Font_400,
  },
  quantityText_1: {
    color: colors.BUTTON_COLOR,

    fontFamily: fonts.Font_600,
    fontSize: rWidth(14),
  },
  coupon_text: {
    color: '#858585',
    fontFamily: fonts.Font_400,
    fontSize: 12,
    marginLeft: rWidth(5),
    width: rWidth(225),
  },
  coupons_con: {
    flexDirection: flexVaraiables.ROW,
    borderWidth: 1,
    borderRadius: 12,
    borderColor: colors.BORDER_COLOR,
    marginTop: rHeight(10),
    paddingVertical: rHeight(10),
    paddingHorizontal: rWidth(16),
    alignItems: flexVaraiables.CENTER,
  },
  productCard_1: {
    paddingBottom: rHeight(12),
    flexDirection: flexVaraiables.ROW,
    alignItems: flexVaraiables.CENTER,
    borderBottomWidth: 1,
    borderColor: '#E1E6EF',
    paddingTop: rHeight(12),
  },
  product_listImage: {
    width: rWidth(78),
    height: rHeight(78),
  },
  lproduct_brand: {
    color: 'rgba(29, 36, 51, 0.80)',
    fontFamily: fonts.Font_400,
    fontSize: rWidth(12),
  },
  lproduct_brand1: {
    color: 'rgba(29, 36, 51, 0.80)',
    fontFamily: fonts.Font_400,
    fontSize: rWidth(12),
  },
  lproduct_name: {
    width: rWidth(200),
    color: '#1D2433',
    fontFamily: fonts.Font_500,
    fontSize: rWidth(14),
    marginTop: rHeight(4),
  },
  quantitySelector: {
    width: rWidth(95),
    alignItems: flexVaraiables.CENTER,
    gap: rWidth(10),
    paddingBottom: rHeight(1),
    paddingTop: rHeight(1),
    borderColor: colors.BUTTON_COLOR,
    borderWidth: 1,
    height: rHeight(30),
    borderRadius: 12,
    flexDirection: flexVaraiables.ROW,
    justifyContent: flexVaraiables.CENTER,
    backgroundColor: '#F8F9FC',
  },
  left: {
    marginLeft: rWidth(5),
    width: rWidth(140),
  },
  top: {
    marginTop: rHeight(4),
  },
  cartListHeader_1: {
    color: colors.BLACK,
    fontFamily: fonts.Font_600,
    fontSize: rWidth(16),
  },
  Header: {
    backgroundColor: colors.BUTTON_COLOR,
    padding: rHeight(30),
    marginTop: rHeight(10),
    flexDirection: 'row',
    borderBottomLeftRadius: rWidth(16),
    borderBottomRightRadius: rWidth(16),
    alignItems: flexVaraiables.CENTER,
  },
  address_header: {
    fontFamily: fonts.Font_600,
    fontSize: rWidth(16),
    color: colors.BLACK,
  },
  address_header1: {
    fontFamily: fonts.Font_700,
    fontSize: rWidth(22),
    color: colors.BLACK,
  },
  changes_text: {
    fontFamily: fonts.Font_400,
    fontSize: rWidth(14),
    color: colors.BUTTON_COLOR,
    width: '80%',
  },
  changes_text1: {
    fontFamily: fonts.Font_400,
    fontSize: rWidth(14),
    color: colors.BUTTON_COLOR,
    // width: '80%',
  },
  address_text: {
    fontFamily: fonts.Font_400,
    fontSize: rWidth(14),
    color: colors.BLACK,
  },
  address_con: {
    borderColor: colors.BUTTON_COLOR,
    paddingVertical: rHeight(8),
    paddingHorizontal: rWidth(12),
    borderRadius: 12,
    borderWidth: 1,
    alignItems: flexVaraiables.CENTER,
    position: flexVaraiables.ABSOLUTE,
    right: 10,
  },
  arrow: {
    height: rHeight(24),
    width: rWidth(24),
    marginTop: rWidth(20),
  },
  Text: {
    fontSize: rWidth(16),
    fontFamily: fonts.Font_600,
    color: colors.WHITE,
    marginTop: rHeight(24),
    marginLeft: rWidth(10),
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
  view_con: {
    backgroundColor: colors.WHITE,
    padding: 16,
    marginTop: rHeight(8),
  },
  bottom_con: {
    paddingBottom: rHeight(30),
    paddingTop: rHeight(16),
    // paddingHorizontal: rWidth(16),
    alignItems: flexVaraiables.CENTER,
    // flexDirection: flexVaraiables.ROW,
    borderLeftRadius: 16,
    backgroundColor: '#fff',
    borderColor: 'rgba(228, 228, 228, 0.60)',
    position: flexVaraiables.ABSOLUTE,
    width: '100%',
    bottom: rHeight(0),
    elevation: 1,
    borderTopWidth: 1,
  },
  addressLine2: {
    flexDirection: flexVaraiables.ROW,
    alignItems: flexVaraiables.CENTER,
    position: flexVaraiables.ABSOLUTE,
    bottom: 10,
    right: 40,
  },
  edit: {
    fontSize: rWidth(15),
    lineHeight: rHeight(20),
    color: colors.BUTTON_COLOR,
    fontFamily: fonts.Font_400,
    marginLeft: rWidth(5),
  },
  delete: {
    fontSize: rWidth(15),
    lineHeight: rHeight(20),
    color: colors.BUTTON_COLOR,
    fontFamily: fonts.Font_400,
  },
});

export default CartStyles;
