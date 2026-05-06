import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  StatusBar,
  Alert,
  Pressable,
  Keyboard,
  TouchableWithoutFeedback,
  BackHandler,
} from 'react-native';
import styles from './Styles';
import {useRef} from 'react';
import colors from '../Themes/Colors';
import constStyles from '../Themes/ConstStyles';
import {useNavigation} from '@react-navigation/native';
import {rHeight, rWidth} from '../Themes/pixals';
import CustomInput from '../Components/CustomInput';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icons from 'react-native-vector-icons/Ionicons';
import {flexVaraiables} from '../Themes/FlexVariables';
import fonts from '../Themes/Fonts';
import Signstyles from '../Signup/Signstyles';
import apiConfig from '../Api/ApiConfig';
import {postRequest} from '../Api/ApiCall';
import React, {useState, useEffect} from 'react';
import {check, request, PERMISSIONS, RESULTS} from 'react-native-permissions';
import messaging from '@react-native-firebase/messaging';

const Login = () => {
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

  const isButtonDisabled = mobileNumber.length !== 10;

  const userLogin = async () => {
    try {
      const countryCode = 1;
      var url = `${apiConfig.base_Url}Login/${enteredNumber}/poojari/otp?notificationToken=${encodedFcmToken}`;

      const postRes = await postRequest(url);
      setMobileNumber('');

      const {otp, poojariData} = postRes;

      if (poojariData && otp) {
        navigate('Otp', {
          userNumber: poojariData.phoneNumber, // Using the correct field
          OTP: otp,
        });

        // Store user data in AsyncStorage
        await AsyncStorage.setItem('UserLogin', JSON.stringify(poojariData));

        // Since the API does not return a token, store null
        await AsyncStorage.setItem('Access_Token', JSON.stringify(null));
        await AsyncStorage.setItem('IsLoggedIn', JSON.stringify(true));
      } else {
        console.error('Missing expected data in API response.');
        throw new Error('Incomplete API response');
      }
    } catch (err) {
      console.error('Error during login:', err);
      Alert.alert('Login Error', err.message);
    }
  };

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

export default Login;
