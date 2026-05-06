import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Image,
  StyleSheet,
  BackHandler
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Loader from '../Components/Loader'; // Import Loader
import fonts from '../Themes/Fonts';
import {rHeight, rWidth} from '../Themes/pixals';
import {flexVaraiables} from '../Themes/FlexVariables';
import colors from '../Themes/Colors';
import apiConfig from '../Api/ApiConfig';
import {getRequest} from '../Api/ApiCall';

const Coupons = ({route}) => {
  const navigation = useNavigation();
  const [selectedCoupon, setSelectedCoupon] = useState(null);
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null); // Error state for error handling

  useEffect(() => {
    getCoupons();
  }, []);

  const getCoupons = async () => {
    const userLoginData = JSON.parse(await AsyncStorage.getItem('UserLogin'));
    const {userId} = userLoginData;
    try {
      setLoading(true); 
      setError(null); 
      const userData = await getRequest(
        `${apiConfig.base_Url}${apiConfig.getOffers(userId)}`,
      );
      const filteredCoupons = userData.filter(coupon => coupon.isDelete !== true);
      setCoupons(filteredCoupons); // Update coupon data
      setLoading(false); // Stop loader
    } catch (error) {
      setError('Failed to load coupons. Please try again later.'); // Set error state
      setLoading(false); // Stop loader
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
  

  const handleCouponPress = async coupon => {
    setSelectedCoupon(coupon);
    try {
      await AsyncStorage.setItem('Coupons', JSON.stringify(coupon));
      await AsyncStorage.setItem(
        'offerPercentage',
        JSON.stringify(coupon.offerPercentage),
      );
    } catch (error) {
      console.error('Error saving coupon in AsyncStorage', error);
    }
    navigation.goBack();
  };

  if (loading) {
    return <Loader />; // Show loader while loading
  }

  
  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        hidden={false}
        backgroundColor="#F77C00"
        translucent={true}
      />
      <View style={styles.Header}>
        <View
          style={{
            flexDirection: flexVaraiables.ROW,
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingVertical: rHeight(16),
          }}>
          <View style={{paddingLeft: rWidth(10)}}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Image
                source={require('../Assets/leftarrow.png')}
                style={{width: rWidth(20), height: rHeight(20)}}
              />
            </TouchableOpacity>
          </View>
          <View>
            <Text
              style={{
                color: '#fff',
                fontFamily: fonts.Font_600,
                fontSize: rWidth(16),
                paddingHorizontal: rWidth(16),
              }}>
              Discount Coupons
            </Text>
          </View>
        </View>
      </View>
      {error ? ( // Display error message if there's an error
    <View style={styles.errorContainer}>
      <Text style={styles.errorMessage}>{error}</Text>
    </View>
  ) : coupons.length === 0 ? ( // Check if coupons are empty
     <View
              style={{
                flex:1,
                color:'#000',
                marginTop: rHeight(100),
                // justifyContent: 'center',
                alignItems: 'center',
             
              }}>
                <Image
              style={{width: rWidth(220), height: rHeight(180)}}
              source={require('../Assets/cart.png')}
            /> 
            <Text style={styles.heading}>No Coupouns Available</Text>
            </View> 
  ) : (
        <ScrollView>
          <View style={{padding: 16}}>
            {coupons.map((item, index) => (
              <View key={index} style={styles.couponCard}>
                <View
                  style={{
                    flexDirection: 'row',
                    paddingLeft: rWidth(16),
                    paddingTop: rHeight(16),
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  
                  }}>
                  <View style={{flexDirection: 'row', marginTop:rHeight(15)}}>
                    <Image
                      source={require('../Assets/CouponIcon.png')}
                      style={{paddingLeft: rWidth(16)}}
                    />
                    <Text style={styles.discountDetails}>{item.offerName}</Text>
                  </View>

                  <View
                    style={{
                      backgroundColor: '#F77C00',
                      borderRadius: 16,
                      paddingVertical: rHeight(4),
                      paddingHorizontal: rWidth(6),
                      marginRight: rWidth(16),
                    }}>
                    <Text style={[styles.txt]}>
                      Percentage: {item.offerPercentage}
                    </Text>
                  </View>
                </View>
                <Text style={styles.couponCode}>{item.offerDescription}</Text>
                <Text
                  style={[
                    styles.discountDetails,
                    {paddingLeft: rWidth(45), paddingTop: rHeight(5)},
                  ]}>
                  {item.offerCode}
                </Text>

                <TouchableOpacity
                  onPress={() => handleCouponPress(item)}
                  activeOpacity={0.3}
                  style={[styles.ApplyView]}>
                  <View style={styles.applyTextContainer}>
                    <Text style={[styles.applyText]}>{'Tap To Apply'}</Text>
                  </View>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </ScrollView>
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  heading: {
    color: '#3E3734',
    fontFamily: fonts.Font_600,
    fontSize: rWidth(16),
    textAlign:'center',
    marginTop:rHeight(20)
  },
  Header: {
    backgroundColor: colors.BUTTON_COLOR,
    flexDirection: 'row',
    borderBottomLeftRadius: rWidth(16),
    borderBottomRightRadius: rWidth(16),
    paddingTop: rHeight(30),
  },
  ApplyView: {
    marginTop: rHeight(16),
    borderTopWidth: 1,
    borderTopColor: '#DEDDE7',
    backgroundColor: '#F8FBF8',
    height: rHeight(32),
    borderBottomEndRadius: 16,
    borderBottomStartRadius: 16,
    justifyContent: flexVaraiables.CENTER,
    alignItems: flexVaraiables.CENTER,
  },
  txt: {
    fontFamily: fonts.Font_600,
    fontSize: rWidth(14),
    color: 'white',
    paddingLeft: rWidth(6),
  },
  apply_text: {
    color: '#fff',
    fontFamily: fonts.Font_400,
    fontSize: rWidth(12),
  },
  apply_con: {
    backgroundColor: colors.BUTTON_COLOR,
    borderRadius: 8,
    paddingVertical: rHeight(5),
    paddingHorizontal: rWidth(10),
    position: flexVaraiables.ABSOLUTE,
    right: 16,
  },
  applyText: {
    color: '#0162DD',
    fontFamily: fonts.Font_600,
    fontSize: rWidth(14),
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  coupon_text: {
    color: '#858585',
    fontFamily: fonts.Font_400,
    fontSize: 12,
    marginLeft: rWidth(5),
    // width: rWidth(225),
  },
  coupons_con: {
    flexDirection: flexVaraiables.ROW,
    borderWidth: 1,
    borderRadius: 12,
    borderColor: colors.BORDER_COLOR,
    marginTop: rHeight(10),
    paddingVertical: rHeight(10),
    paddingHorizontal: rWidth(16),
    alignItems: flexVaraiables.CENTER,
    marginBottom: rHeight(16),
  },
  couponCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: rHeight(16),
    borderWidth: 1,
    borderColor: '#E1E6EF',
    marginTop:rHeight(16)
  },
  applyTextContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    width: '100%',
  },
  title: {
    fontSize: rWidth(14),
    fontFamily: fonts.Font_600,
    color: '#3E3734 ',
    marginBottom: rHeight(9),
    paddingLeft: rWidth(16),
    paddingTop: rHeight(16),
  },
  discountDetails: {
    fontSize: rWidth(14),
    color: '#0162DD',
    fontFamily: fonts.Font_500,
    paddingLeft: rWidth(8),
    paddingRight: rWidth(16),
  },
  codeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  couponCode: {
    fontSize: rWidth(12),
    color: '#F77C00',
    fontFamily: fonts.Font_500,
    paddingLeft: rWidth(45),
  },
  viewDetails: {
    flexDirection: flexVaraiables.ROW,
    alignItems: 'center',
    paddingRight: rWidth(16),
  },
  viewDetailsText: {
    color: '#1D2433CC',
    fontSize: rWidth(12),
    fontFamily: fonts.Font_500,
  },
  applyButton: {
    backgroundColor: '#FF7043',
    paddingVertical: 12,
    borderRadius: 8,
  },
  applyButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 14,
    fontWeight: 'bold',
  },
  description: {
    fontSize: rWidth(12),
    color: '#1D2433CC',
    fontFamily: fonts.Font_400,
    padding: 16,
  },
});

export default Coupons;
