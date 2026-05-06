import React from 'react';
import {StyleSheet, View, Text, Image, SafeAreaView} from 'react-native';
import colors from '../Themes/Colors';
import {flexVaraiables} from '../Themes/FlexVariables';
import {rHeight, rWidth} from '../Themes/PixalSizes';
import fonts from '../Themes/Fonts';

const NoInternetComponent = props => {
  return (
    <SafeAreaView
      style={[
        {
          flex: 1,
          height: '100%',
          alignItems: flexVaraiables.CENTER,
          backgroundColor: colors.WHITE,
        },
      ]}>
      <Image
        source={require('../Assets/Images/NoInterNet.png')}
        style={[styles.image, props.imageStyle]}
      />
      <View style={{marginTop: rHeight(30), alignSelf: 'center'}}>
        <Text style={styles.headerText}>
          {props.header}Internet connection lost!
        </Text>
        <Text style={styles.subheaderText}>
          Oops! It looks like you are offline. Please check your network
          settings and try again.
        </Text>
      </View>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  image: {
    height: rWidth(206),
    width: rWidth(260),
    marginTop: rHeight(157),
  },
  headerText: {
    fontFamily: fonts.Font_700,
    fontSize: rWidth(18),
    color: colors.TEXT_COLOR,
    textAlign: 'center',
  },
  subheaderText: {
    fontFamily: fonts.Font_500,
    fontSize: rWidth(14),
    color: '#747B84',
    width: rWidth(290),
    textAlign: 'center',
  },
});
export default NoInternetComponent;
