import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  TextInput,
  StatusBar,
  Alert,
  ScrollView,
  BackHandler,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import styles from '../Forgotpassword/styles';
import constStyles from '../Themes/ConstStyles';
import {useNavigation} from '@react-navigation/native';
import fonts from '../Themes/Fonts';
import {postRequest} from '../Api/ApiCall';
import {rHeight} from '../Themes/pixals';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiConfig from '../Api/ApiConfig';

const Password = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');

  const handleInputChange = value => {
    setEmail(value);
    if (value.includes('@')) {
      setEmailError('');
    }
  };

  const validateEmail = email => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleGetOtp = async () => {
    if (!email.trim()) {
      setEmailError('Please enter your email');
      return;
    }

    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address');
      return;
    }

    try {
      // Make the API request and log the result directly
      const result = await postRequest(
        `${apiConfig.base_Url}forgot_password/forgotpasswordbyUsers?mailid=${email}`,
        {},
      );

      // Check if the result is a success message string
      if (typeof result === 'string' && result.includes('SENT')) {
        Alert.alert('Link Sent', 'Link has been sent to your email address.', [
          {
            text: 'OK',
            onPress: () => {
              navigation.navigate('LoginUser');
            },
          },
        ]);
      } else {
        console.log(
          'API Response Error:',
          result.message || 'Something went wrong',
        );
        Alert.alert(
          'Error',
          result.message || 'Something went wrong, please try again.',
        );
      }
    } catch (error) {
      console.error('Network or API Exception:', error);
      Alert.alert(
        'Network Error',
        'Unable to connect to the server. Please check your connection and try again.',
      );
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
    <View style={styles.main_Container}>
      <StatusBar
        barStyle="dark-content"
        hidden={false}
        backgroundColor="#F77C00"
        translucent={true}
      />
      <ScrollView>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('Login');
            }}>
            <Icon name="arrow-back-ios-new" size={24} style={styles.icons} />
          </TouchableOpacity>
          <Text style={styles.title}>Forgot Password</Text>
        </View>
        <Image source={require('../Assets/forgot.png')} style={styles.image} />
        <Text style={styles.text}>Forgot Password?</Text>
        <Text style={styles.text1}>
          Don’t worry! It happens. Please enter the email address associated
          with your account.
        </Text>
        <Text style={styles.text2}>Email Address</Text>
        <TextInput
          placeholder="Enter Email"
          placeholderTextColor={'#000'}
          style={[
            styles.input,
            emailError ? {borderColor: 'red', borderWidth: 1} : null,
          ]}
          value={email}
          onChangeText={handleInputChange}
        />
        {emailError ? <Text style={styles.error}>{emailError}</Text> : null}
        <View>
          <TouchableOpacity style={constStyles.button} onPress={handleGetOtp}>
            <Text
              style={{
                fontSize: rHeight(20),
                fontFamily: fonts.Font_500,
                color: '#fff',
              }}>
              Submit
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default Password;
