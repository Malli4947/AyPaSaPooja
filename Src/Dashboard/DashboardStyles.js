import { View, Text, StyleSheet } from 'react-native'
import React from 'react';
import colors from '../Themes/Colors';
import { rWidth, rHeight } from '../Themes/pixals';
import fonts from '../Themes/Fonts';
const DashboardStyles = StyleSheet.create({
   cont:{
        borderWidth: 1,            
        borderColor: '#ccc',       
        padding: 16,              
      width:'91%' ,
      borderRadius:16,  
      marginHorizontal: rWidth(16),
      marginVertical: rHeight(6),

      
   },
   innerContainer:{
    flexDirection: 'row',      
    justifyContent: 'space-between', 
    alignItems: 'center', 
    // backgroundColor:'grey'
   },
   data : {
    fontSize: rWidth(16),
    color: '#000',
    fontFamily: fonts.Font_400
   },
   icon: {
    width: rWidth(20),                 
    height: rHeight(20),                
  },
  search: {
   
    backgroundColor: colors.WHITE,
    borderRadius: rWidth(12),
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal:rWidth(20),
    paddingHorizontal: rWidth(16),
    width: rWidth(355),
  
  },
  searchInput: {
    fontSize: rWidth(16),
    paddingLeft: rWidth(10),
  },
  searchIcon: {
    height: rHeight(20),
    width: rWidth(20),
  },
})

export default DashboardStyles