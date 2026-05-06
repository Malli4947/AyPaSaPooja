import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  BackHandler
} from 'react-native';
import React, { useEffect } from 'react';
import { rHeight, rWidth } from '../Themes/pixals';
import colors from '../Themes/Colors';
import fonts from '../Themes/Fonts';
import { useNavigation } from '@react-navigation/native'
const AboutUs = () => {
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
              // marginTop: rHeight(5),
            }}
          />
        </TouchableOpacity>
        <Text style={styles.aboutText}>About Us</Text>
      </View>
      <ScrollView
        style={{
          paddingHorizontal: rWidth(16),
          paddingVertical: rHeight(16),
        }}
        contentContainerStyle={{ paddingBottom: rHeight(130) }}>
        <Text style={styles.about}>
          <Text style={{ fontWeight: 'bold' }}>
            SriRudra About Us:{' '}
          </Text>{' '}
          {'\n'}
          Sri Rudra is “The Store” for all Hindus in every walk of life – be it personal worship, cultural cause, leisurely listening and/or pure entertainment.
        </Text>
        <Text style={{ fontSize: rWidth(18), fontFamily: fonts.Font_700, color: colors.BLACK, marginTop: rHeight(12) }}>Welcome to Sri Rudra</Text>
        <Text style={[styles.about, { paddingTop: rHeight(12) }]}>
          Sri Rudra is more than just a store it’s "The Store" for every Hindu, catering to all aspects of spiritual life.
          Whether it’s personal worship, cultural traditions, devotional listening, or spiritual enrichment, we bring you everything you need to stay connected to your faith.
          Pooja is not just a ritual; it’s a way to connect with the divine, and we make it easier for you by offering a thoughtfully curated selection of idols, pooja thalis, boxes, and other essentials—all available online at your fingertips.
          Time may change, but traditions remain, and we strive to be the invisible bridge that keeps you rooted in your spiritual journey.
          We understand how challenging it can be to gather all the necessary pooja items while managing daily responsibilities.
          That’s why Sri Rudra is here—to bring a hand-picked collection of worship essentials right to your home.
          Our collection is carefully curated to ensure authenticity, purity, and tradition, making us a trusted choice for households.
          Though we are a young brand with less than a decade of experience, our commitment to quality, trust, and tradition has quickly made us a favorite among devotees.
          From daily pooja essentials to rare spiritual products, we are your go-to destination for all things divine.
        </Text>
        <TouchableOpacity style={{
          backgroundColor: colors.BUTTON_COLOR,
          paddingHorizontal: rWidth(12),
          paddingVertical: rHeight(8),
          borderRadius: rWidth(12),
          width: rWidth(140),
          alignItems: 'center',
          marginVertical: rHeight(16)
        }} onPress={() => { navigation.navigate('Home') }}>
          <Text style={{ fontSize: rWidth(14), fontFamily: fonts.Font_500, color: colors.WHITE }}>Explore More</Text>
        </TouchableOpacity>
        <Text style={{ fontSize: rWidth(18), fontFamily: fonts.Font_700, color: colors.BLACK, marginTop: rHeight(12) }}>Our Vision</Text>
        <Text style={[styles.about, { paddingTop: rHeight(12) }]}>
          Our vision is simple:
          to make your spiritual journey effortless by delivering genuine, high-quality pooja items that honor the sanctity of your rituals.
          At Sri Rudra, we ensure that devotion is celebrated in its purest form—every single day.
        </Text>
        <TouchableOpacity style={{
          backgroundColor: colors.BUTTON_COLOR,
          paddingHorizontal: rWidth(12),
          paddingVertical: rHeight(8),
          borderRadius: rWidth(12),
          width: rWidth(140),
          alignItems: 'center',
          marginVertical: rHeight(16)
        }} onPress={() => { navigation.navigate('Home') }}>
          <Text style={{ fontSize: rWidth(14), fontFamily: fonts.Font_500, color: colors.WHITE }}>Explore More</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default AboutUs;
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
    textAlign: 'justify'
  },
});
