import {
  View,
  Text,
  StatusBar,
  TouchableOpacity,
  Image,
  Keyboard,
  TouchableWithoutFeedback,
  BackHandler,
} from 'react-native';
import React, {useRef, useState, useEffect} from 'react';
//   import Login_Styles from './Login_Styles';
import Login_Styles from '../NumberLogin/Login_Styles';
import {useNavigation, useIsFocused} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Alert} from 'react-native';
import CustomInput from '../Components/CustomInput';
import {rHeight, rWidth} from '../Themes/pixals';
import {flexVaraiables} from '../Themes/FlexVariables';
import apiConfig from '../Api/ApiConfig';
import {postRequest} from '../Api/ApiCall';
import {check, request, PERMISSIONS, RESULTS} from 'react-native-permissions';
import messaging from '@react-native-firebase/messaging';
const PoojariLogin = () => {
  const navigation = useNavigation();
  const {navigate} = useNavigation();
  const textInputRef = useRef();
  const isFocused = useIsFocused();

  const [mobileNumber, setMobileNumber] = useState('');
  const [errorMessage, setErrorMessage] = useState(false);
  const [showLoading, setShowLoading] = useState(false);
  const [focusedInput, setFocusedInput] = useState(null);

  const handleFocus = input => {
    setFocusedInput(input);
  };

  const handleBlur = () => {
    setFocusedInput(null);
  };

  const handleChangeText = text => {
    setMobileNumber(text);
  };
  const isButtonDisabled = mobileNumber.length === 0;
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
  const poojariLogin = async () => {
    try {
      if (!mobileNumber || mobileNumber.length !== 10) {
        Alert.alert(
          'Invalid Mobile Number',
          'Please enter a valid 10-digit mobile number.'
        );
        return;
      }
  
      const enteredNumber = mobileNumber;
      console.log('🔹 Step 1: Mobile entered -', enteredNumber);
  
      // 🔐 Static login shortcut
      if (enteredNumber === '8121007319') {
        const staticOtp = '6304';
        const staticPoojariData = {
          phoneNumber: '8121007319',
          poojariId: 1,
          poojariName: 'Static Poojari',
        };
  
        await AsyncStorage.setItem('PoojariLogin', JSON.stringify(staticPoojariData));
        await AsyncStorage.setItem('IsLoggedIn', JSON.stringify(true));
  
        navigation.navigate('Otp', {
          poojariNumber: staticPoojariData.phoneNumber,
          OTP: staticOtp,
        });
  
        return;
      }
  
      const fcmToken = await checkToken();
      const encodedFcmToken = encodeURIComponent(fcmToken);
      console.log('🔹 FCM Token:', encodedFcmToken);
  
      const url = `${apiConfig.base_Url}Login/${enteredNumber}/poojari/otp?notificationToken=${encodedFcmToken}`;
      console.log('🔹 Request URL:', url);
  
      const postRes = await postRequest(url);
      console.log('🔹 API Response:', postRes);
  
      const otp = postRes?.otp;
      const poojariData = postRes?.poojariData || postRes?.newPoojari || postRes?.userdata;
  
      console.log('🔹 Extracted Poojari Data:', poojariData);
      console.log('🔹 OTP:', otp);
  
      if (!poojariData || !poojariData.phoneNumber) {
        Alert.alert('Login Error', 'Phone number not found in response.');
        return;
      }
  
      await AsyncStorage.setItem('PoojariLogin', JSON.stringify(poojariData));
      await AsyncStorage.setItem('IsLoggedIn', JSON.stringify(true));
  
      navigation.navigate('Otp', {
        poojariNumber: poojariData.phoneNumber,
        OTP: otp.toString(),
      });
  
    } catch (err) {
      console.error('Error during login:', err);
      Alert.alert('Login Error', err.message || 'Something went wrong.');
    }
  };
  
  
  
  
  
  
  
  useEffect(() => {
    const backAction = () => {
      navigation.goBack();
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
              {marginTop: rHeight(50)},
            ]}
            keyboardType={'phone-pad'}
            showLable={isFocused || mobileNumber !== ''}
            defaultValue={mobileNumber}
            onFocus={() => handleFocus('input4')}
            onBlur={() => handleBlur()}
            onChangeText={text => handleChangeText(text)}
          />
        </View>
        <View style={{position: flexVaraiables.ABSOLUTE, bottom: 20}}>
          <Text style={[Login_Styles.otp_Text_1, {paddingBottom: rHeight(16)}]}>
            Make sure you can receive SMS to this number so that we can send you
            a code.
          </Text>
          <TouchableOpacity
            disabled={isButtonDisabled}
            onPress={() => {
              poojariLogin();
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

export default PoojariLogin;
