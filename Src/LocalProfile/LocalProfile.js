import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Pressable,
  Linking,
  ScrollView,
  Modal,
  TouchableWithoutFeedback,
  BackHandler,
} from 'react-native';
import colors from '../Themes/Colors';
import fonts from '../Themes/Fonts';
import FastImage from 'react-native-fast-image';
import {Alert} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import ProfileStyles from '../Profile/ProfileStyles';
import {rHeight, rWidth} from '../Themes/pixals';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import apiConfig from '../Api/ApiConfig';
import {getRequest} from '../Api/ApiCall';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Dialog from 'react-native-dialog';
import {Avatar} from '@rneui/themed';

const LocalProfile = () => {
  const navigation = useNavigation();
  const [userDetails, setUserDetails] = useState();

  const [visible, setVisible] = useState(false);
  const [mobileNumber, setMobileNumber] = useState('');
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  useEffect(() => {
    setMobileNumber('');
  }, []);

  const logOut = async () => {
    try {
      navigation.navigate('NumberLogin');
    } catch (error) {
      console.log('Error during logout:', error);
    }
  };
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
            setModalMessage('Please login to edit Profile');
            setShowRegisterModal(true);
          }}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: rHeight(20),
          }}>
          <View style={[ProfileStyles.profile]}>
            <Avatar
              size={65}
              rounded
              title={`SR`}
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

            <View style={ProfileStyles.profileText}>
              {/* <Text style={ProfileStyles.text1}>{userDetails?.userName}</Text> */}
              <Text style={ProfileStyles.text1}>Guest</Text>
              {/* <Text style={ProfileStyles.text2}>
               SriRudra
                </Text> */}
            </View>
          </View>
          <Image
            source={require('../Assets/ArrowRi.png')}
            style={ProfileStyles.right}
          />
        </TouchableOpacity>
      </View>
      {/* modal */}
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
                setModalMessage('Please login to place orders.');
                setShowRegisterModal(true);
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
                setModalMessage('Please login to save Address.');
                setShowRegisterModal(true);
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
                setModalMessage('Please login for Notifications.');
                setShowRegisterModal(true);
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

export default LocalProfile;
