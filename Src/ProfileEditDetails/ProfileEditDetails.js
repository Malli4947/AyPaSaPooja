import {
  View,
  Text,
  StatusBar,
  Image,
  TouchableOpacity,
  Pressable,
  PermissionsAndroid,
  Modal,
  TouchableHighlight,
  BackHandler,
  ScrollView,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {useRoute} from '@react-navigation/native';
import axios from 'axios';
import {Alert} from 'react-native';
import constStyles from '../Themes/ConstStyles';
import SelectAddressstyles from '../SelectAddress/SelectAddressstyles';
import {useNavigation} from '@react-navigation/native';
import {rHeight, rWidth} from '../Themes/pixals';
import {Avatar} from '@rneui/themed';
import Styles from '../ProfileDetails/Styles';
import Icons from 'react-native-vector-icons/Feather';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import CustomInput from '../Components/CustomInput';
import Login_Styles from '../NumberLogin/Login_Styles';
import Signstyles from '../Signup/Signstyles';
import {flexVaraiables} from '../Themes/FlexVariables';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiConfig from '../Api/ApiConfig';
import {postRequest, getRequest} from '../Api/ApiCall';
import {RadioButton} from 'react-native-paper';
import colors from '../Themes/Colors';
import Icon from 'react-native-vector-icons/AntDesign';
import Icon1 from 'react-native-vector-icons/MaterialCommunityIcons';
import fonts from '../Themes/Fonts';
const ProfileEditDetails = () => {
  const route = useRoute();
  const {userDetails} = route.params;
  console.log('userDetailssss', userDetails.profileImage);
  const {fromOtp, fromProfile} = route.params || {};
  const navigation = useNavigation();

  const [avatarUri, setAvatarUri] = useState(userDetails?.profileImage || null);
  console.log(avatarUri,'--')
  const [closeIconHeight, setCloseIconHeight] = useState(0);
  const [emailError, setEmailError] = useState(false);
  const [userNameError, setUserNameError] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [inputStates, setInputStates] = useState({
    input1: {focused: false, value: ''}, // Email
    input4: {focused: false, value: ''}, // Full Name
  });
  const [userGenderName, setUserGenderName] = useState('Male');
  const [selectedGender, setSelectedGender] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);
  const requestStoragePermission = async () => {
    try {
      if (Platform.OS === 'android') {
        const permission = PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE;

        const granted = await PermissionsAndroid.request(permission, {
          title: 'Storage Permission',
          message: 'App needs access to your storage to read photos.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        });

        // If permission is granted
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          return true;
        } else {
          // Permission denied
          Alert.alert(
            'Permission Denied',
            'You need to grant storage permission to use this feature.',
          );
          return false;
        }
      } else {
        return true; // For iOS, always return true as no permission is required for gallery access
      }
    } catch (err) {
      console.warn('Permission error:', err);
      return false;
    }
  };

  const requestCameraPermission = async () => {
    try {
      if (Platform.OS === 'android') {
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
      } else {
        return true; // iOS doesn't require explicit permission for camera
      }
    } catch (err) {
      console.warn('Camera permission error:', err);
      return false;
    }
  };
  // Handle taking a photo
  const handleEditPress = async () => {
    const hasPermission = await requestCameraPermission();
    if (!hasPermission) {
      Alert.alert(
        'Permission Denied',
        'Camera permission is required to take photos.',
      );
      return;
    }
    launchCamera(
      {
        mediaType: 'photo',
        cameraType: 'back',
        quality: 0.8,
        includeBase64: false,
      },
      response => {
        if (response.didCancel) {
        } else if (response.errorCode) {
          Alert.alert('Error', 'Failed to open gallery. Please try again.');
        } else if (response.assets && response.assets.length > 0) {
          const uri = response.assets[0].uri;
          setAvatarUri(uri);
        }
      },
    );
  };
  const openGallery = async () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        quality: 0.8,
        includeBase64: false,
      },
      response => {
        if (response.didCancel) {
        } else if (response.errorCode) {
          Alert.alert('Error', 'Failed to open gallery. Please try again.');
        } else if (response.assets && response.assets.length > 0) {
          const uri = response.assets[0].uri;
          setAvatarUri(uri);
        }
      },
    );
  };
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
    if (inputName === 'input4') {
      const alphabetRegex = /^[A-Za-z\s]*$/;
      if (alphabetRegex.test(text)) {
        setInputStates(prevState => ({
          ...prevState,
          input4: {...prevState.input4, value: text},
        }));
        setUserNameError(false);
      } else {
        setUserNameError(true);
      }
    } else if (inputName === 'input1') {
      setInputStates(prevState => ({
        ...prevState,
        input1: {...prevState.input1, value: text},
      }));
      setEmailError(false);
    }
  };
  const isValidEmail = email => {
    const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    return emailRegex.test(email);
  };
  useEffect(() => {
    setAvatarUri(userDetails?.profileImage)
    getUserData();
  }, [userDetails]);
  const getUserData = async () => {
    try {
      const userLoginData = JSON.parse(await AsyncStorage.getItem('UserLogin'));
      const {userId} = userLoginData;

      const user = await getRequest(
        `${apiConfig.base_Url}${apiConfig.postUser_ByID(userId)}`,
      );
      if (user) {
        setInputStates({
          input1: {focused: false, value: user.email || ''},
          input4: {focused: false, value: user.userName || ''},
        });
        const fullProfileImageUrl = `${apiConfig.base_Url}${apiConfig.upload}${encodeURI(
                    userDetails.profileImage,
                  )}`;
        setAvatarUri(fullProfileImageUrl);

        console.log('Profile Image URL:', fullProfileImageUrl);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };
const postUser = async () => {
  try {
    const userLoginData = JSON.parse(await AsyncStorage.getItem('UserLogin'));
    console.log('User Login Data:', userLoginData);

    const { userId, profileImage: existingProfileImage } = userLoginData;
    if (!inputStates.input1.value || !isValidEmail(inputStates.input1.value)) {
      Alert.alert("Invalid Email", "Please enter a valid email address.");
      return;
    }
    if (!avatarUri && !existingProfileImage) {
      Alert.alert('Error', 'Please upload a profile image.');
      console.log('Profile image not provided for first-time update');
      return;
    }

    let profileImageUrl = existingProfileImage || null;
    if (avatarUri) {
      const formData = new FormData();
      const fileExtension = avatarUri.split('.').pop();
      const timestamp = Date.now();
      const uniqueFileName = `profile_${userId}_${timestamp}.${fileExtension}`;
      const formattedUri =
        Platform.OS === 'android' ? `file://${avatarUri}` : avatarUri;
      formData.append('postedFile', {
        uri: formattedUri,
        type: `image/${fileExtension}`,
        name: uniqueFileName,
      });
      const uploadUrl = `${apiConfig.base_Url}Upload`;
      const uploadResponse = await axios.post(uploadUrl, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer YOUR_ACCESS_TOKEN`,
        },
      });
      if (uploadResponse.data?.filePath) {
        profileImageUrl = uploadResponse.data.filePath.replace(/\//g, '\\');
        console.log('Uploaded File Path:', profileImageUrl);
        setAvatarUri(profileImageUrl);
      } else {
        throw new Error('Image upload failed: No filePath in response');
      }
    }
    const obj = {
      userId,
      userName: inputStates.input4.value,
      email: inputStates.input1.value,
      mobileNumber: userLoginData.mobileNumber,
      profileImage: profileImageUrl || existingProfileImage || '---', // If no new image, keep the old one
    };
    console.log('Payload for Profile Update:', obj);

    const response = await postRequest(
      `${apiConfig.base_Url}${apiConfig.postUser_ByID(userId)}`,
      obj
    );
    console.log('Profile Update Response:', response);

    if (response) {
      console.log('Profile updated successfully, navigating to Home');
      navigation.navigate('Home');
    } else {
      Alert.alert('Error', 'Failed to update profile.');
      console.log('Profile update failed');
    }
  } catch (error) {
    console.error(
      'Error during profile update:',
      error.response ? error.response.data : error.message
    );
    Alert.alert('Error', 'An error occurred. Please try again.');
  }
};


  const gender = [
    {label: 'Male', value: 0},
    {label: 'Female', value: 1},
    {label: 'Other', value: 2},
  ];
  useEffect(() => {
    const backAction = () => {
      navigation.navigate('Profile');
      return true;
    };
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );
    return () => backHandler.remove();
  }, [navigation]);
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
              <Icon name={'camera'} size={25} color="#F77C00" />

              <Text style={[Styles.photoText]}>Take Photo</Text>
            </Pressable>
            {/* <Pressable style={Styles.modal_view} onPress={openGallery}> */}
            <TouchableOpacity
              style={Styles.modal_view}
              onPress={() => {
                setModalVisible(false);
                openGallery();
              }}>
              <Icon1 name={'view-gallery'} size={25} color="#F77C00" />
              <Text style={[Styles.photoText]}>Choose From Gallery</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      <View style={[SelectAddressstyles.Header, {paddingTop: rHeight(40)}]}>
 <View style={{flexDirection:'row',alignItems:'center'}}>
        <TouchableOpacity
                    onPress={() => {
                      navigation.navigate('Profile');
                    }}>
                    <Image
                      source={require('../Assets/leftarrow.png')}
                      style={{height: rHeight(30), width: rWidth(30)}}
                    />
                  </TouchableOpacity>

                  <Text style={{width: rWidth(280), fontSize: rWidth(16),
        fontFamily: fonts.Font_600,
        color: colors.WHITE,
        marginLeft: rWidth(10),}}>
          Personal Details
        </Text>
        </View>
      </View>
      <Pressable
        style={Styles.profileImage}
        onPress={() => setModalVisible(true)}>
        {avatarUri  ? (
  <Image
    source={{ uri: avatarUri }}
    style={{ width: 100, height: 100, borderRadius: 50 }}
    onError={() => {
      setImageError(true); 
      console.log('Error loading image, showing fallback avatar');
    }}
    resizeMode="cover" 
  />
) : (
  <Avatar
    size={100}
    rounded
    title="SR" // Placeholder text when no avatar
    titleStyle={Styles.avatarText}
    containerStyle={Styles.avatarContainer}
     resizeMode="cover"
  />
)}

        <Icons name="edit" size={25} color="#F77C00" style={Styles.editIcon} />
      </Pressable>
      <ScrollView style={{marginBottom: rHeight(80)}}>
        <View style={{marginTop: rHeight(20), padding: 16}}>
          <CustomInput
            placeholder={'Enter name'}
            label={'Full Name'}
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
            <Text style={Signstyles.error}>Please Enter Only Alphabets</Text>
          )}
          <CustomInput
            placeholder={'Email Address'}
            label={'Email*'}
            containerStyle={[
              inputStates.input1.focused && {borderColor: '#F77C00'},
              // emailError && {borderColor: 'red'},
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
          {/* {emailError && (
            <Text style={Signstyles.error}>Please Enter Valid Email</Text>
          )} */}
        </View>
       
      </ScrollView>
      <View
        style={{position: flexVaraiables.ABSOLUTE, bottom: 20, width: '100%'}}>
        <TouchableOpacity
          onPress={() => {
            postUser();
          }}
          style={[Login_Styles.number_button, {width: '93%'}]}>
          <Text style={[Login_Styles.number_button_text]}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
export default ProfileEditDetails;
