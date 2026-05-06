import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  BackHandler,
} from 'react-native';
import React, {useEffect} from 'react';
import {rHeight, rWidth} from '../Themes/pixals';
import colors from '../Themes/Colors';
import fonts from '../Themes/Fonts';
import {useNavigation} from '@react-navigation/native';
const ShippingPolicy = () => {
  const navigation = useNavigation();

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
    <View>
      <View style={styles.Header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image
            source={require('../Assets/leftarrow.png')}
            style={{
              height: rHeight(30),
              width: rWidth(30),
              marginTop: rHeight(5),
            }}
          />
        </TouchableOpacity>
        <Text style={styles.aboutText}>Shipping & Delivery Policy</Text>
      </View>
      <ScrollView
        style={{
          paddingHorizontal: rWidth(16),
          paddingVertical: rHeight(16),
        }}>
        <Text style={styles.about}>
          <Text style={{fontWeight: 'bold'}}>Last updated on Feb 3rd 2024</Text>
          {'\n'}
          For international buyers, orders are shipped and delivered through
          registered international courier companies and/or international speed
          post only. For domestic buyers, orders are shipped through registered
          domestic courier companies and/or speed post only. Orders are shipped
          within 0-7 days or as per the delivery date agreed at the time of
          order confirmation and delivery of the shipment subject to Courier
          Company/post office norms. Sri International is not liable for any
          delay in delivery by the courier company/postal authorities and only
          guarantees to hand over the consignment to the courier company or
          postal authorities within 0-7 days from the date of the order and
          payment or as per the delivery date agreed at the time of order
          confirmation. Delivery of all orders will be to the address provided
          by the buyer. Delivery of our services will be confirmed on your email
          ID as specified during registration. For any issues in utilizing our
          services you may contact our helpdesk on +91 8648056789
        </Text>
        <Text style={styles.about}>
          <Text style={{fontWeight: 'bold'}}>Disclaimer:</Text>
          {'\n'}
          The above content is created at Sri International's sole discretion.
          Razorpay shall not be liable for any content provided here and shall
          not be responsible for any claims and liability that may arise due to
          merchant’s non-adherence to it.
        </Text>
      </ScrollView>
    </View>
  );
};

export default ShippingPolicy;
const styles = StyleSheet.create({
  Header: {
    marginTop: rHeight(20),
    backgroundColor: colors.BUTTON_COLOR,
    paddingVertical: rHeight(24),
    paddingHorizontal: rWidth(16),
    flexDirection: 'row',
    // justifyContent: 'center',
    // alignItems: 'center',
    borderBottomLeftRadius: rWidth(16),
    borderBottomRightRadius: rWidth(16),
  },
  aboutText: {
    fontSize: rWidth(18),
    fontFamily: fonts.Font_600,
    color: colors.WHITE,
    alignSelf: 'center',
    paddingLeft: rWidth(10),
  },
  about: {
    fontSize: rWidth(14),
    fontFamily: fonts.Font_400,
    color: colors.BLACK,
    lineHeight: rHeight(25),
  },
});
