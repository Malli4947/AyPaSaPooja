import {
  View,
  Text,
  BackHandler,
  TouchableHighlight,
  StyleSheet,
} from 'react-native';
import React, {useState, useEffect, useCallback} from 'react';
import {
  NavigationContainer,
  useFocusEffect,
  useNavigation,
  getFocusedRouteNameFromRoute,
} from '@react-navigation/native';
// import Icon from 'react-native-vector-icons/FontAwesome';
import Icon1 from 'react-native-vector-icons/EvilIcons';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Login from './Src/Login/Login';
import Password from './Src/Forgotpassword/Password';
import Otp from './Src/OTP/Otp';
import Signup from './Src/Signup/Signup';
import HomePage from './Src/Home/HomePage';
import Categories from './Src/Categories/Categories';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Favourite from './Src/Favourites/Favourite';
import ProfileEdit from './Src/ProfileEdit/ProfileEdit';
import Cart from './Src/Cart/Cart';
import Profile from './Src/Profile/Profile';
import {rHeight, rWidth} from './Src/Themes/pixals';
import fonts from './Src/Themes/Fonts';
import colors from './Src/Themes/Colors';
import {flexVaraiables} from './Src/Themes/FlexVariables';
import Icon from 'react-native-vector-icons/Ionicons';
import Browse from './Src/Browse/Browse';
import Product from './Src/Product/Product';
import Address from './Src/Address/Address';
import SelectAddress from './Src/SelectAddress/SelectAddress';
import Mycart from './Src/Cart/Mycart';
import Orders from './Src/Orders/Orders';
import OrderDetails from './Src/Orders/OrderDetails';
import Splash from './Src/Splash/Splash';
import AboutUs from './Src/Aboutus/AboutUs';
import SendFeedback from './Src/SendFeedback/SendFeedback';
import Help from './Src/HelpCenter/Help';
import Explore from './Src/Explore/Explore';
import Coupons from './Src/Cart/Coupons';
import NumberLogin from './Src/NumberLogin/NumberLogin';
import ProfileDetails from './Src/ProfileDetails/ProfileDetails';
import GenerateList from './Src/GenerateList/GenerateList';
import PoojaHome from './Src/PoojaHome/PoojaHome';
import Dashboard from './Src/Dashboard/Dashboard';
import UpdateProfile from './Src/UpdateProfile/UpdateProfile';
import Pooja from './Src/Pooja/Pooja';
import PoojariLogin from './Src/PoojariLogin/PoojariLogin';
import PoojariEditDetails from './Src/PoojariEditDetails/PoojariEditDetails';
import Notification from './Src/Notification/Notifications';
import PoojariEditProfile from './Src/PoojariEditProfile/PoojariEditProfile';
import LoginUser from './Src/LoginUser/LoginUser';
import Sign from './Src/Sign/Sign';
import ForgotPassword from './Src/Password/ForgotPassword';
import PrivacyPolicy from './Src/PrivacyPolicy/PrivacyPolicy';
import Terms from './Src/Terms/Terms';
import ShippingPolicy from './Src/ShippingPolicy/ShippingPolicy';
import IntroScreen from './Src/IntroScreen/IntroScreen';
import LocalCart from './Src/LocalCart/LocalCart';
import {Badge} from '@rneui/themed';
import messaging from '@react-native-firebase/messaging';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getRequest, postRequest} from './Src/Api/ApiCall';
import apiConfig from './Src/Api/ApiConfig';
import LocalProfile from './Src/LocalProfile/LocalProfile';
import NotificationController from './Src/Components/Notification';
import {check, request, PERMISSIONS, RESULTS} from 'react-native-permissions';
import Notify from './Src/Notification/Notify';
import ProfileEditDetails from './Src/ProfileEditDetails/ProfileEditDetails';
import HomeCategory from './Src/HomeCategory/HomeCategory';
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const requestNotificationPermission = async () => {
  try {
    if (Platform.OS === 'android') {
      const permission = await check(PERMISSIONS.ANDROID.POST_NOTIFICATIONS);

      if (permission === RESULTS.DENIED || permission === RESULTS.BLOCKED) {
        const result = await request(PERMISSIONS.ANDROID.POST_NOTIFICATIONS);
        return result === RESULTS.GRANTED;
      }
      return permission === RESULTS.GRANTED;
    } else if (Platform.OS === 'ios') {
      const permission = await messaging().hasPermission();
      if (permission === messaging.AuthorizationStatus.NOT_DETERMINED) {
        const result = await messaging().requestPermission();
        return (
          result === messaging.AuthorizationStatus.AUTHORIZED ||
          result === messaging.AuthorizationStatus.PROVISIONAL
        );
      }
      return (
        permission === messaging.AuthorizationStatus.AUTHORIZED ||
        permission === messaging.AuthorizationStatus.PROVISIONAL
      );
    }
  } catch (error) {
    console.error('Notification permission error:', error);
    return false;
  }
};
const checkToken = async () => {
  const hasPermission = await requestNotificationPermission();
  if (hasPermission) {
    const fcmToken = await messaging().getToken();
    if (fcmToken) {
      console.log(fcmToken, 'This is the FCM token:');
      await AsyncStorage.setItem('fcmToken', fcmToken);
    } else {
      console.log('No FCM token found.');
    }
  } else {
    console.log('Notification permissions not granted.');
  }
};
checkToken();
messaging().setBackgroundMessageHandler(async remoteMessage => {
  console.log('Message handled in the background!', remoteMessage);
});

const StackScreenNavigator = () => {
  const [showSplash, setSplash] = useState(true);
  useEffect(() => {
    setTimeout(() => {
      setSplash(false);
    }, 1000);
  }, []);

  return (
    <NavigationContainer>
      <NotificationController />
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
        // initialRouteName="UpdateProfile"
      >
        {true && (
          <Stack.Screen
            name="Splash"
            component={Splash}
            options={{animation: 'slide_from_right'}}
          />
        )}
        {/* <Stack.Screen name="UserLogin" component={UserLogin} /> */}
        <Stack.Screen name="LoginUser" component={LoginUser} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="LocalCart" component={LocalCart} />
        <Stack.Screen name="IntroScreen" component={IntroScreen} />
        <Stack.Screen name="ShippingPolicy" component={ShippingPolicy} />
        <Stack.Screen name="Terms" component={Terms} />
        <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicy} />
        <Stack.Screen name="Sign" component={Sign} />
        <Stack.Screen name="NumberLogin" component={NumberLogin} />
        <Stack.Screen name="forgotPassword" component={ForgotPassword} />
        <Stack.Screen name="Password" component={Password} />
        <Stack.Screen name="Otp" component={Otp} />
        {/* <Stack.Screen name="PoojariOtp" component={PoojariOtp} /> */}
        <Stack.Screen name="Signup" component={Signup} />
        <Stack.Screen name="Browse" component={Browse} />
        <Stack.Screen name="Product" component={Product} />
        <Stack.Screen name="Home" component={BottomTabNavigator} />
        <Stack.Screen name="Categories" component={Categories} />
        <Stack.Screen name="Favourite" component={Favourite} />
        <Stack.Screen name="Cart" component={Cart} />
        <Stack.Screen name="Profile" component={Profile} />
        <Stack.Screen name="Address" component={Address} />
        <Stack.Screen name="SelectAddress" component={SelectAddress} />
        <Stack.Screen name="Notifications" component={Notification} />
        <Stack.Screen name="Mycart" component={Mycart} />
        <Stack.Screen name="Orders" component={Orders} />
        <Stack.Screen name="OrderDetails" component={OrderDetails} />
        <Stack.Screen name="AboutUs" component={AboutUs} />
        <Stack.Screen name="SendFeedback" component={SendFeedback} />
        <Stack.Screen name="Help" component={Help} />
        <Stack.Screen name="Explore" component={Explore} />
        <Stack.Screen name="Coupons" component={Coupons} />
        <Stack.Screen name="ProfileDetails" component={ProfileDetails} />
        <Stack.Screen name="GenerateList" component={GenerateList} />
        <Stack.Screen name="PoojaHome" component={PoojaHome} />
        <Stack.Screen name="Dashboard" component={Dashboard} />
        <Stack.Screen name="UpdateProfile" component={UpdateProfile} />
        <Stack.Screen name="PoojariLogin" component={PoojariLogin} />
        <Stack.Screen name="ProfileEdit" component={ProfileEdit} />
        <Stack.Screen name="PoojariEdit" component={PoojariEditProfile} />
        <Stack.Screen name="Notify" component={Notify} />
        <Stack.Screen name="HomeCategories" component={HomeCategory} />
        <Stack.Screen
          name="ProfileEditDetails"
          component={ProfileEditDetails}
        />

        <Stack.Screen
          name="PoojariEditDetails"
          component={PoojariEditDetails}
        />

        <Stack.Screen name="LocalProfile" component={LocalProfile} />

        <Stack.Screen name="Pooja" component={Pooja} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
const BottomTabNavigator = () => {
  const [isGuest, setIsGuest] = useState(true);
  const [userId, setUserId] = useState(null);
  const [cartData, setCartData] = useState([]);
  const navigation = useNavigation();
  const checkUserStatus = async () => {
    try {
      const userLoginData = await AsyncStorage.getItem('UserLogin');
      const user = userLoginData ? JSON.parse(userLoginData) : null;
      setIsGuest(!user || !user.userId);
      setUserId(user ? user.userId : null); // Set the userId if user exists
    } catch (error) {
      console.error('Error fetching user login status:', error);
    }
  };

  useEffect(() => {
    checkUserStatus();
    fetchData();
  }, []);

  useFocusEffect(
    useCallback(() => {
      checkUserStatus();
      fetchData(); // refresh cart every time tab is focused
    }, []),
  );

  const fetchData = async () => {
    const userLoginData = JSON.parse(await AsyncStorage.getItem('UserLogin'));
    const {userId} = userLoginData;
    try {
      const response = await getRequest(
        `${apiConfig.base_Url}Carts/${userId}/flag`,
      );
      if (response) {
        setCartData(response);
      }

      // console.log('response..', response);
    } catch (e) {
      console.log('Error fetching delivery charges:', e);
    }
  };

  const removeProductFromCart = async id => {
    try {
      const deleteCart = await postRequest(
        `${apiConfig.base_Url}${apiConfig.deleteCart_ById(id)}`,
        null,
      );
      await fecthCart();
      selectedItems(' ');
    } catch (err) {}
  };

  const handleBackPress = () => {
    const currentRouteName = getFocusedRouteNameFromRoute(
      navigation.getState().routes[navigation.getState().index],
    );
    if (currentRouteName === 'Home') {
      BackHandler.exitApp();
      return true;
    }
    if (
      currentRouteName === 'Explore' ||
      currentRouteName === 'Cart' ||
      currentRouteName === 'Orders' ||
      currentRouteName === 'Favorites'
    ) {
      navigation.navigate('Home'); // Navigate to Home from other tabs
      return true;
    }
    return false;
  };
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      handleBackPress,
    );
    return () => backHandler.remove();
  }, []);
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarIcon: ({focused, color, size}) => {
          let iconName;
          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Explore') {
            iconName = focused ? 'grid' : 'grid-outline';
          } else if (route.name === 'Cart') {
            iconName = focused ? 'cart' : 'cart-outline';
          } else if (route.name === 'Orders') {
            iconName = focused ? 'bag-handle' : 'bag-handle';
          } else if (route.name === 'Favorites') {
            iconName = focused ? 'heart' : 'heart-outline';
          }
          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#F77C00',
        tabBarInactiveTintColor: '#8E8E93',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          paddingBottom: rHeight(10),
          paddingTop: rHeight(5),
          height: rHeight(70),
          borderTopWidth: 1,
          borderTopColor: '#DCDCDC',
          borderTopRightRadius: 20,
          borderTopLeftRadius: 20,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontFamily: fonts.Font_400,
          marginBottom: rHeight(5),
        },
      })}>
      <Tab.Screen name="Home" component={HomePage} />
      <Tab.Screen name="Explore" component={Explore} />
      <Tab.Screen
        name="Cart"
        component={isGuest ? LocalCart : Cart}
        options={{
          tabBarIcon: ({color, size}) => (
            <View
              style={{
                position: 'absolute',
                width: rWidth(35),
                height: rHeight(35),
                borderRadius: 10,
                backgroundColor: '#FFF',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Icon1 name="cart" size={size} color={color} />
              {!isGuest &&
                cartData?.filter(
                  item =>
                    item?.productdetails?.productName !== null &&
                    item?.productdetails?.productName !== undefined &&
                    item?.productdetails?.productName !== '',
                ).length > 0 && (
                  <Badge
                    value={
                      cartData?.filter(
                        item =>
                          item?.productdetails?.productName !== null &&
                          item?.productdetails?.productName !== undefined &&
                          item?.productdetails?.productName !== '',
                      ).length
                    }
                    status="error"
                    containerStyle={{
                      position: 'absolute',
                      top: 1,
                      right: 1,
                    }}
                  />
                )}
            </View>
          ),
        }}
      />

      <Tab.Screen
        name="Orders"
        component={Orders}
        // component={isGuest ? LocalProfile : Profile}
      />
      <Tab.Screen name="Favorites" component={Favourite} />
    </Tab.Navigator>
  );
};
export default StackScreenNavigator;
