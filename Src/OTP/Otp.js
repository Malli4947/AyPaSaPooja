import {
  View,
  Text,
  TextInput,
  Pressable,
  TouchableOpacity,
  Image,
  BackHandler,
  TouchableWithoutFeedback,
  Keyboard,
  Alert,
} from 'react-native';
import React, {useRef, useState, useEffect} from 'react';
import {
  useFocusEffect,
  useNavigation,
  useIsFocused,
} from '@react-navigation/native';
import Login_Styles from '../NumberLogin/Login_Styles';
import {flexVaraiables} from '../Themes/FlexVariables';
import colors from '../Themes/Colors';
import otpStyles from './otpStyles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {postRequest} from '../Api/ApiCall';
import {rHeight, rWidth} from '../Themes/pixals';
import {StatusBar} from 'react-native';
import apiConfig from '../Api/ApiConfig';
const Otp = ({route}) => {
  const userMobileNumber = route.params.userNumber;
  console.log('userMoibleNubmer', userMobileNumber);
  const mobileNumber = route.params.poojaNumber;

  const [timer, setTimer] = useState(60);
  const navigation = useNavigation();
  const [buttonDisabled, setButtonDisabled] = useState(true);
  const [otp, setOtp] = useState(route.params.OTP);
  console.log('otp=', otp);
  const [otp1, setOTP1] = useState('');
  const [otp2, setOTP2] = useState('');
  const [otp3, setOTP3] = useState('');
  const [otp4, setOTP4] = useState('');
  const OTP1Ref = useRef(null);
  const OTP2Ref = useRef(null);
  const OTP3Ref = useRef(null);
  const OTP4Ref = useRef(null);
  const [focusedInput, setFocusedInput] = useState('otp1');
  const [errorShown, setErrorShown] = useState(false);
  const DUMMY_PHONE_NUMBER = '8374444011';
  const DUMMY_OTP = '1234';
  useEffect(() => {
    if (otp4.length > 0) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [otp4]);

  // OTP Timer logic
  useEffect(() => {
    let interval = null;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer(prevTimer => prevTimer - 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const formatTime = timeInSeconds => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = timeInSeconds % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };
  const resendOtp = async () => {
    setTimer(60);

    try {
      const fcmToken = await AsyncStorage.getItem('fcmToken');

      if (!fcmToken) {
        console.log('FCM Token not found.');
        return;
      }
      const encodedFcmToken = encodeURIComponent(fcmToken);
      const countryCode = 1;
      var url = `${apiConfig.base_Url}Login/${mobileNumber}/${countryCode}/otp?notificationToken=${encodedFcmToken}`;
      const response = await postRequest(url);

      if (response && response.otp) {
        setOtp(response.otp);
        console.log('OTP Resent:', response.otp);
      } else {
        console.log('Failed to resend OTP. Response:', response);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const submitOtp = async () => {
    const otpEntered = otp1 + otp2 + otp3 + otp4;

    if (otpEntered.length !== 4) {
      setErrorShown(true);
      return;
    }

    try {
      const payload = {
        identifier: userMobileNumber,
        countryId: 91,
        otp: Number(otpEntered),
      };

      console.log('VERIFY OTP payload:', payload);

      const response = await postRequest(
        `${apiConfig.base_Url}Login/verify-otp`,
        payload,
      );

      console.log('verifyOtp response:', response);

      // ✅ Proper success check
      if (response?.message?.toLowerCase().includes('success')) {
        await AsyncStorage.setItem('IsLoggedIn', 'true');
        await AsyncStorage.setItem(
          'UserDetails',
          JSON.stringify(response.userdata),
        );

        navigation.reset({
          index: 0,
          routes: [{name: 'Home'}],
        });
      } else {
        setErrorShown(true);
      }
    } catch (err) {
      console.log('verify otp error:', err?.response?.data || err);
      setErrorShown(true);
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
        <View style={{marginTop: rHeight(30)}}>
          <Image
            source={require('../Assets/Logo.png')}
            style={{
              width: rWidth(270),
              height: rHeight(40),
              padding: 100,
              left: 60,
            }}
          />
        </View>
        <StatusBar
          barStyle="dark-content"
          hidden={false}
          backgroundColor="#F77C00"
          translucent={true}
        />
        <View style={Login_Styles.con_2}>
          <Text style={[Login_Styles.number_Text_1]}>
            Verification Phone Number
          </Text>
          <View style={{width: '72%'}}>
            <Text
              numberOfLines={2}
              style={[
                Login_Styles.number_hint_1,
                {
                  flexWrap: 'wrap',
                  lineHeight: rHeight(25),
                  textAlign: 'center',
                },
              ]}>
              Please enter the 4 digit code sent to +91{userMobileNumber}{' '}
              through SMS
            </Text>
          </View>

          <Text
            onPress={() => {
              navigation.goBack();
            }}
            style={otpStyles.edit_number}>
            Edit your phone number?
          </Text>
        </View>
        <View style={otpStyles.inputs_con}>
          <TextInput
            style={[
              otpStyles.text_input,
              {
                borderColor: errorShown
                  ? 'red'
                  : focusedInput === 'otp1'
                  ? colors.ORENGE
                  : otp1
                  ? '#F77C00'
                  : colors.light_disabled_background,
              },
            ]}
            ref={OTP1Ref}
            maxLength={1}
            keyboardType="numeric"
            value={otp1}
            onFocus={() => setFocusedInput('otp1')}
            onChangeText={data => {
              setOTP1(data);
              setErrorShown(false);
              if (data.length !== 0) OTP2Ref.current.focus();
            }}
          />
          <TextInput
            style={[
              otpStyles.text_input,
              {
                borderColor: errorShown
                  ? 'red'
                  : focusedInput === 'otp2'
                  ? colors.ORENGE
                  : otp2
                  ? '#F77C00'
                  : colors.light_disabled_background,
              },
            ]}
            ref={OTP2Ref}
            maxLength={1}
            placeholder=""
            keyboardType="numeric"
            defaultValue={otp2}
            onFocus={() => setFocusedInput('otp2')}
            onChangeText={otp2 => {
              setOTP2(otp2);
              setErrorShown(false);
              if (otp2.length !== 0) {
                OTP3Ref.current.focus();
              }
            }}
            onKeyPress={({nativeEvent}) => {
              if (nativeEvent.key === 'Backspace' && !otp2) {
                OTP1Ref.current.focus();
                setButtonDisabled(true);
                setErrorShown(false);
              }
            }}
          />
          <TextInput
            style={[
              otpStyles.text_input,
              {
                borderColor: errorShown
                  ? 'red'
                  : focusedInput === 'otp3'
                  ? colors.ORENGE
                  : otp3
                  ? '#F77C00'
                  : colors.light_disabled_background,
              },
            ]}
            ref={OTP3Ref}
            maxLength={1}
            placeholder=""
            keyboardType="numeric"
            defaultValue={otp3}
            onFocus={() => setFocusedInput('otp3')}
            onChangeText={otp3 => {
              setOTP3(otp3);
              setErrorShown(false);
              if (otp3.length !== 0) {
                OTP4Ref.current.focus();
              }
            }}
            onKeyPress={({nativeEvent}) => {
              if (nativeEvent.key === 'Backspace' && !otp3) {
                OTP2Ref.current.focus();
                setButtonDisabled(true);
                setErrorShown(false);
              }
            }}
          />
          <TextInput
            style={[
              otpStyles.text_input,
              {
                borderColor: errorShown
                  ? 'red'
                  : focusedInput === 'otp4'
                  ? colors.ORENGE
                  : otp4
                  ? '#F77C00'
                  : colors.light_disabled_background,
              },
            ]}
            maxLength={1}
            placeholder=""
            ref={OTP4Ref}
            keyboardType="numeric"
            defaultValue={otp4}
            onFocus={() => setFocusedInput('otp4')}
            onChangeText={otp4 => {
              setOTP4(otp4);
              setErrorShown(false);
              if (otp4.length !== 0) {
                // OTP2Ref.current.focus();
              }
            }}
            onKeyPress={({nativeEvent}) => {
              if (nativeEvent.key === 'Backspace' && !otp4) {
                OTP3Ref.current.focus();
              }
            }}
          />
        </View>
        {errorShown && (
          <View style={otpStyles.errorView}>
            <Text style={otpStyles.errorText}>
              Please enter valid verification OTP
            </Text>
          </View>
        )}
        <View
          style={{
            position: flexVaraiables.ABSOLUTE,
            bottom: 20,
            width: '100%',
            color: 'orange',
          }}>
          {timer === 0 ? (
            <Pressable style={otpStyles.con_1} onPress={resendOtp}>
              <Text style={[otpStyles.resend_otp_1]}>Resend OTP</Text>
            </Pressable>
          ) : (
            <Pressable style={otpStyles.con_1}>
              <Text style={[otpStyles.resend_otp2]}>
                Resend Otp in {formatTime(timer)}
              </Text>
            </Pressable>
          )}
          <TouchableOpacity
            onPress={() => {
              submitOtp();
            }}
            style={[
              Login_Styles.number_button,
              {width: '90%'},
              buttonDisabled && {backgroundColor: '#E1E6EF'},
            ]}
            disabled={buttonDisabled}>
            <Text
              style={[
                Login_Styles.number_button_text,
                buttonDisabled && {color: 'rgba(29, 36, 51, 0.65)'},
              ]}>
              Continue
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default Otp;
