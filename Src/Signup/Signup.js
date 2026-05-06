import React, {useState} from 'react';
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
  TouchableHighlight,
  PermissionsAndroid,
} from 'react-native';
import Signstyles from '../Signup/Signstyles';
import constStyles from '../Themes/ConstStyles';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useNavigation} from '@react-navigation/native';
import colors from '../Themes/Colors';
import {rHeight} from '../Themes/pixals';
import CustomInput from '../Components/CustomInput';
import Icons from 'react-native-vector-icons/Ionicons';
import Icons11 from 'react-native-vector-icons/Feather';
import {flexVaraiables} from '../Themes/FlexVariables';
import apiConfig from '../Api/ApiConfig';
import {postRequest} from '../Api/ApiCall';
import Styles from '../ProfileDetails/Styles';
import {Avatar} from '@rneui/themed';
import Icon11 from 'react-native-vector-icons/AntDesign';
import Icon1 from 'react-native-vector-icons/MaterialCommunityIcons';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import axios from 'axios';
const Signup = () => {
  const navigation = useNavigation();
  const [showLoading, setShowLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [userNameError, setUserNameError] = useState(false);
  const [numberError, setNumberError] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [avatarUri, setAvatarUri] = useState(null);
  const [closeIconHeight, setCloseIconHeight] = useState(0);
  const [filePath, setFilePath] = useState();
  console.log(filePath, 'filePath====');
  const [inputStates, setInputStates] = useState({
    input1: {focused: false, value: ''},
    input2: {focused: false, value: ''},
    input3: {focused: false, value: ''},
    input4: {focused: false, value: ''},
    input5: {focused: false, value: ''},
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
    console.log('text', text);
    if (inputName == 'input1') {
      setEmailError(false);
    }
    if (inputName == 'input2' || inputName == 'input3') {
      setPasswordError(false);
    }
    if (inputName == 'input4') {
      setUserNameError(false);
    }
    if (inputName == 'input5') {
      setNumberError(false);
    }
    setInputStates(prevStates => ({
      ...prevStates,
      [inputName]: {...prevStates[inputName], value: text},
    }));
  };
  const requestCameraPermission = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        {
          title: 'Camera Permission',
          message: 'This app needs access to your camera to take pictures.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (err) {
      console.warn(err);
      return false;
    }
  };

  const handleEditPress = async () => {
    if (Platform.OS === 'android') {
      const hasPermission = await requestCameraPermission();
      if (!hasPermission) {
        Alert.alert('Camera permission is required to take photos.');
        return;
      }
    }

    launchCamera({mediaType: 'photo', cameraType: 'back'}, response => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        console.log('ImagePicker Error: ', response.errorMessage);
      } else if (response.assets && response.assets.length > 0) {
        // Set the avatarUri after capturing the image and then upload the image
        const selectedUri = response.assets[0].uri;
        setAvatarUri(selectedUri);
        upload(selectedUri); // Trigger the upload function right after image selection
      }
    });
  };

  const openGallery = () => {
    launchImageLibrary({mediaType: 'photo'}, response => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorCode) {
        console.log('ImagePicker Error: ', response.errorMessage);
      } else if (response.assets && response.assets.length > 0) {
        // Set the avatarUri after capturing the image and then upload the image
        const selectedUri = response.assets[0].uri;
        setAvatarUri(selectedUri);
        upload(selectedUri); // Trigger the upload function right after image selection
      }
    });
  };

  const upload = async avatarUri => {
    try {
      if (!avatarUri) {
        Alert.alert('Error', 'No image selected');
        return;
      }

      const formData = new FormData();
      formData.append('postedFile', {
        uri: avatarUri,
        type: 'image/jpeg',
        name: 'avatar.jpg',
      });

      const response = await axios.post(
        `${apiConfig.base_Url}Upload`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer YOUR_ACCESS_TOKEN`,
          },
        },
      );
      const filePaths = response.data.filePath;
      setFilePath(filePaths);
      return filePaths;
    } catch (error) {
      console.error('Upload Error:', error.response || error.message);
    }
  };
  const login = async () => {
    try {
      console.log('Input States:', inputStates);

      // Input validations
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
        setNumberError(true);
        return;
      }

      if (inputStates.input2.value !== inputStates.input3.value) {
        setPasswordError(true);
        return;
      }

      // if (!avatarUri) {
      //   Alert.alert('Error', 'Please select an image.');
      //   return;
      // }

      setShowLoading(true);

      const obj = {
        poojariName: inputStates.input4.value,
        phoneNumber: inputStates.input5.value,
        email: inputStates.input1.value,
        password: inputStates.input2.value,
        image: filePath,
        createdDate: new Date(),
      };

      console.log('Payload:', obj);

      const postRes = await postRequest(`${apiConfig.base_Url}Poojaris`, obj);
      navigation.goBack();

      setTimeout(() => {
        setShowLoading(false);
      }, 1000);
    } catch (err) {
      setShowLoading(false);
      console.error('Error Details:', JSON.stringify(err, null, 2));

      if (err.response) {
        switch (err.response.status) {
          case 400:
            Alert.alert(
              'Alert',
              'Invalid input. Please check the details and try again.',
            );
            break;
          case 409:
            Alert.alert(
              'Conflict',
              'Phone number already exists. Please use different credentials.',
            );
            break;
          default:
            Alert.alert(
              'Error',
              'An unexpected error occurred. Please try again later.',
            );
        }
      } else {
        Alert.alert(
          'Network Error',
          'Please check your internet connection and try again.',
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
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          Alert.alert('Modal has been closed.');
          setModalVisible(!modalVisible);
        }}>
        <View style={[Styles.modalCon]}>
          <View style={Styles.overlay} />
          <TouchableHighlight
            activeOpacity={0.6}
            underlayColor={colors.light_disabled_background}
            onPress={() => {
              setModalVisible(false);
            }}
            style={[Styles.modalClose, {bottom: closeIconHeight + 16}]}>
            <Image
              source={require('../Assets/CloseIcon.png')}
              style={{
                width: 50, // Set the size according to your UI design
                height: 50,
                borderRadius: 50, // Make it round
              }}
            />
          </TouchableHighlight>
          <View
            onLayout={event => {
              const {height} = event.nativeEvent.layout;
              setCloseIconHeight(height);
            }}
            style={[Styles.modalView_1]}>
            <Pressable
              style={Styles.modal_view}
              onPress={() => {
                handleEditPress();
                setModalVisible(false);
              }}>
              <Icon11 name={'camera'} size={25} color="#F77C00" />

              <Text style={[Styles.photoText]}>Take Photo</Text>
            </Pressable>
            <Pressable
              style={Styles.modal_view}
              onPress={() => {
                setModalVisible(false);
                openGallery();
              }}>
              <Icon1 name={'view-gallery'} size={25} color="#F77C00" />
              <Text style={[Styles.photoText]}>Choose From Gallery</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
      <ScrollView>
        <View style={Signstyles.header}>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('LoginUser');
            }}>
            <Icon
              name="arrow-back-ios-new"
              size={24}
              style={{marginTop: rHeight(5)}}
            />
          </TouchableOpacity>
          <Text style={Signstyles.title}>Register</Text>
        </View>
        <View style={{padding: 16}}>
          <Pressable
            style={Styles.profileImage}
            onPress={() => {
              setModalVisible(true);
            }}>
            {avatarUri ? (
              <Image
                source={{uri: avatarUri}}
                style={{
                  width: 100, // Set the size according to your UI design
                  height: 100,
                  borderRadius: 50, // Make it round
                }}
              />
            ) : (
              <Avatar
                size={100}
                rounded
                title={`SR`}
                titleStyle={Styles.avatarText}
                containerStyle={[Styles.avatarContainer]}
              />
            )}

            <Icons11
              name={'edit'}
              size={25}
              color="#F77C00"
              style={Styles.editIcon}
            />
          </Pressable>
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
              numberError && {borderColor: 'red'},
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
          {numberError && (
            <Text style={Signstyles.error}>
              Please Enter Valid Mobile Number
            </Text>
          )}
          <CustomInput
            placeholder={'Email Address'}
            label={'Email*'}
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
                // passwordError && {borderColor: 'red'},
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
          {/* {emailError && (
            <Text style={Signstyles.error}>Invalid Email Formate</Text>
          )} */}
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
            <Text style={Signstyles.error}>Password is mismatching</Text>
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

export default Signup;
