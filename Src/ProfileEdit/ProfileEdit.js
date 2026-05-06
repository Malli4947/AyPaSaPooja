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
  TouchableWithoutFeedback,
} from 'react-native';
import React, {useState, useEffect} from 'react';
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
import axios from 'axios';
import FastImage from 'react-native-fast-image';
const ProfileEdit = () => {
  const navigation = useNavigation();
  const [avatarUri, setAvatarUri] = useState(null);

  const [closeIconHeight, setCloseIconHeight] = useState(0);
  const [emailError, setEmailError] = useState(false);
  const [filepath, setFilePath] = useState('');

  const [userNameError, setUserNameError] = useState(false);
  const [inputStates, setInputStates] = useState({
    input1: {focused: false, value: ''}, // Email
    input4: {focused: false, value: ''}, // Full Name
  });
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [isButtonDisabled, setIsButtonDisabled] = useState(true); // State to manage button enable/disable
  const [userGenderName, setUserGenderName] = useState('Male');
  const [selectedGender, setSelectedGender] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);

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
      } else if (response.errorCode) {
      } else {
        setAvatarUri(response.assets[0].uri);
        upload(response.assets[0].uri);
      }
    });
  };

  const openGallery = () => {
    launchImageLibrary({mediaType: 'photo'}, response => {
      if (response.didCancel) {
      } else if (response.errorCode) {
      } else {
        setAvatarUri(response.assets[0].uri);
        upload(response.assets[0].uri); // Update the state with the selected image URI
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

      if (filePaths) {
        setFilePath(filePaths);
      }
    } catch (error) {
      console.error('Upload Error:', error.response?.data || error.message);
    }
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
      const alphabetRegex = /^[A-Za-z\s]*$/; // Allow only letters and spaces
      if (alphabetRegex.test(text)) {
        setInputStates(prevState => ({
          ...prevState,
          input4: {...prevState.input4, value: text},
        }));
        setUserNameError(false); // Reset error if input is valid
      } else {
        setUserNameError(true); // Show error if input is invalid
      }
    } else if (inputName === 'input1') {
      setInputStates(prevState => ({
        ...prevState,
        input1: {...prevState.input1, value: text},
      }));
      setEmailError(false); // Reset email error
    }
  };

  const isValidEmail = email => {
    const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    return emailRegex.test(email);
  };

  useEffect(() => {
    getUserData();
  }, []);
  const getUserData = async () => {
    try {
      const userLoginData = JSON.parse(await AsyncStorage.getItem('UserLogin'));

      const {userId} = userLoginData;
      const user = await getRequest(
        `${apiConfig.base_Url}${apiConfig.postUser_ByID(userId)}`,
      );

      if (user) {
        setInputStates({
          input1: {focused: false, value: user.email},
          input4: {focused: false, value: user.userName},
        });
        setFilePath(user.profileImage);
        // setAvatarUri(user.filepath);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };
  const postUser = async () => {
    const loginUserData = JSON.parse(await AsyncStorage.getItem('UserLogin'));
    const userId = loginUserData?.userId;

    if (!userId || userId === 'guest') {
      setShowRegisterModal(true);
      return;
    }

    // Validate name and email before proceeding
    if (
      inputStates.input4.value === '' ||
      inputStates.input4.value.length < 3 ||
      userNameError
    ) {
      setUserNameError(true);
      return;
    } else {
      setUserNameError(false);
    }

    if (!isValidEmail(inputStates.input1.value)) {
      setEmailError(true);
      return;
    }

    try {
      const obj = {
        userId: userId,
        userName: inputStates.input4.value,
        email: loginUserData.email,
        mobileNumber: loginUserData.mobileNumber,
        profileImage: filepath,
      };

      const res = await postRequest(
        `${apiConfig.base_Url}${apiConfig.postUser_ByID(userId)}`,
        obj,
      );

      if (res && res.success) {
        navigation.goBack(); // Navigate back only if the update is successful
      } else {
      }
    } catch (error) {
      console.log('Error:', error); // Log any errors
    }
  };

  const gender = [
    {label: 'Male', value: 0},
    {label: 'Female', value: 1},
    {label: 'Other', value: 2},
  ];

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
        <TouchableOpacity
          onPress={() => {
            // navigation.pop();

            navigation.goBack();
          }}>
          <Image
            source={require('../Assets/leftarrow.png')}
            style={SelectAddressstyles.arrow}
          />
        </TouchableOpacity>
        <Text style={[SelectAddressstyles.Text, {width: rWidth(280)}]}>
          Personal Details
        </Text>
      </View>
      <Modal
        visible={showRegisterModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowRegisterModal(false)}>
        <TouchableWithoutFeedback onPress={() => setShowRegisterModal(false)}>
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
            }}>
            <TouchableOpacity
              style={{
                backgroundColor: '#000',
                padding: 10,
                borderRadius: 20,
                marginBottom: rHeight(10),
              }}
              onPress={() => setShowRegisterModal(false)}>
              <Image
                source={require('../Assets/Close.png')}
                style={{width: 20, height: 20}}
              />
            </TouchableOpacity>
            <View
              style={{
                width: '80%',
                paddingHorizontal: rWidth(16),
                backgroundColor: 'white',
                borderRadius: 10,
                paddingVertical: rHeight(16),
                alignItems: 'center',
              }}>
              <Text
                style={{
                  fontFamily: fonts.Font_600,
                  fontSize: rWidth(14),
                  color: '#000',
                }}>
                Please login to add products to the cart.
              </Text>
              <TouchableOpacity
                style={{
                  backgroundColor: '#F77C00',
                  width: '50%',
                  alignItems: 'center',
                  borderRadius: 12,
                  alignSelf: 'center',
                  marginTop: rHeight(12),
                }}
                onPress={() => {
                  setShowRegisterModal(false); // Close modal
                  navigation.navigate('NumberLogin'); // Navigate to Sign screen
                }}>
                <Text
                  style={{
                    color: '#fff',
                    paddingVertical: rHeight(8),
                    fontFamily: fonts.Font_500,
                    fontSize: rWidth(14),
                  }}>
                 Login 
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
      <Pressable
        style={Styles.profileImage}
        onPress={() => {
          setModalVisible(true);
        }}>
        {filepath ? (
          <FastImage
            source={{
              uri:
                `${apiConfig.base_Url}` +
                `${apiConfig.upload}` +
                encodeURI(filepath),
            }}
            style={{
              width: 100, // Set the size according to your UI design
              height: 100,
              borderRadius: 50, // Make it round
            }}
            resizeMode="contain"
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

        <Icons
          name={'edit'}
          size={25}
          color="#F77C00"
          style={Styles.editIcon}
        />
      </Pressable>
      <View style={{marginTop: rHeight(20), padding: 16}}>
        <CustomInput
          placeholder={'Enter  name'}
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
            Please enter a valid name (only alphabets allowed).
          </Text>
        )}

        {/* <CustomInput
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
        {emailError && (
          <Text style={Signstyles.error}>Please Enter Valid Email</Text>
        )} */}
      </View>
      <View
        style={{
          flexDirection: flexVaraiables.ROW,
          alignItems: flexVaraiables.CENTER,
          marginLeft: rWidth(20),
          marginTop: rHeight(20),
        }}>
        {gender.map(item => (
          <React.Fragment key={item.value}>
            <RadioButton
              value={item.value}
              status={selectedGender === item.value ? 'checked' : 'unchecked'}
              onPress={() => {
                setSelectedGender(item.value), setUserGenderName(item.label);
              }}
              color={colors.BUTTON_COLOR}
              uncheckedColor={'#E1E6EF'}
            />
            <Text style={[Styles.genderName]}>{item.label}</Text>
          </React.Fragment>
        ))}
      </View>
      <View
        style={{position: flexVaraiables.ABSOLUTE, bottom: 20, width: '100%'}}>
        <TouchableOpacity
          onPress={async () => {
            const loginUserData = JSON.parse(
              await AsyncStorage.getItem('UserLogin'),
            );
            const userId = loginUserData?.userId;

            if (!userId || userId === 'guest') {
              setShowRegisterModal(true); // Show modal if user is guest or userId is null
            } else {
              postUser();
            }
          }}
          style={[Login_Styles.number_button, {width: '93%'}]}>
          <Text style={[Login_Styles.number_button_text]}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ProfileEdit;
