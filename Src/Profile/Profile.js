import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Pressable,
  Linking,
  ScrollView,
  Modal,
  BackHandler,
  TouchableWithoutFeedback,
} from 'react-native';
import colors from '../Themes/Colors';
import fonts from '../Themes/Fonts';
import FastImage from 'react-native-fast-image';
import {Alert} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import ProfileStyles from './ProfileStyles';
import {rHeight, rWidth} from '../Themes/pixals';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import apiConfig from '../Api/ApiConfig';
import {getRequest} from '../Api/ApiCall';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Dialog from 'react-native-dialog';
import SelectAddressstyles from '../SelectAddress/SelectAddressstyles';
import {Avatar} from '@rneui/themed';
const Profile = () => {
  const navigation = useNavigation();
  const [userDetails, setUserDetails] = useState();
  const [visible, setVisible] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [mobileNumber, setMobileNumber] = useState('');
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  useEffect(() => {
    setMobileNumber('');
  }, []);
  useEffect(() => {
    const backAction = () => {
      navigation.navigate('Home');
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, [navigation]);
  const logOut = async () => {
    try {
      // Remove items from AsyncStorage instead of setting them with undefined values
      await AsyncStorage.removeItem('UserLogin');
      await AsyncStorage.removeItem('IsLoggedIn');
      await AsyncStorage.removeItem('Access_Token');
      await AsyncStorage.removeItem('Coupons');
      // await AsyncStorage.removeItem('CartData');
      // await AsyncStorage.removeItem('OTP')
      // Navigate to Login screen
      setMobileNumber('');
    } catch (error) {
      console.log('Error during logout:', error);
    } finally {
      navigation.navigate('NumberLogin');
    }
  };
  useFocusEffect(
    useCallback(() => {
      getUserDetails();
    }, []),
  );
  useEffect(() => {
    getUserDetails();
  }, []);
  const getUserDetails = async () => {
    const userLoginData = JSON.parse(await AsyncStorage.getItem('UserLogin'));
    const {userId} = userLoginData;
    try {
      const userdata = await getRequest(
        `${apiConfig.base_Url}${apiConfig.postUser_ByID(userId)}`,
      );

      setUserDetails(userdata);
    } catch (err) {
      console.log(err, 'err');
    }
  };
  const handleLogout = () => {
    Alert.alert('!Alert', 'Do you want to logout?', [
      {
        text: 'No',
        style: 'cancel',
        onPress: () => console.log('Cancel Pressed'),
        style: 'cancel',
      },
      {
        text: 'Yes',
        onPress: () => logOut(),
        style: 'default',
      },
    ]);
  };
  return (
    <View style={ProfileStyles.container}>
      <View style={[ProfileStyles.header]}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <TouchableOpacity
            onPress={() => {
              navigation.goBack();
            }}>
            <Image
              source={require('../Assets/leftarrow.png')}
              style={{height: rHeight(30), width: rWidth(30)}}
            />
          </TouchableOpacity>
          <Text
            style={[
              ProfileStyles.accountTxt,
              {color: '#fff', fontSize: rWidth(22), marginLeft: rWidth(12)},
            ]}>
            Profile
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => {
            if (userDetails) {
              navigation.navigate(
                'ProfileEditDetails',
                {userDetails: userDetails},
                {fromProfile: true},
              );
            } else {
              setModalMessage('Please login to edit Profile');
              setShowRegisterModal(true);
            }
          }}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: rHeight(20),
          }}>
          <View style={[ProfileStyles.profile]}>
            {userDetails?.profileImage && !imageError ? (
              <FastImage
                source={{
                  uri: `${apiConfig.base_Url}${apiConfig.upload}${encodeURI(
                    userDetails.profileImage,
                  )}`,
                }}
                style={[ProfileStyles.image,{borderRadius: 65 / 2,width: 65,
      height: 65,  
  borderWidth: 1,
  borderColor: '#D95D39',
  }]}
                resizeMode="cover"
                onError={() => setImageError(true)}
              />
            ) : (
              <Avatar
                size={65}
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

            <View style={ProfileStyles.profileText}>
              <Text style={ProfileStyles.text1}>
                {userDetails?.userName ? userDetails.userName : 'SriRudra User'}
              </Text>
              <Text style={ProfileStyles.text2}>
                {userDetails?.mobileNumber}
              </Text>
            </View>
          </View>
          <Image
            source={require('../Assets/ArrowRi.png')}
            style={ProfileStyles.right}
          />
        </TouchableOpacity>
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
                {modalMessage}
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
                <Text style={{color: '#fff', paddingVertical: rHeight(8)}}>
                  Login
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
      <ScrollView style={{marginBottom: rHeight(180)}}>
        <View
          style={[
            ProfileStyles.main,
            {marginBottom: rHeight(16), margin: 16, borderRadius: 12},
          ]}>
          <Text style={ProfileStyles.accountTxt}>Account</Text>
          <View style={ProfileStyles.sub}>
            <Pressable
              onPress={() => {
                if (userDetails) {
                  navigation.navigate('Orders');
                } else {
                  setModalMessage('Please login to place orders.');
                  setShowRegisterModal(true);
                }
              }}>
              <View style={ProfileStyles.imgs}>
                <View
                  style={{
                    padding: 5,
                    backgroundColor: 'rgba(247, 124, 0, 0.07)',
                    marginRight: rWidth(10),
                    borderRadius: rWidth(18),
                  }}>
                  <Image
                    source={require('../Assets/info-circle.png')}
                    style={ProfileStyles.img}
                  />
                </View>
                <Text style={ProfileStyles.orderTxt}>Orders</Text>
              </View>
            </Pressable>
          </View>
          <View style={ProfileStyles.sub}>
            <TouchableOpacity
              onPress={() => {
                if (userDetails) {
                  navigation.navigate('SelectAddress');
                } else {
                  setModalMessage('Please login to save Address.');
                  setShowRegisterModal(true);
                }
              }}>
              <View style={ProfileStyles.imgs}>
                <View
                  style={{
                    padding: 5,
                    backgroundColor: 'rgba(247, 124, 0, 0.07)',
                    marginRight: rWidth(10),
                    borderRadius: rWidth(18),
                  }}>
                  <Image
                    source={require('../Assets/location.png')}
                    style={ProfileStyles.img}
                  />
                </View>
                <Text style={ProfileStyles.orderTxt}>Saved Addresses</Text>
              </View>
            </TouchableOpacity>
          </View>
          <View style={[ProfileStyles.sub, {borderBottomWidth: 0}]}>
            <TouchableOpacity
              onPress={() => {
                if (userDetails) {
                  navigation.navigate('Notifications');
                } else {
                  setModalMessage('Please login for Notifications.');
                  setShowRegisterModal(true);
                }
              }}>
              <View style={ProfileStyles.imgs}>
                <View
                  style={{
                    padding: 5,
                    backgroundColor: 'rgba(247, 124, 0, 0.07)',
                    marginRight: rWidth(10),
                    borderRadius: rWidth(18),
                  }}>
                  <Image
                    source={require('../Assets/notification-status.png')}
                    style={ProfileStyles.img}
                  />
                </View>
                <Text style={ProfileStyles.orderTxt}>Notifications</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
        {/* bottom More */}
        <View
          style={[
            ProfileStyles.main,
            {
              marginBottom: rHeight(16),
              borderRadius: 12,
              marginLeft: rWidth(16),
              marginRight: rWidth(16),
            },
          ]}>
          <Text style={ProfileStyles.accountTxt}>More</Text>

          <View style={ProfileStyles.sub}>
            <Pressable
              onPress={() => {
                // Linking.openURL('http://20.198.5.41:9326/#/Aboutus');
                navigation.navigate('AboutUs');
              }}>
              <View style={ProfileStyles.imgs}>
                <View
                  style={{
                    padding: 5,
                    backgroundColor: 'rgba(247, 124, 0, 0.07)',
                    marginRight: rWidth(10),
                    borderRadius: rWidth(18),
                  }}>
                  <Image
                    source={require('../Assets/verify.png')}
                    style={ProfileStyles.img}
                  />
                </View>
                <Text style={ProfileStyles.orderTxt}>About us</Text>
              </View>
            </Pressable>
          </View>
          <View style={ProfileStyles.sub}>
            <Pressable
              onPress={() => {
                // Linking.openURL('http://20.198.5.41:9326/#/shippingpolicy');
                navigation.navigate('ShippingPolicy');
              }}>
              <View style={ProfileStyles.imgs}>
                <View
                  style={{
                    padding: 5,
                    backgroundColor: 'rgba(247, 124, 0, 0.07)',
                    marginRight: rWidth(10),
                    borderRadius: rWidth(18),
                  }}>
                  <Image
                    source={require('../Assets/Shipping.png')}
                    style={ProfileStyles.img}
                  />
                </View>
                <Text style={ProfileStyles.orderTxt}>Shipping Policy</Text>
              </View>
            </Pressable>
          </View>
          <View style={ProfileStyles.sub}>
            <Pressable
              onPress={() => {
                // Linking.openURL('http://20.198.5.41:9326/#/termsandconditons');
                navigation.navigate('Terms');
              }}>
              <View style={ProfileStyles.imgs}>
                <View
                  style={{
                    padding: 5,
                    backgroundColor: 'rgba(247, 124, 0, 0.07)',
                    marginRight: rWidth(10),
                    borderRadius: rWidth(18),
                  }}>
                  <Image
                    source={require('../Assets/Terms.png')}
                    style={ProfileStyles.img}
                  />
                </View>

                <Text style={ProfileStyles.orderTxt}>Terms and Conditions</Text>
              </View>
            </Pressable>
          </View>
          <View style={ProfileStyles.sub}>
            <Pressable
              onPress={() => {
                // Linking.openURL('http://20.198.5.41:9326/#/Contactus');
                navigation.navigate('Help');
              }}>
              <View style={ProfileStyles.imgs}>
                <View
                  style={{
                    padding: 5,
                    backgroundColor: 'rgba(247, 124, 0, 0.07)',
                    marginRight: rWidth(10),
                    borderRadius: rWidth(18),
                  }}>
                  <Image
                    source={require('../Assets/Contact.png')}
                    style={ProfileStyles.img}
                  />
                </View>

                <Text style={ProfileStyles.orderTxt}>Contact Us</Text>
              </View>
            </Pressable>
          </View>
          <View style={ProfileStyles.sub}>
            <Pressable
              onPress={() => {
                // Linking.openURL('http://20.198.5.41:9326/#/PrivacPolicy');
                navigation.navigate('PrivacyPolicy');
              }}>
              <View style={ProfileStyles.imgs}>
                <View
                  style={{
                    padding: 5,
                    backgroundColor: 'rgba(247, 124, 0, 0.07)',
                    marginRight: rWidth(10),
                    borderRadius: rWidth(18),
                  }}>
                  <Image
                    source={require('../Assets/Privacy.png')}
                    style={ProfileStyles.img}
                  />
                </View>

                <Text style={ProfileStyles.orderTxt}>Privacy Policy</Text>
              </View>
            </Pressable>
          </View>
          {/* <View style={ProfileStyles.sub}>
          <Pressable
            onPress={() => {
              navigation.navigate('Help');
            }}>
            <View style={ProfileStyles.imgs}>
              <View
                style={{
                  padding: 5,
                  backgroundColor: 'rgba(247, 124, 0, 0.07)',
                  marginRight: rWidth(10),
                  borderRadius: rWidth(18),
                }}>
                <Image
                  source={require('../Assets/info-circle.png')}
                  style={ProfileStyles.img}
                />
              </View>

              <Text style={ProfileStyles.orderTxt}>Help Center</Text>
            </View>
          </Pressable>
        </View> */}
          <View style={[ProfileStyles.sub, {borderBottomWidth: 0}]}>
            <TouchableOpacity onPress={() => handleLogout()}>
              <View style={ProfileStyles.imgs}>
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
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};
export default Profile;
