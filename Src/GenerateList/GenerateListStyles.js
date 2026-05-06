import {StyleSheet} from 'react-native';
import React from 'react';
import fonts from '../Themes/Fonts';
import {rWidth, rHeight} from '../Themes/pixals';
import {Colors} from '../Themes/Colors';
import {flexVaraiables} from '../Themes/FlexVariables';

const GenerateListStyles = StyleSheet.create({

  profileName: {
    fontSize: rHeight(24),
    fontFamily: fonts.Font_600,
    color: '#050505',
    width:rWidth(188),
   
  },
  
  main: {
    flexDirection: flexVaraiables.ROW,
  },
  txt: {
    fontFamily: fonts.Font_400,
    color: '#050505B2',
    paddingTop: rHeight(2),
    fontSize: rWidth(16),
  },
  section: {
    borderWidth: 1,
    margin: 16,
    borderColor: '#E1E6EF',
    padding: 16,
    borderRadius: 20,
  },
  section1: {
    margin: rWidth(16),
    marginBottom: rHeight(350),
    borderWidth: 1,
    borderColor: '#E1E6EF',
    backgroundColor: '#FFFFFF',
    borderRadius: rWidth(18),
  },
  txt1: {
    fontFamily: fonts.Font_400,
    color: '#050505B2',
    fontSize: rWidth(16),
    
  },
  img: {
    width: rWidth(100),
    height: rHeight(100),
    borderRadius:20
  },
  image: {
    width: rWidth(100),
    height: rHeight(100),
    borderRadius:20
  },
  sub: {
    backgroundColor: '#fff',
    height: '100%',
  },
  list: {
    alignSelf: 'center',
    fontFamily: fonts.Font_600,
    fontSize: rWidth(18),
    color: '#050505',
  },
  productList: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderColor: '#E1E6EF',
    borderBottomWidth: 1,
    paddingVertical: rHeight(20),
    paddingHorizontal: rWidth(18),
    
  },
  btn: {
    backgroundColor: '#F77C00',
    position: 'absolute',
    bottom: 10,
    paddingVertical: rHeight(16),
    width: '95%',
    alignSelf: 'center',
    borderRadius: 16,
    alignItems: 'center',
    flexDirection: flexVaraiables.ROW,
    justifyContent: 'center',
  },
  btnTxt: {
    color: '#fff',
    fontFamily: fonts.Font_600,
    fontSize: rWidth(14),
  },
  downloadImage: {
    width: rWidth(25),
    height: rHeight(25),
    marginRight: rWidth(8),
  },
});

export default GenerateListStyles;
