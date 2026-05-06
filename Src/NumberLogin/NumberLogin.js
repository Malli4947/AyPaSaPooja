import {
  View,
  Text,
  StatusBar,
  TouchableOpacity,
  Image,
  TextInput,
  Keyboard,
  TouchableWithoutFeedback,
  Alert,
  BackHandler,
} from 'react-native';
import React, {useRef, useState, useEffect} from 'react';
import Login_Styles from './Login_Styles';
import fonts from '../Themes/Fonts';
import {useNavigation, useIsFocused} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CustomInput from '../Components/CustomInput';
import {rHeight, rWidth} from '../Themes/pixals';
import {flexVaraiables} from '../Themes/FlexVariables';
import apiConfig from '../Api/ApiConfig';
import {postRequest} from '../Api/ApiCall';
import {check, request, PERMISSIONS, RESULTS} from 'react-native-permissions';
import messaging from '@react-native-firebase/messaging';

const NumberLogin = () => {
  const navigation = useNavigation();
  const {navigate} = useNavigation();
  const textInputRef = useRef();
  const isFocused = useIsFocused();

  const [mobileNumber, setMobileNumber] = useState('');
  const [errorMessage, setErrorMessage] = useState(false);
  const [showLoading, setShowLoading] = useState(false);
  const [focusedInput, setFocusedInput] = useState(null);
  // const [mobileNumber, setMobileNumber] = useState('');

  useEffect(() => {
    setMobileNumber('');
  }, []);

  const handleFocus = input => {
    setFocusedInput(input);
  };

  const handleBlur = () => {
    setFocusedInput(null);
  };

  const handleChangeText = text => {
    setMobileNumber(text);
  };
  const requestNotificationPermission = async () => {
    try {
      if (Platform.OS === 'android') {
        const permission = await check(PERMISSIONS.ANDROID.POST_NOTIFICATIONS);

        if (permission === RESULTS.DENIED || permission === RESULTS.BLOCKED) {
          const result = await request(PERMISSIONS.ANDROID.POST_NOTIFICATIONS);
          return result === RESULTS.GRANTED;
        }
        return permission === RESULTS.GRANTED;
      } else if (Platform.OS === 'ios') {
        const permission = await messaging().hasPermission();
        if (permission === messaging.AuthorizationStatus.NOT_DETERMINED) {
          const result = await messaging().requestPermission();
          return (
            result === messaging.AuthorizationStatus.AUTHORIZED ||
            result === messaging.AuthorizationStatus.PROVISIONAL
          );
        }
        return (
          permission === messaging.AuthorizationStatus.AUTHORIZED ||
          permission === messaging.AuthorizationStatus.PROVISIONAL
        );
      }
    } catch (error) {
      console.error('Notification permission error:', error);
      return false;
    }
  };
  const isButtonDisabled = mobileNumber.length !== 10;
  const checkToken = async () => {
    const hasPermission = await requestNotificationPermission();
    if (hasPermission) {
      try {
        const fcmToken = await messaging().getToken();

        if (fcmToken) {
          await AsyncStorage.setItem('fcmToken', fcmToken);
          return fcmToken;
        } else {
          return null;
        }
      } catch (error) {
        console.error('Error retrieving FCM token:', error);
        return null;
      }
    } else {
      return null;
    }
  };
  const userLogin = async () => {
    try {
      const fcmToken = await checkToken();
      const encodedFcmToken = encodeURIComponent(fcmToken || '');

      const url = `${apiConfig.base_Url}Login/${mobileNumber}/91/otp?notificationToken=${encodedFcmToken}`;

      const postRes = await postRequest(url);
      console.log('postRess', postRes);

      if (!postRes?.userdata?.mobileNumber) {
        throw new Error('userdata missing in response');
      }

      await AsyncStorage.setItem('UserLogin', JSON.stringify(postRes.userdata));

      navigation.navigate('Otp', {
        userNumber: postRes.userdata.mobileNumber,
        fcmToken: fcmToken || '',
      });

      setMobileNumber('');
    } catch (err) {
      console.error('Error during login:', err);
      Alert.alert('Login Error', err?.message || 'Failed to send OTP');
    }
  };

  // const userLogin = async () => {
  //   try {
  //     const fcmToken = await checkToken();

  //     const encodedFcmToken = encodeURIComponent(fcmToken);
  //     const countryCode = 1;
  //     var url = `${apiConfig.base_Url}Login/${mobileNumber}/${countryCode}/otp?notificationToken=${encodedFcmToken}`;
  //     const postRes = await postRequest(url);
  //     setMobileNumber('');

  //     const {userdata, otp, token} = postRes;
  //     const UserMobileNumber = userdata.mobileNumber;

  //     if (userdata && otp && token) {
  //       navigate('Otp', {
  //         userNumber: UserMobileNumber,
  //         OTP: otp,
  //       });

  //       // Store user data in AsyncStorage
  //       await AsyncStorage.setItem('UserLogin', JSON.stringify(userdata));

  //       await AsyncStorage.setItem('Access_Token', JSON.stringify(token));
  //       await AsyncStorage.setItem('IsLoggedIn', JSON.stringify(true));
  //     } else {
  //       throw new Error('Incomplete API response');
  //     }
  //   } catch (err) {
  //     console.error('Error during login:', err);
  //     Alert.alert('Login Error', err.message);
  //   }
  // };

  useEffect(() => {
    const backAction = () => {
      // navigation.goBack();
      BackHandler.exitApp();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, [navigation]);

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={{height: '100%'}}>
        <StatusBar
          barStyle="dark-content"
          hidden={false}
          backgroundColor="#F77C00"
          translucent={true}
        />
        <View
          style={[
            Login_Styles.Header,
            {flexDirection: 'row', alignItems: 'center'},
          ]}>
          <Text style={Login_Styles.txt}>Login</Text>
        </View>

        <Image
          source={require('../Assets/Logo.png')}
          style={{
            width: rWidth(220),
            height: rHeight(150),
            marginTop: rHeight(10),
            alignSelf: flexVaraiables.CENTER,
          }}
        />

        <View style={{padding: 10}}>
          <View style={Login_Styles.con_2}>
            <Text style={[Login_Styles.number_Text_1]}>Your Phone Number</Text>
            <Text style={[Login_Styles.number_hint_1]}>
              Enter your phone number to get started
            </Text>
          </View>

          <CustomInput
            placeholder={'Enter MobileNumber'}
            maxLength={10}
            containerStyle={[
              focusedInput === 'input4' && {borderColor: '#F77C00'},
              {marginTop: rHeight(20)},
            ]}
            keyboardType={'phone-pad'}
            showLable={isFocused || mobileNumber !== ''}
            defaultValue={mobileNumber}
            onFocus={() => handleFocus('input4')}
            onBlur={() => handleBlur()}
            onChangeText={text => handleChangeText(text)}
          />
        </View>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate('PoojariLogin');
          }}>
          <Text
            style={{
              color: '#F77C00',
              fontFamily: fonts.Font_400,
              fontSize: rWidth(18),
              textDecorationLine: 'underline',
              textAlign: 'center',
              marginBottom: rHeight(15),
            }}>
            Login as Poojari
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{alignSelf: 'center'}}
          onPress={() => {
            navigation.navigate('Home');
          }}>
          <Text
            style={{
              color: '#bd1656',
              fontFamily: fonts.Font_400,
              textDecorationLine: 'underline',
              fontSize: rWidth(18),
              textAlign: 'center',
            }}>
            Login as Guest
          </Text>
        </TouchableOpacity>
        <View style={{marginTop: '75%'}}></View>
        <View style={{position: flexVaraiables.ABSOLUTE, bottom: 20}}>
          <Text style={[Login_Styles.otp_Text_1, {paddingBottom: rHeight(15)}]}>
            Make sure you can receive SMS to this number so that we can send you
            a code.
          </Text>
          <TouchableOpacity
            disabled={isButtonDisabled}
            onPress={() => {
              userLogin();
            }}
            style={[
              Login_Styles.number_button,
              isButtonDisabled && {backgroundColor: '#E1E6EF'},
            ]}>
            <Text
              style={[
                Login_Styles.number_button_text,
                isButtonDisabled && {color: 'rgba(29, 36, 51, 0.65)'},
              ]}>
              Continue
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default NumberLogin;
