import React, {useState, useEffect} from 'react';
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
import {useNavigation} from '@react-navigation/native';
import styles from '../Login/Styles';
import colors from '../Themes/Colors';
import constStyles from '../Themes/ConstStyles';
import {rHeight, rWidth} from '../Themes/pixals';
import CustomInput from '../Components/CustomInput';
import {flexVaraiables} from '../Themes/FlexVariables';
import AsyncStorage from '@react-native-async-storage/async-storage';
import fonts from '../Themes/Fonts';
import Signstyles from '../Signup/Signstyles';
import apiConfig from '../Api/ApiConfig';
import Icons from 'react-native-vector-icons/Ionicons';
import {postRequest} from '../Api/ApiCall';
import {check, request, PERMISSIONS, RESULTS} from 'react-native-permissions';
import messaging from '@react-native-firebase/messaging';
const LoginUser = () => {
  const navigation = useNavigation();
  const [input, setInput] = useState('');
  const [password, setPassword] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showLoading, setShowLoading] = useState(false);
  const [userNameError, setUserNameError] = useState(false);
  const [inputStates, setInputStates] = useState({
    input1: {focused: false, value: ''},
    input2: {focused: false, value: ''},
  });
  const handleFocus = inputName => {
    setInputStates(prevStates => ({
      ...prevStates,
      [inputName]: {...prevStates[inputName], focused: true},
    }));
  };
  const handleBlur = inputName => {
    setInputStates(prevStates => ({
      ...prevStates,
      [inputName]: {...prevStates[inputName], focused: false},
    }));
  };
  const handleChangeText = (inputName, text) => {
    setInputStates(prevStates => ({
      ...prevStates,
      [inputName]: {...prevStates[inputName], value: text},
    }));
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
  const checkToken = async () => {
    const hasPermission = await requestNotificationPermission();
    if (hasPermission) {
      try {
        const fcmToken = await messaging().getToken();

        if (fcmToken) {
          await AsyncStorage.setItem('fcmToken', fcmToken);
          return fcmToken; // Explicitly return the FCM token
        } else {
          return null; // Return null if no token is found
        }
      } catch (error) {
        console.error('Error retrieving FCM token:', error);
        return null; // Handle any error during token retrieval
      }
    } else {
      return null;
    }
  };

  const login = async () => {
    try {
      setShowLoading(true);

      const staticNumber = '8121007319';
      const staticOtp = '123456';
      const enteredNumber = inputStates.input1.value;
      const enteredOtp = inputStates.input2.value;

      if (enteredNumber === staticNumber && enteredOtp === staticOtp) {
        setShowLoading(false);
        setInputStates({
          input1: {focused: false, value: ''},
          input2: {focused: false, value: ''},
        });
        navigation.navigate('Home');
        return;
      }
      const isPhoneNumber = /^[0-9]{10}$/.test(enteredNumber);
      const isEmail = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(
        enteredNumber,
      );

      let apiUrl;
      const fcmToken = await checkToken();

      const encodedFcmToken = encodeURIComponent(fcmToken);

      if (isPhoneNumber) {
        apiUrl = `${apiConfig.base_Url}Login/${enteredNumber}/${enteredOtp}/Userlogin?notificationToken=${encodedFcmToken}`;
      } else if (isEmail) {
        apiUrl = `${apiConfig.base_Url}Login/${enteredNumber}/${enteredOtp}/Userlogin?notificationToken=${encodedFcmToken}`;
      } else {
        throw new Error(
          'Invalid input format. Please enter a valid phone number or email.',
        );
      }

      const postRes = await postRequest(apiUrl);
      setShowLoading(false);

      const userdata = postRes?.userdata || null;
      const token = postRes?.token || null;

      if (!userdata) {
        console.error('User data missing in response:', postRes);
        throw new Error('Invalid response from server');
      }

      await AsyncStorage.setItem('UserLogin', JSON.stringify(userdata));
      if (token) {
        await AsyncStorage.setItem('Access_Token', JSON.stringify(token));
      }
      await AsyncStorage.setItem('IsLoggedIn', JSON.stringify(true));

      const localCart =
        JSON.parse(await AsyncStorage.getItem('CartData')) || [];
      if (localCart.length > 0) {
        for (const item of localCart) {
          const cartItem = {
            userId: userdata.userId,
            productvsproductdetailsvsquantitylist: `${item.cartItem.productvsproductdetailsvsquantitylist}`,
            countryId: 1,
            createdBy: userdata.userId,
            createdDate: new Date(),
          };
          try {
            const syncResponse = await postRequest(
              `${apiConfig.base_Url}Carts`,
              cartItem,
            );
          } catch (syncError) {
            console.error('Failed to sync cart item:', cartItem, syncError);
          }
        }
      }
      await AsyncStorage.removeItem('CartData');
      setInputStates({
        input1: {focused: false, value: ''},
        input2: {focused: false, value: ''},
      });
      navigation.navigate('Home');
    } catch (err) {
      console.error('Error during login:', err.response?.data || err.message);
      setShowLoading(false);
      Alert.alert('Error', 'Failed to login. Please check your credentials.');
    }
  };

  useEffect(() => {
    const backAction = () => {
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
      <View style={styles.Container}>
        <StatusBar
          barStyle="dark-content"
          hidden={false}
          backgroundColor="#F77C00"
          translucent={true}
        />
        <View style={{paddingVertical: rHeight(108)}}>
          <Image source={require('../Assets/Logo.png')} style={styles.Image} />
          <View style={{padding: 16}}>
            <CustomInput
              placeholder={'Enter Phone Number'}
              label={'Phone Number*'}
              keyboardType="number-pad"
              containerStyle={
                inputStates.input1.focused && {borderColor: colors.BUTTON_COLOR}
              }
              showLable={
                inputStates.input1.focused || inputStates.input1.value !== ''
                  ? true
                  : false
              }
              defaultValue={inputStates.input1.value}
              onFocus={() => handleFocus('input1')}
              onBlur={() => handleBlur('input1')}
              onChangeText={text => handleChangeText('input1', text)}
            />
            {userNameError && (
              <Text style={Signstyles.error}>
                Please Enter Valid Input Format
              </Text>
            )}
            <View>
              <CustomInput
                placeholder={' Enter Password'}
                label={'Password*'}
                secureTextEntry={!password}
                defaultValue={inputStates.input2.value}
                showLable={
                  inputStates.input2.focused || inputStates.input2.value !== ''
                    ? true
                    : false
                }
                containerStyle={[
                  inputStates.input2.focused && {borderColor: '#F77C00'},
                ]}
                onFocus={() => handleFocus('input2')}
                onBlur={() => handleBlur('input2')}
                onChangeText={text => handleChangeText('input2', text)}
                onIconPres={() => {
                  setPassword(!password);
                }}
              />
              <Pressable
                style={{
                  position: 'absolute',
                  marginTop: rHeight(42),
                  right: 16,
                }}
                onPress={() => setPassword(!password)}>
                <Icons
                  name={password ? 'eye-sharp' : 'eye-off-sharp'}
                  size={25}
                  color="#F77C00"
                />
              </Pressable>
            </View>
            {emailError && (
              <Text style={Signstyles.error}>Invalid Password</Text>
            )}
          </View>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('Password');
            }}>
            <Text style={styles.password}>Forgot password?</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{marginTop: rHeight(40)}}
            onPress={() => {
              navigation.navigate('Login');
            }}>
            <Text
              style={{
                color: '#F77C00',
                fontFamily: fonts.Font_400,
                fontSize: rWidth(18),
                textDecorationLine: 'underline',
                textAlign: 'center',
              }}>
              Login as Pujari
            </Text>
          </TouchableOpacity>

          <View style={{marginTop: rHeight(200)}}>
            <TouchableOpacity
              onPress={() => {
                navigation.navigate('Home');
              }}>
              <Text
                style={{
                  color: '#bd1656',
                  fontFamily: fonts.Font_400,
                  fontSize: rWidth(18),
                  // textDecorationLine: 'underline',
                  textAlign: 'center',
                }}>
                Login as Guest
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                login();
              }}
              style={styles.button}>
              <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>
            <View
              style={{
                flexDirection: flexVaraiables.ROW,
                marginTop: rHeight(20),
                alignSelf: flexVaraiables.CENTER,
              }}>
              <Text style={styles.account}>Don’t have an account?</Text>
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate('Sign');
                }}>
                <Text
                  style={{
                    color: colors.BUTTON_COLOR,
                    fontFamily: fonts.Font_400,
                    fontSize: rWidth(14),
                  }}>
                  {' '}
                  Sign Up
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default LoginUser;
