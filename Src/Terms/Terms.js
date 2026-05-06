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
const Terms = () => {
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
        <Text style={styles.aboutText}>Terms & Conditions</Text>
      </View>
      <ScrollView
        style={{
          paddingHorizontal: rWidth(16),
          paddingVertical: rHeight(16),
        }}>
        <Text style={styles.about}>
          <Text style={{fontFamily: fonts.Font_600, fontSize: rWidth(16)}}>
            Introduction:
          </Text>
          {'\n'}
          Please read this Agreement carefully. You are advised to regularly
          check for any amendments or updates to the terms and conditions.
        </Text>
        <Text style={styles.about}>
          <Text
            style={{
              fontFamily: fonts.Font_600,
              fontSize: rWidth(16),
              marginTop: rHeight(12),
            }}>
            Eligibility:
          </Text>
          {'\n'}
          The “User” shall be at least 18 years of age or older to register and
          avail of the services.
        </Text>
        <Text style={styles.about}>
          <Text
            style={{
              fontFamily: fonts.Font_600,
              fontSize: rWidth(16),
              marginTop: rHeight(12),
            }}>
            Registration:
          </Text>
          {'\n'}
          Users must provide true, accurate, and current information during
          registration.
        </Text>
        <Text style={styles.about}>
          <Text
            style={{
              fontFamily: fonts.Font_600,
              fontSize: rWidth(16),
              marginTop: rHeight(12),
            }}>
            International Customers:
          </Text>
          {'\n'}
          If Goods are ordered from outside India, import duties and taxes may
          be incurred.
        </Text>
        <Text style={styles.about}>
          <Text
            style={{
              fontFamily: fonts.Font_600,
              fontSize: rWidth(16),
              marginTop: rHeight(12),
            }}>
            Information Technology Act & Indian Laws:
          </Text>
          {'\n'}
          Users must abide by the Information Technology Act and all relevant
          Indian laws.
        </Text>
        <Text style={styles.about}>
          <Text
            style={{
              fontFamily: fonts.Font_600,
              fontSize: rWidth(16),
              marginTop: rHeight(12),
            }}>
            Termination:
          </Text>
          {'\n'}
          The site reserves the right to terminate any account at its sole
          discretion.
        </Text>
        <Text style={styles.about}>
          <Text
            style={{
              fontFamily: fonts.Font_600,
              fontSize: rWidth(16),
              marginTop: rHeight(12),
            }}>
            Indemnity:
          </Text>
          {'\n'}
          The User agrees to indemnify and hold the Site, its affiliates, and
          partners harmless.
        </Text>
        <Text style={styles.about}>
          <Text
            style={{
              fontFamily: fonts.Font_600,
              fontSize: rWidth(16),
              marginTop: rHeight(12),
            }}>
            Limitation of Liability:
          </Text>
          {'\n'}
          The site is not responsible for indirect, incidental, or consequential
          damages..
        </Text>
        <Text style={styles.about}>
          <Text
            style={{
              fontFamily: fonts.Font_600,
              fontSize: rWidth(16),
              marginTop: rHeight(12),
            }}>
            Changes to Terms & Conditions:
          </Text>
          {'\n'}
          The site may update its Terms & Conditions at any time, with or
          without prior notice.
        </Text>
      </ScrollView>
    </View>
  );
};

export default Terms;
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
