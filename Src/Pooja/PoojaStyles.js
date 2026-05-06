import {View, Text, StyleSheet} from 'react-native';
import React from 'react';
import {rWidth, rHeight} from '../Themes/pixals';
import fonts from '../Themes/Fonts';
import {flexVaraiables} from '../Themes/FlexVariables';
import colors from '../Themes/Colors';
const PoojaStyles = StyleSheet.create({
  header: {
    // marginTop:rHeight(35),
    padding: 16,
    flexDirection: flexVaraiables.ROW,
    alignItems: 'center',
     backgroundColor:"#F77C00"
   
  },
  img: {
    width: rWidth(22),
    height: rHeight(22),
    marginTop:rHeight(2)
  },
  headerTxt: {
    fontFamily: fonts.Font_400,
    fontSize: rWidth(16),
    color: '#fff',
    paddingLeft: rWidth(10),
    // marginBottom:rWidth(10)
  },
  submain: {
    flexDirection: flexVaraiables.ROW,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  container: {
    marginTop: rHeight(5),
    backgroundColor: '#fff',
    paddingVertical: rHeight(12),
    paddingHorizontal: rWidth(16),
  },
  txt: {
    fontFamily: fonts.Font_600,
    fontSize: rWidth(14),
    color: '#050505',
  },
  txt1: {
    fontFamily: fonts.Font_600,
    fontSize: rWidth(14),
    color: '#fff',
  },
  add: {
    backgroundColor: '#F77C00',
    paddingHorizontal: rWidth(12),
    paddingVertical: rHeight(10),
    borderRadius: 16,
  },
  search: {
    borderRadius: rWidth(12),
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: rWidth(16),
    borderWidth: 1,
    borderColor: '#E1E6EF',
    marginTop: rHeight(8),
  },
  searchInput: {
    fontSize: rWidth(16),
    paddingLeft: rWidth(10),
    color: '#858585',
  },
  searchIcon: {
    height: rHeight(20),
    width: rWidth(20),
  },
  mainTxt: {
    fontFamily: fonts.Font_400,
    color: '#050505',
  },
  container2: {
    backgroundColor: '#F4F4F4',
    padding: 16,
    flexDirection: flexVaraiables.ROW,
    justifyContent: 'space-between',
  },
  productContainer: {
    borderBottomWidth: 1,
    borderColor: '#EBEBEB',
    paddingHorizontal: rWidth(16),
    paddingVertical: rHeight(16),
  },
  productTxt: {
    fontFamily: fonts.Font_400,
    fontSize: rWidth(14),
    color: '#050505',
  },
  flex: {
    flexDirection: flexVaraiables.ROW,
    justifyContent: 'space-between',
  },
  weightButton: {
    borderWidth: 1,
    borderColor: '#EBEBEB',
    borderRadius: 10,
    marginHorizontal: 5,
    paddingVertical: rHeight(4),
    paddingHorizontal: rWidth(16),
    color: '#000',
    position:'absolute',
    backgroundColor:'orange'

  },
  selectedWeightButton: {
    backgroundColor: 'orange',
    borderColor: '#ff8c00',
    position:'absolute',
    
  },
  defaultWeightText:{
    borderWidth: 1,
    borderColor: '#EBEBEB',
    borderRadius: 10,
    marginHorizontal: 5,
    paddingVertical: rHeight(4),
    paddingHorizontal: rWidth(16),
    color: '#000'
  },
  weightContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginTop: 10,
    // color:'#000'
  },
  //
  checkboxContainer: {
    marginRight: rWidth(12),
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: '#EBEBEB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkedCheckbox: {
    backgroundColor: '#ff8c00',
  },
  checkmark: {
    color: '#fff',
    fontSize: 14,
  },
  flex1: {
    flexDirection: flexVaraiables.ROW,
  },
  btn: {
    backgroundColor: '#ff8c00',
    paddingVertical: rHeight(16),
    alignItems: 'center',
    position: 'absolute',
    bottom: 10,
    width: '95%',
    alignSelf: 'center',
    borderRadius: 16,
    flexDirection: flexVaraiables.ROW,
    justifyContent: 'center',
  },
  btnTxt: {
    color: '#fff',
    fontFamily: fonts.Font_600,
    fontSize: rWidth(14),
  },
  img1: {
    width: rWidth(24),
    height: rHeight(24),
    marginRight: rWidth(5),
  },
  incTxt: {
    fontSize: rWidth(14),
    color: '#050505',
    marginHorizontal: rWidth(5),
  },
  flex2: {
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: flexVaraiables.ROW,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: rWidth(8),
    borderColor: '#EBEBEB',
  },
  // Modals
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
  },
  modalBackground: {
    flex: 1,
    justifyContent: 'flex-end', // Align modal content to bottom
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background
  },
  modalContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    // Add shadow effect if needed
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5, // For Android shadow
  },
  modalTitle: {
    fontFamily: fonts.Font_500,
    fontSize: rWidth(14),
    color: '#050505',
    alignSelf: 'center',
  },
  closeButton: {
    marginTop: 20,
    padding: 10,
    backgroundColor: '#F77C00',
    borderRadius: 5,
  },
  closeButtonText: {
    color: '#fff',
    textAlign: 'center',
  },selectedWeightText:{
  color: '#000'
  }
});
export default PoojaStyles;
