import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
  StatusBar,
  ActivityIndicator,
  BackHandler,
  ScrollView,
} from 'react-native';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import colors from '../Themes/Colors';
import NotificationStyles from './NotificationStyles';
import {getRequest} from '../Api/ApiCall';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiConfig from '../Api/ApiConfig';
import {rHeight, rWidth} from '../Themes/pixals';
const Notification = () => {
  const navigation = useNavigation();
  const [notification, setNotification] = useState([]);

  const [loading, setLoading] = useState(true);
  useFocusEffect(
    useCallback(() => {
      fetchNotifications();
    }, []),
  );
  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const userLoginData = JSON.parse(await AsyncStorage.getItem('UserLogin'));
      const {userId} = userLoginData;

      const response = await getRequest(
        `${apiConfig.base_Url}Notifications/${userId}/flag`,
      );

      setNotification(response || []);
    } catch (error) {
      console.error('Failed to fetch notifications:', error);
    } finally {
      setLoading(false);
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
        <Text style={NotificationStyles.headerText}>Notifications</Text>
      </View>
      <ScrollView style={{}}>
        {loading ? (
          <ActivityIndicator size="large" color={colors.primary} />
        ) : notification.length === 0 ? (
          <View style={NotificationStyles.emptyContainer}>
            <Image
              style={{width: rWidth(220), height: rHeight(180)}}
              source={require('../Assets/cart.png')}
            />
            <Text style={NotificationStyles.emptyText}>
              No notifications are available.
            </Text>
          </View>
        ) : (
          <FlatList
            contentContainerStyle={{paddingBottom: 50}}
            data={notification}
            renderItem={({item}) => (
              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  borderBottomWidth: 1,
                  borderBottomColor: '#E1E6EF',
                  paddingHorizontal: 16,
                  paddingVertical: 16,
                }}
                onPress={() => {
                  navigation.navigate('Notify', {
                    notificationId: item.notificationId,
                  });
                }}>
                {item.isRead === false && (
                  <View
                    style={{
                      right: rWidth(10),
                      top: rHeight(10),
                      width: rWidth(20),
                      height: rHeight(20),
                      backgroundColor: 'green',
                      borderWidth: 2,
                      borderColor: '#fff',
                      borderRadius: 22,
                      alignItems: 'center',
                      position: 'absolute',
                    }}>
                    <Text
                      style={{
                        color: '#fff',
                        fontSize: 12,
                        fontWeight: '500',
                      }}>
                      1
                    </Text>
                  </View>
                )}
                <View style={NotificationStyles.textContainer}>
                  <Image
                    source={require('../Assets/notification-status.png')}
                    style={NotificationStyles.img}
                  />
                </View>
                <View style={{paddingLeft: 12, flex: 1}}>
                  <Text style={NotificationStyles.lorem}>
                    {item.notificationTittle}
                  </Text>
                  <Text style={NotificationStyles.ipsum}>
                    {item.notificationDescription}
                  </Text>
                </View>
                {/* <Text style={NotificationStyles.date}>
                {moment(item.notifiedTime).format('MMM DD, YYYY')}
              </Text> */}
              </TouchableOpacity>
            )}
            keyExtractor={item => item.notificationId.toString()}
            showsVerticalScrollIndicator={false}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Notification;
