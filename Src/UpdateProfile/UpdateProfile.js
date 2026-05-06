import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  TextInput,
  Modal,
  ScrollView,
  TouchableHighlight,
  Pressable,
  Alert,
  BackHandler,
} from 'react-native';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getRequest, postRequest} from '../Api/ApiCall';
import {Avatar} from '@rneui/themed';
import {useRef} from 'react';
import Icon1 from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon from 'react-native-vector-icons/AntDesign';
import {rHeight, rWidth} from '../Themes/pixals';
import apiConfig from '../Api/ApiConfig';
import fonts from '../Themes/Fonts';
import {useCallback} from 'react';
import EditStyles from '../ProfileEdit/EditStyles';
import {flexVaraiables} from '../Themes/FlexVariables';
import {color} from '@rneui/themed/dist/config';
import styles from '../Login/Styles';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import {PermissionsAndroid, Platform} from 'react-native';
import axios from 'axios';
import ProfileStyles from '../Profile/ProfileStyles';
import FastImage from 'react-native-fast-image';
import colors from '../Themes/Colors';
const UpdateProfile = ({route}) => {
  const navigation = useNavigation();
  const {poojariDetails} = route.params;
  const [isImageSelected, setIsImageSelected] = useState(false);
  console.log('isImageSelecteddd',isImageSelected);
  const [avatarUri, setAvatarUri] = useState();
  console.log('avatarUriiii',avatarUri);
  const [modalVisible, setModalVisible] = useState(false);
  const [filePath, setFilePath] = useState();
  console.log('filepathhhh', filePath);
  const [fullName, setFullName] = useState();
  const [mobileNumber, setMobileNumber] = useState();
  const [about, setAbout] = useState();
  const [address, setAddress] = useState();
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const [closeIconHeight, setCloseIconHeight] = useState(0);
  const [errors, setErrors] = useState({
    fullName: '',
    mobileNumber: '',
    email: '',
    about: '',
    address: '',
  });

  useEffect(() => {
    if (poojariDetails) {
      setFullName(poojariDetails.poojariName);
      setMobileNumber(poojariDetails.phoneNumber);
      setAbout(poojariDetails.poojariDescription);
      setAddress(poojariDetails.address);
    }
  }, [poojariDetails]);

  const openModal = () => {
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
  };

  const logOut = async () => {
    try {
      await AsyncStorage.removeItem('PoojariLogin');
      await AsyncStorage.removeItem('Access_Token');
      // await AsyncStorage.removeItem('OTP');

      navigation.navigate('NumberLogin');
    } catch (error) {
      console.log('Error during logout:', error);
    }
  };
 
  const validateAndSubmit = () => {
    if (!avatarUri && !poojariDetails?.image) {
      Alert.alert('Missing Image', 'Please upload a profile photo.');
      return;
    }
  
    const newErrors = {
      fullName: !fullName ? 'Full Name is required' : '',
      about: !about ? 'About section is required' : '',
      address: !address ? 'Address section is required' : '',
    };
  
    setErrors(newErrors);
  
    if (!Object.values(newErrors).some(error => error)) {
      console.log('Executing to post the poojari data: ');
      postPoojariData();
    }
  };

  
  const requestCameraPermission = async () => {
    try {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA,
          {
            title: 'Camera Permission',
            message: 'App needs access to your camera to take photos.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } else {
        return true;
      }
    } catch (err) {
      console.warn(err);
      return false;
    }
  };

  const openCamera = async () => {
    const hasCameraPermission = await requestCameraPermission();
    if (hasCameraPermission) {
      launchCamera(
        {
          mediaType: 'photo',
          cameraType: 'back',
          saveToPhotos: true,
        },
        response => {
          if (response && response.assets && response.assets[0]) {
            const imageUri = response.assets[0]?.uri;
            setAvatarUri(imageUri);
            setIsImageSelected(true);
            upload(imageUri);
          } else {
            console.log('No image selected or response is invalid');
          }
        },
      );
    } else {
      console.log('Camera permission denied');
    }
  };

  const openGallery = () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
      },
      response => {
        if (response && response.assets && response.assets[0]) {
          const imageUri = response.assets[0]?.uri;
          setAvatarUri(imageUri); // Set avatarUri with the selected image URI
          setIsImageSelected(true); // Update the state to show the selected image
          upload(imageUri); // Upload if needed
        } else {
          console.log('No image selected or response is invalid');
        }
      },
    );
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
        
      );

      const filePaths = response.data.filePath;
      setFilePath(filePaths);

      return filePaths;
    } catch (error) {
      console.error('Upload Error:', error.response || error.message);
    }
  };

  const handleLogout = () => {
    Alert.alert('!Alert', 'Do You Want To Logout?', [
      {
        text: 'No',
        style: 'cancel',
        onPress: () => console.log('Cancel Pressed'),
        style: 'cancel',
      },
      {
        text: 'Yes',
        onPress: () => logOut(),
      },
    ]);
  };
  const postPoojariData = async () => {
    try {
      const userLoginData = JSON.parse(
        await AsyncStorage.getItem('PoojariLogin')
      );
      const { poojariId } = userLoginData;
  
      let filePath = null;
      if (avatarUri) {
        const formData = new FormData();
        const fileExtension = avatarUri.split('.').pop();
        const timestamp = Date.now();
        const uniqueFileName = `profile_${poojariId}_${timestamp}.${fileExtension}`;
  
        formData.append('postedFile', {
          uri: avatarUri,
          type: `image/${fileExtension}`,
          name: uniqueFileName,
        });
  
        const uploadUrl = `${apiConfig.base_Url}Upload`;
  
        const uploadResponse = await axios.post(uploadUrl, formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer YOUR_ACCESS_TOKEN`, // Replace with real token
          },
        });
  
        if (uploadResponse.data?.filePath) {
          filePath = uploadResponse.data.filePath.replace(/\//g, '\\');
          console.log('Uploaded File Path:', filePath);
        } else {
          console.warn('⚠️ No filePath returned from image upload');
        }
      }
  
      const imageToSubmit = filePath || poojariDetails?.image || '---';
  
      // ⚠️ Show alert if image is still missing (--- is fallback)
      if (imageToSubmit === '---') {
        Alert.alert('Missing Image', 'Profile photo was not uploaded successfully.');
        return;
      }
  
      const updatedData = {
        poojariId: poojariId,
        poojariName: fullName,
        phoneNumber: mobileNumber,
        image: imageToSubmit,
        poojariDescription: about,
        address: address,
      };
  
      console.log('Update Payload:', updatedData);
  
      const response = await postRequest(
        `${apiConfig.base_Url}Poojaris/${poojariId}`,
        updatedData
      );
  
      console.log('Response:', response);
  
      if (response?.image) {
        console.log('✅ Updated Image URL:', response.image);
      } else {
        console.log('ℹ️ No image URL returned in response');
      }
  
      navigation.navigate('PoojaHome');
    } catch (error) {
      console.error(
        '❌ Error:',
        error.response ? error.response.data : error.message
      );
      Alert.alert('Error', 'An error occurred. Please try again.');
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
    <View style={{flex: 1, marginTop: rHeight(30)}}>
      <View style={[Styles.header]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image
            source={require('../Assets/ExpandLeft.png')}
            style={Styles.image}
          />
        </TouchableOpacity>
        <Text style={Styles.headerTxt}>Update your Profile</Text>
      </View>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={closeModal}>
        <View style={Styles.modalOverlay}>
          <TouchableOpacity onPress={() => setModalVisible(false)}>
            <Image
              source={require('../Assets/Close.png')}
              style={Styles.closeIcon}
            />
          </TouchableOpacity>

          <View style={Styles.modalContent}>
            {/* <Text style={Styles.modalTitle}>Choose an option</Text> */}
            <TouchableOpacity
              style={Styles.modalButton}
              onPress={() => {
                setModalVisible(false);
                openCamera();
              }}>
              <Icon name={'camera'} size={25} color="#F77C00" />

              <Text style={Styles.modalButtonText}>Take Photo</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={Styles.modalButton}
              onPress={() => {
                setModalVisible(false);
                openGallery();
              }}>
              <Icon1 name={'view-gallery'} size={25} color="#F77C00" />
              <Text style={Styles.modalButtonText}>Choose From Gallery</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      <ScrollView style={[Styles.main, {marginBottom: rHeight(10)}]}>
        <View style={EditStyles.profileImageContainer}>
          {isImageSelected || filePath ? ( // Use `filePath` if available
            <Image
              source={{
                uri: filePath
                  ? `${apiConfig.base_Url}${apiConfig.upload}${encodeURI(
                      filePath,
                    )}`
                  : avatarUri,
              }}
              style={{
                width: rWidth(110),
                height: rHeight(115),
                borderRadius: rWidth(60),
              }}
            />
          ) : poojariDetails.image ? (
            <Image
              source={{
                uri: poojariDetails.image.startsWith('Uploads')
                  ? `${apiConfig.base_Url}${apiConfig.upload}${encodeURI(
                      poojariDetails.image,
                    )}`
                  : poojariDetails.image,
              }}
              style={{
                width: rWidth(110),
                height: rHeight(115),
                borderRadius: rWidth(60),
              }}
            />
          ) : (
            <Avatar
              size={100}
              rounded
              title="SR"
              titleStyle={{
                color: colors.BUTTON_COLOR,
                fontSize: rWidth(18),
                fontFamily: fonts.Font_700,
              }}
              containerStyle={{
                backgroundColor: '#F0F5FF',
                borderColor: 'rgba(47, 111, 237, 0.15)',
                borderWidth: 1,
              }}
            />
          )}
          <TouchableOpacity style={EditStyles.editIcon} onPress={openModal}>
            <Image
              source={require('../Assets/Frame.png')}
              style={EditStyles.icon}
            />
          </TouchableOpacity>
        </View>
        <Text style={Styles.txt}>Full Name</Text>
        <TextInput
          style={[Styles.input, errors.fullName && Styles.errorBorder]}
          placeholder="Enter full name"
          placeholderTextColor="#000"
          value={fullName}
          onChangeText={text => {
            setFullName(text);
            setErrors({...errors, fullName: ''});
          }}
        />
        {errors.fullName ? (
          <Text style={Styles.errorText}>{errors.fullName}</Text>
        ) : null}

        <Text style={[Styles.txt, {marginTop: 16}]}>Mobile Number</Text>
        <TextInput
          style={[Styles.input, errors.mobileNumber && Styles.errorBorder]}
          placeholder="Enter your number"
          placeholderTextColor="#000"
          keyboardType="phone-pad"
          maxLength={10}
          value={mobileNumber}
          editable={false}
          onChangeText={text => {
            setMobileNumber(text);
            setErrors({...errors, mobileNumber: ''});
          }}
        />
        {errors.mobileNumber ? (
          <Text style={Styles.errorText}>{errors.mobileNumber}</Text>
        ) : null}

        <Text style={[Styles.txt, {marginTop: 16}]}>About</Text>
        <TextInput
          style={[Styles.input, errors.about && Styles.errorBorder]}
          placeholder="Description"
          placeholderTextColor="#000"
          value={about}
          onChangeText={text => {
            setAbout(text);
            setErrors({...errors, about: ''});
          }}
          multiline={true}
          numberOfLines={2}
        />
        {errors.about ? (
          <Text style={Styles.errorText}>{errors.about}</Text>
        ) : null}
        <Text style={[Styles.txt, {marginTop: 16}]}>Address</Text>
        <TextInput
          style={[
            Styles.input,
            errors.address && Styles.errorBorder,
            {marginBottom: rHeight(8)},
          ]}
          placeholder="Enter Your Address"
          placeholderTextColor="#000"
          keyboardType="address"
          value={address}
          onChangeText={text => {
            setAddress(text);
            setErrors({...errors, address: ''});
          }}
        />
        {errors.address ? (
          <Text style={[Styles.errorText, {marginTop: 2}]}>
            {errors.address}
          </Text>
        ) : null}
        <TouchableOpacity
          style={[
            ProfileStyles.imgs,
            {
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: rHeight(50),
            },
          ]}
          onPress={() => handleLogout()}>
          <View
            style={{
              padding: 5,
              backgroundColor: 'rgba(247, 124, 0, 0.07)',
              marginRight: rWidth(10),
              borderRadius: rWidth(18),
            }}>
            <Image
              source={require('../Assets/logout.png')}
              style={ProfileStyles.img}
            />
          </View>
          <Text style={[ProfileStyles.orderTxt]}>Log Out</Text>
        </TouchableOpacity>
      </ScrollView>
      <TouchableOpacity style={Styles.btn} onPress={validateAndSubmit}>
        <Text style={Styles.btnTxt}>Update</Text>
      </TouchableOpacity>
    </View>
  );
};

const Styles = StyleSheet.create({
  header: {
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: rHeight(10),
  },
  headerTxt: {
    fontFamily: 'Roboto-Medium',
    fontSize: rWidth(24),
    color: '#2A2A2A',
  },
  image: {
    width: rWidth(25),
    height: rHeight(25),
    marginRight: 5,
  },
  img: {
    width: rWidth(100),
    height: rHeight(100),
    alignSelf: 'center',
  },
  txt: {
    fontFamily: 'Lato',
    fontSize: 16,
    color: '#1D2433',
  },
  main: {padding: 16},
  input: {
    borderWidth: 1,
    borderColor: '#E1E6EF',
    borderRadius: 16,
    paddingHorizontal: 16,
    color: '#000',
  },
  btn: {
    backgroundColor: '#F77C00',
    alignItems: 'center',
    position: 'absolute',
    bottom: 10,
    marginHorizontal: 16,
    width: '90%',
    alignSelf: 'center',
    borderRadius: 16,
    paddingVertical: 12,
  },
  btnTxt: {
    fontFamily: fonts.Font_600,
    fontSize: 16,
    color: '#fff',
  },
  errorText: {
    fontSize: 12,
    color: 'red',
    marginTop: 4,
  },
  errorBorder: {
    borderColor: 'red',
  },
  modalCon: {
    // flex: 1,
    backgroundColor: 'rgba(27, 31, 39, 0.50)',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(27, 31, 39, 0.1)',
  },
  closeIcon: {
    width: rWidth(25),
    height: rHeight(25),
    backgroundColor: '#000',
    borderRadius: 16,
    padding: 16,
    alignSelf: 'center',
    marginBottom: rHeight(6),
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  modalTitle: {
    fontSize: 16,
    marginBottom: 10,
    fontFamily: fonts.Font_600,
    color: '#1D2433',
  },
  modalButtonText: {
    fontSize: 14,
    fontFamily: fonts.Font_400,
    color: '#444B5F',
    alignSelf: 'center',
    marginLeft: rWidth(16),
  },
  modalButton: {
    borderBottomColor: '#E1E6EF',
    width: `100%`,
    borderBottomWidth: 1,

    flexDirection: flexVaraiables.ROW,
    paddingBottom: rHeight(16),
    paddingTop: rHeight(16),
    paddingLeft: rWidth(16),
    paddingRight: rHeight(16),
    alignItems: flexVaraiables.CENTER,
  },
});

export default UpdateProfile;
