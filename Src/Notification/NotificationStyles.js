import {StyleSheet} from 'react-native'
import React from 'react'
import colors from '../Themes/Colors'
import { rHeight, rWidth } from '../Themes/pixals';
import fonts from '../Themes/Fonts';
import { flexVaraiables } from '../Themes/FlexVariables';
import { color } from '@rneui/themed/dist/config';

const NotificationStyles= StyleSheet.create({
    container: {
        flex: 1,
        // backgroundColor: '#F77C00', 
        top:30,
       rHeight:40
      },
      headerContainer: {
        backgroundColor: colors.BUTTON_COLOR,
        padding: rHeight(30),
        // marginTop:rHeight(10),
        flexDirection: 'row',
        borderBottomLeftRadius: rWidth(16),
        borderBottomRightRadius: rWidth(16),
      },
      arrow: {
        width: 24,
        height: 24,
        marginRight: 10,
      },
      headerText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFFFFF', 
      },
      itemContainer: {
        backgroundColor: '#FFFFFF',
        padding: 15,
        marginVertical: 8,
        marginHorizontal: 16,
        borderRadius: 8,
        shadowColor: '#000', 
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 1.41,
        elevation: 2, 
      },
      title: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333333',
      },
      subTitle: {
        fontSize: 14,
        color: '#666666', 
      },
      emptyContainer:{
        flex:1,
        color:'#000',
        marginTop: rHeight(100),
        // justifyContent: 'center',
        alignItems: 'center',
      },  
      emptyText :{
        fontSize: rHeight(20),
        color: '#000',
        textAlign:'center',
        marginTop:rHeight(20)

      },
      textContainer:{
        backgroundColor: colors.skin_color,
        height: rHeight(38),
        borderRadius: rWidth(10),
        width: rWidth(38)
      },
      sarva:{
        marginTop: rHeight(14),
        marginLeft: rWidth(4)
      },
      lorem:{
        fontSize: rWidth(14),
        fontFamily: fonts.Font_500,
        color: '#000'
      },
      ipsum:{
        fontSize: rWidth(12),
        fontFamily: fonts.Font_400,
        color: '#1D2433A6'
      },
      date:{
        fontSize: rWidth(12),
        fontFamily: fonts.Font_400,
        color: '#1D2433'
      
      },
      img: {
        width: rWidth(40),
        height: rHeight(40),
        textAlign:'center'
        // marginRight: rWidth(16),
      },
      
})

export default NotificationStyles