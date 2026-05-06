import {
  View,
  Text,
  Image,
  StatusBar,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import React, {useEffect, useCallback} from 'react';
import Splashstyles from '../Splash/Splashstyles';
import {rHeight, rWidth} from '../Themes/pixals';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {fontConfig} from 'react-native-paper/lib/typescript/styles/fonts';
import fonts from '../Themes/Fonts';
const IntroScreen = () => {
  const navigation = useNavigation();

  //   useEffect(() => {
  //     // Delay execution for 3 seconds
  //     const timer = setTimeout(() => {
  //       getData();
  //     }, 3000);

  //     // Cleanup timer
  //     return () => clearTimeout(timer);
  //   }, []);

  const getData = async () => {
    try {
      const userData = await AsyncStorage.getItem('UserLogin');
      if (userData !== null) {
        const parsedUserData = JSON.parse(userData);

        if (parsedUserData.poojariId) {
          navigation.navigate('PoojaHome');
        } else if (parsedUserData.userId) {
          navigation.navigate('HomePage');
        } else {
          navigation.navigate('HomePage');
        }
      } else {
        navigation.navigate('HomePage');
      }
    } catch (error) {
      console.error('Error retrieving LoginUser:', error);
      navigation.navigate('LoginUser');
    }
  };

  return (
    <View style={Splashstyles.container}>
      <StatusBar
        barStyle="dark-content"
        hidden={false}
        backgroundColor="#F77C00"
        translucent={true}
      />
      <Image
        source={require('../Assets/Logo.png')}
        style={{
          width: rWidth(250),
          height: rHeight(200),
          alignSelf: 'center',
          marginTop: rHeight(250),
        }}
      />
      <View>
        <TouchableOpacity style={styles.btn}>
          <Text style={styles.btnTxt}>Register Now</Text>
        </TouchableOpacity>
      </View>

      {/* <Image
        source={require('../Assets/srirudraLogo(20).png')}
        style={{
          width: '100%',
          height: rHeight(290),
          position: 'absolute',
          bottom: 0,
        }}
      /> */}
    </View>
  );
};
const styles = StyleSheet.create({
  btnTxt: {
    fontFamily: fonts.Font_600,
    fontSize: rWidth(16),
  },
  btn: {},
});
export default IntroScreen;
