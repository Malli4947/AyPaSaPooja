import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import colors from '../Themes/Colors'
import { rHeight, rWidth } from '../Themes/pixals'
import { flexVaraiables } from '../Themes/FlexVariables'
import fonts from '../Themes/Fonts'

const styles = StyleSheet.create({
  categoryContainer: {
    flex: 1,
    backgroundColor: '#F7F7F7',
  },
  Header: {
    marginTop:rHeight(30),
    backgroundColor: colors.BUTTON_COLOR,
    paddingVertical: rHeight(16),
    paddingHorizontal: rWidth(16) ,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomLeftRadius: rWidth(16),
    borderBottomRightRadius: rWidth(16)
  },
  arrow: {
    height: rHeight(24),
    width: rWidth(24),
    // marginTop: rHeight(5)
    // alignItems: 'center',
  },
  search: {
    backgroundColor: colors.WHITE,
    height: rHeight(50),
    width: rWidth(270),
    borderRadius: rWidth(13),
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: rHeight(10),
    marginLeft: rWidth(20)
  },
  searchInput: {
    fontSize: rWidth(16),
    marginLeft: rWidth(10),
    color: colors.PLACEHOLDER_COLOR
  },
  searchIcon: {
    height: rHeight(20),
    width: rWidth(20),
    marginLeft: rWidth(10),
  },
  notification: {
    height: rHeight(50),
    width: rWidth(50),
    marginLeft: rWidth(10),
    marginTop: rHeight(8)
  },
  up: {
    height: rHeight(26),
    width: rWidth(26),
    marginLeft: rWidth(10),
    marginRight: rWidth(10)
  },
  filter: {
    flexDirection: 'row',
    borderRadius: rWidth(16),
    borderWidth: 1,
    borderColor: colors.BORDER_COLOR,
    alignItems: 'center',
    bottom: rHeight(10),
    width: rWidth(170),
    height: rHeight(50),
  },
  filtertext: {
    fontSize: rWidth(14),
    fontWeight: '400',
    color: '#858585',
    padding: rHeight(1),
    alignItems: 'center'
  },
  sort: {
    height: rHeight(24),
    width: rWidth(24),
    marginLeft: rWidth(10),
    marginRight: rWidth(10)
  },
  sorttext: {
    fontSize: rWidth(14),
    fontWeight: '400',
    color: '#858585',
    alignItems: 'center'

  },
  cardContainer: {
    borderWidth: 1,
    borderRadius: rWidth(16),
    width: rWidth(183),
    borderColor: '#EBEBEB',
    backgroundColor: colors.WHITE,
    marginLeft: rWidth(10),
  },
  productImage: {
    width: rWidth(163),
    height: rHeight(131),
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    marginLeft: rWidth(10),
    marginBottom: rHeight(10),
    marginTop: rHeight(10)
  },
  productDetails: {
    alignSelf: 'center',
    paddingVertical: rHeight(8),
    paddingHorizontal: rWidth(8)

  },
  productTitle: {
    fontSize: rWidth(14),
    fontFamily: fonts.Font_500,
    marginBottom: rHeight(5),
    color: '#1D2028',
  },
  productDescription: {
    fontSize: rWidth(12),
    width: rWidth(142),
    color: colors.PLACEHOLDER_COLOR,
  },
  priceContainer: {
    flexDirection:flexVaraiables.ROW,
    alignItems: flexVaraiables.CENTER,
    paddingVertical: rHeight(12)
  },
  currentPrice: {
    fontSize: rWidth(12),
    fontFamily: fonts.Font_600,
    color:colors.BLACK,
  },
  originalPrice: {
    fontSize: rWidth(10),
    fontFamily: fonts.Font_400,
    textDecorationLine: 'line-through',
    color: '#444B5F',
    marginLeft: rWidth(6),
  },
  discountText: {
    fontSize: rWidth(8),
    fontFamily:fonts.Font_400,
    color: '#0073F7',
    marginLeft: rWidth(6),
  },
  buttonContainer: {
    flexDirection: flexVaraiables.ROW,
  },
  buyNowButton: {
    borderWidth: 1,
    borderColor: colors.BUTTON_COLOR,
    backgroundColor: colors.BUTTON_COLOR,
    borderRadius: rWidth(10),
    marginLeft: rWidth(6),
  },
  buyNowText: {
    fontSize: rWidth(12),
    paddingHorizontal: rWidth(10),
    paddingVertical: rHeight(8),
    color: colors.WHITE,
    fontFamily: fonts.Font_700,
    justifyContent: 'center'
  },
  
})
export default styles