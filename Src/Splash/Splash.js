import {View, Text, Image, StatusBar} from 'react-native';
import React, {useEffect, useCallback} from 'react';
import Splashstyles from '../Splash/Splashstyles';
import {rHeight, rWidth} from '../Themes/pixals';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
const Splash = () => {
  const navigation = useNavigation();

  useEffect(() => {
    // Delay execution for 3 seconds
    const timer = setTimeout(() => {
      getData();
    }, 2000);

    // Cleanup timer
    return () => clearTimeout(timer);
  }, []);

  const getData = async () => {
    try {
      const userData = await AsyncStorage.getItem('UserLogin');
      if (userData !== null) {
        const parsedUserData = JSON.parse(userData);

        if (parsedUserData.poojariId) {
          console.log('Navigating to PoojaHome');
          navigation.navigate('PoojaHome');
        } else if (parsedUserData.userId) {
          console.log('Navigating to HomePage');
          navigation.navigate('Home');
        } else {
          console.log('Navigating to LoginUser');
          navigation.navigate('Home');
        }
      } else {
        console.log('No UserLogin data found, navigating to NumberLogin');
        navigation.navigate('Home');
      }
    } catch (error) {
      console.error('Error retrieving LoginUser:', error);
      navigation.navigate('NumberLogin');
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
      <Image
        source={require('../Assets/srirudraLogo(20).png')}
        style={{
          width: '100%',
          height: rHeight(290),
          position: 'absolute',
          bottom: 0,
        }}
      />
    </View>
  );
};

export default Splash;
