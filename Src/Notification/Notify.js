import {
  View,
  Text,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Image,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import NotificationStyles from './NotificationStyles';
import {getRequest} from '../Api/ApiCall';
import apiConfig from '../Api/ApiConfig';
import {useNavigation} from '@react-navigation/native';
import fonts from '../Themes/Fonts';
import {rHeight, rWidth} from '../Themes/pixals';
const Notify = ({route}) => {
  const navigation = useNavigation();
  const {notificationId} = route?.params;
  const [notification, setNotification] = useState([]);
  console.log(notification, 'notification');
  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const response = await getRequest(
        `${apiConfig.base_Url}Notifications/${notificationId}`,
      );

      setNotification(response);
    } catch (error) {
      console.error('Failed to fetch notifications:', error);
    }
  };

  return (
    <SafeAreaView style={NotificationStyles.container}>
      <StatusBar barStyle="dark-content" hidden={false} translucent={true} />
      <View style={NotificationStyles.headerContainer}>
        <TouchableOpacity
          onPress={() => {
            navigation.goBack();
          }}>
          <Image
            source={require('../Assets/leftarrow.png')}
            style={NotificationStyles.arrow}
          />
        </TouchableOpacity>
        <Text style={NotificationStyles.headerText}>Notification</Text>
      </View>
      <View
        style={{
          padding: 16,
        }}>
        <Text
          style={{
            color: '#000',
            fontSize: rWidth(14),
            fontFamily: fonts.Font_400,
            position: 'absolute',
            right: rWidth(20),
            top: rHeight(50),
          }}>
          {notification.notifiedTime}
        </Text>
        <View
          style={{
            borderWidth: 1,
            borderRadius: 16,
            width: '100%',
            borderColor: 'grey',
            marginTop: rHeight(100),
            padding: 12,
          }}>
          <Text
            style={{
              color: '#000',
              fontSize: 14,
              fontFamily: fonts.Font_600,
            }}>
            {notification.notificationTittle}
          </Text>
          <Text
            style={{
              color: 'grey',
              fontSize: 14,
              fontWeight: '500',
            }}>
            {notification.notificationDescription}
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Notify;
