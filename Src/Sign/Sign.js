import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StatusBar,
  ScrollView,
  Image,
  Pressable,
  Modal,
  BackHandler,
  TouchableHighlight,
  PermissionsAndroid,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {useState, useEffect} from 'react';
import Signstyles from '../Signup/Signstyles';
import constStyles from '../Themes/ConstStyles';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useNavigation} from '@react-navigation/native';
import colors from '../Themes/Colors';
import {rHeight, rWidth} from '../Themes/pixals';
import CustomInput from '../Components/CustomInput';
import Icons from 'react-native-vector-icons/Ionicons';
import Icons11 from 'react-native-vector-icons/Feather';
import Icon11 from 'react-native-vector-icons/AntDesign';
import Icon1 from 'react-native-vector-icons/MaterialCommunityIcons';
import {flexVaraiables} from '../Themes/FlexVariables';
import {postRequest} from '../Api/ApiCall';
import {Avatar} from '@rneui/themed';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import apiConfig from '../Api/ApiConfig';
import axios from 'axios';
import Styles from '../ProfileDetails/Styles';
import {check, request, PERMISSIONS, RESULTS} from 'react-native-permissions';
import messaging from '@react-native-firebase/messaging';
// import axios from 'axios';
const Sign = () => {
  const navigation = useNavigation();
  const [showLoading, setShowLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [userNameError, setUserNameError] = useState(false);
  const [mobileNumber, setMobileNumber] = useState(false);
  const [mobileNumberError, setMobileNumberError] = useState(false);
  const [numberError, setNumberError] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [avatarUri, setAvatarUri] = useState(null);
  const [closeIconHeight, setCloseIconHeight] = useState(0);

  const [inputStates, setInputStates] = useState({
    input1: {focused: false, value: ''},
    input2: {focused: false, value: ''},
    input3: {focused: false, value: ''},
    input4: {focused: false, value: ''},
    input5: {focused: false, value: ''},
  });
  useEffect(() => {
    const backAction = () => {
      navigation.navigate('LoginUser');
      return true;
    };
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );
    return () => backHandler.remove();
  }, [navigation]);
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
    if (inputName == 'input2' || inputName == 'input3') {
      setPasswordError(false);
    }
    if (inputName == 'input1') {
      setEmailError(false);
    }
    if (inputName == 'input4') {
      setUserNameError(false);
    }
    if (inputName == 'input5') {
      setMobileNumberError(false);
    }
    setInputStates(prevStates => ({
      ...prevStates,
      [inputName]: {...prevStates[inputName], value: text},
    }));
  };

  const isValidEmail = email => {
    const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    return emailRegex.test(email);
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
        console.log('fcmToken123333', fcmToken);
        if (fcmToken) {
          console.log(fcmToken, 'This is the FCM token:');
          await AsyncStorage.setItem('fcmToken', fcmToken);
          return fcmToken; // Explicitly return the FCM token
        } else {
          console.log('No FCM token found.');
          return null; // Return null if no token is found
        }
      } catch (error) {
        console.error('Error retrieving FCM token:', error);
        return null; // Handle any error during token retrieval
      }
    } else {
      console.log('Notification permissions not granted.');
      return null; // Return null if permissions are not granted
    }
  };

  const login = async () => {
    try {
      console.log(inputStates.input1, 'inputStates.input1--');

      if (
        inputStates.input4.value === '' ||
        inputStates.input4.value.length < 3
      ) {
        setUserNameError(true);
        return;
      }
      const alphabetRegex = /^[A-Za-z\s]*$/;
      if (!alphabetRegex.test(inputStates.input4.value)) {
        setUserNameError(true);
        return;
      }
      if (inputStates.input5.value === '') {
        setMobileNumberError(true);
        return;
      }
      if (!isValidEmail(inputStates.input1.value)) {
        setEmailError(true);
        return;
      }
      if (inputStates.input2.value === '' || inputStates.input3.value === '') {
        setPasswordError(true);
        return;
      }
      if (inputStates.input2.value !== inputStates.input3.value) {
        setPasswordError(true);
        return;
      }

      setShowLoading(true);

      // Ensure `checkToken` returns the FCM token
      const fcmToken = await checkToken();
      console.log('Retrieved FCM Token:', fcmToken);

      let obj = {
        userName: inputStates.input4.value,
        mobileNumber: inputStates.input5.value,
        password: inputStates.input2.value,
        email: inputStates.input1.value,
        createdDate: new Date(),
        roleId: 1,
        countryId: 1,
        notificationToken: fcmToken, // Assign the token here
      };

      console.log('💕 ~ file: Sign.js:111 ~ login ~ obj:', obj);

      const postRes = await postRequest(`${apiConfig.base_Url}Users`, obj);
      console.log('postRes = ', postRes);
      navigation.navigate('LoginUser');

      setTimeout(() => {
        setShowLoading(false);
      }, 1000);

      console.log(postRes, 'postRes');
    } catch (err) {
      setShowLoading(false);
      console.log('💕 ~ file: SignUp.js:101 ~ login ~ err:', err);
      if (err.response && err.response.status === 400) {
        Alert.alert(
          'Alert',
          'Phone number already exists. Please use a different one.',
        );
      } else {
        Alert.alert(
          'Error',
          'An unexpected error occurred. Please try again later.',
        );
      }
    }
  };

  return (
    <View style={constStyles.main_container}>
      <StatusBar
        barStyle="dark-content"
        hidden={false}
        backgroundColor="#F77C00"
        translucent={true}
      />

      <ScrollView>
        <View style={[Signstyles.header, {marginTop: rHeight(25)}]}>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('LoginUser');
            }}>
            <Icon
              name="arrow-back-ios-new"
              size={24}
              style={{marginTop: rHeight(5), color: '#fff'}}
            />
          </TouchableOpacity>
          <Text style={Signstyles.title}>Register</Text>
        </View>
        <View style={{padding: 16}}>
          <Image
            source={require('../Assets/Logo.png')}
            style={{
              width: rWidth(220),
              height: rHeight(150),
              marginTop: rHeight(10),
              alignSelf: flexVaraiables.CENTER,
            }}
          />

          <CustomInput
            placeholder={'Enter name'}
            label={'Full Name*'}
            containerStyle={[
              inputStates.input4.focused && {borderColor: '#F77C00'},
              userNameError && {borderColor: 'red'},
            ]}
            showLable={
              inputStates.input4.focused || inputStates.input4.value !== ''
                ? true
                : false
            }
            defaultValue={inputStates.input4.value}
            onFocus={() => handleFocus('input4')}
            onBlur={() => handleBlur('input4')}
            onChangeText={text => handleChangeText('input4', text)}
          />
          {userNameError && (
            <Text style={Signstyles.error}>
              Please Enter a Valid Name (Alphabets Only)
            </Text>
          )}
          <CustomInput
            maxLength={10}
            placeholder={' Enter Mobile Number'}
            label={'Mobile Number*'}
            containerStyle={[
              inputStates.input5.focused && {borderColor: '#F77C00'},
              mobileNumberError && {borderColor: 'red'},
            ]}
            showLable={
              inputStates.input5.focused || inputStates.input5.value !== ''
                ? true
                : false
            }
            defaultValue={inputStates.input5.value}
            onFocus={() => handleFocus('input5')}
            onBlur={() => handleBlur('input5')}
            onChangeText={text => handleChangeText('input5', text)}
            keyboardType={'phone-pad'}
          />
          {mobileNumberError && (
            <Text style={Signstyles.error}>
              Please Enter Valid Mobile Number
            </Text>
          )}

          <CustomInput
            placeholder={'Email Address'}
            label={'Email'}
            containerStyle={[
              inputStates.input1.focused && {borderColor: '#F77C00'},
              emailError && {borderColor: 'red'},
            ]}
            showLable={
              inputStates.input1.focused || inputStates.input1.value !== ''
                ? true
                : false
            }
            defaultValue={inputStates.input1.value}
            onFocus={() => handleFocus('input1')}
            onBlur={() => handleBlur('input1')}
            onChangeText={text => handleChangeText('input1', text)}
            keyboardType={'email-address'}
          />

          {emailError && (
            <Text style={Signstyles.error}>Invalid Email Formate</Text>
          )}
          <View>
            <CustomInput
              placeholder={' Enter Password'}
              label={'Password*'}
              secureTextEntry={!password}
              // secureTextEntry={!showPassword}
              defaultValue={inputStates.input2.value}
              showLable={
                inputStates.input2.focused || inputStates.input2.value !== ''
                  ? true
                  : false
              }
              containerStyle={[
                inputStates.input2.focused && {borderColor: '#F77C00'},
                passwordError && {borderColor: 'red'},
              ]}
              onFocus={() => handleFocus('input2')}
              onBlur={() => handleBlur('input2')}
              onChangeText={text => handleChangeText('input2', text)}
              onIconPres={() => {
                setPassword(!password);
              }}
            />
            <Pressable
              style={{position: 'absolute', marginTop: rHeight(42), right: 16}}
              onPress={() => setPassword(!password)}>
              <Icons
                name={password ? 'eye-sharp' : 'eye-off-sharp'}
                size={25}
                color="#F77C00"
              />
            </Pressable>
          </View>
          {passwordError && (
            <Text style={Signstyles.error}>Password cannot be empty. </Text>
          )}
          <View>
            <CustomInput
              placeholder={'Enter Confirm Password'}
              label={'Confirm Password*'}
              secureTextEntry={!showPassword}
              defaultValue={inputStates.input3.value}
              showLable={
                inputStates.input3.focused || inputStates.input3.value !== ''
                  ? true
                  : false
              }
              containerStyle={[
                inputStates.input3.focused && {borderColor: '#F77C00'},
                passwordError && {borderColor: 'red'},
              ]}
              onFocus={() => handleFocus('input3')}
              onBlur={() => handleBlur('input3')}
              onChangeText={text => handleChangeText('input3', text)}
              onIconPres={() => {
                setShowPassword(!showPassword);
              }}
            />
            <Pressable
              style={{position: 'absolute', marginTop: rHeight(42), right: 16}}
              onPress={() => setShowPassword(!showPassword)}>
              <Icons
                name={showPassword ? 'eye-sharp' : 'eye-off-sharp'}
                size={25}
                color="#F77C00"
              />
            </Pressable>
          </View>
          {passwordError && (
            <Text style={Signstyles.error}>
              Password is mismatching or cannot be empty
            </Text>
          )}
        </View>
        <View>
          <TouchableOpacity
            onPress={() => {
              login();
            }}
            style={constStyles.Primary_button}>
            <Text style={constStyles.Primary_buttonText}>Register</Text>
          </TouchableOpacity>
        </View>
        <View
          style={{flexDirection: 'row', marginTop: 20, alignSelf: 'center'}}>
          <Text style={Signstyles.register}>Already have an account?</Text>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('LoginUser');
            }}>
            <Text style={{color: colors.BUTTON_COLOR, marginLeft: 5}}>
              Login
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default Sign;
