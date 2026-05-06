import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Pressable,
  Linking,
  ScrollView,
  BackHandler,
  Alert,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
// import ProfileStyles from './ProfileStyles';
import {rHeight, rWidth} from '../Themes/pixals';
import {
  useNavigation,
  useFocusEffect,
  getFocusedRouteNameFromRoute,
} from '@react-navigation/native';
import apiConfig from '../Api/ApiConfig';
import {getRequest} from '../Api/ApiCall';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Dialog from 'react-native-dialog';
import ProfileStyles from '../Profile/ProfileStyles';
import PoojaHomeStyles from '../PoojaHome/PoojaHomeStyles';
import FastImage from 'react-native-fast-image';
import {Avatar} from '@rneui/themed';
import colors from '../Themes/Colors';

const Profile = () => {
  const navigation = useNavigation();
  const [userDetails, setUserDetails] = useState();
  const [visible, setVisible] = useState(false);
  const [poojariDetails, setPoojariDetails] = useState({});
  const handleCancel = () => {
    setVisible(false);
  };

  useEffect(() => {
    getPoojariData();
  }, []);
  useFocusEffect(
    useCallback(() => {
      getPoojariData();
    }, []),
  );
  const getPoojariData = async () => {
    try {
      const userLoginData = JSON.parse(await AsyncStorage.getItem('UserLogin'));
      const {poojariId} = userLoginData;
      const poojari = await getRequest(
        `${apiConfig.base_Url}Poojaris/${poojariId}`,
      );

      setPoojariDetails(poojari);
    } catch (error) {
      console.error('Error fetching poojari data:', error);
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
      },
    ]);
  };

  const logOut = async () => {
    try {
      setMobileNumber('');
      navigation.navigate('Login');
    } catch (error) {
      console.log('Error during logout:', error);
    }
  };

  useEffect(() => {
    const backAction = () => {
      navigation.navigate('PoojaHome');
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, [navigation]);

  return (
    <View style={ProfileStyles.container}>
      <View style={[ProfileStyles.header]}>
        <Text
          style={[
            ProfileStyles.accountTxt,
            {color: '#fff', fontSize: rWidth(22), paddingHorizontal: 16},
          ]}>
          Profile
        </Text>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate('UpdateProfile');
          }}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: rHeight(20),
          }}>
          <View style={[ProfileStyles.profile]}>
            {poojariDetails.image ? (
              <FastImage
                source={{
                  uri:
                    `${apiConfig.base_Url}${apiConfig.upload}` +
                    encodeURI(poojariDetails.image),
                }}
                style={ProfileStyles.image}
                resizeMode="contain"
              />
            ) : (
              <Image
                source={require('../Assets/Subramanyam.png')}
                style={ProfileStyles.image}
              />
            )}
            <View style={ProfileStyles.profileText}>
              <Text style={ProfileStyles.text1}>
                {poojariDetails.poojariName}
              </Text>
              <Text style={ProfileStyles.text2}>
                {poojariDetails?.phoneNumber}
              </Text>
            </View>
          </View>
          <Image
            source={require('../Assets/ArrowRi.png')}
            style={ProfileStyles.right}
          />
        </TouchableOpacity>
      </View>
      <ScrollView style={{marginBottom: rHeight(180)}}>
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
          {/* <Text style={ProfileStyles.accountTxt}>More</Text> */}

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
