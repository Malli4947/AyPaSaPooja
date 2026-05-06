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
import { useNavigation } from '@react-navigation/native';
const PrivacyPolicy = () => {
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
        <Text style={styles.aboutText}>Privacy Policy</Text>
      </View>
      <ScrollView
        style={{
          paddingHorizontal: rWidth(16),
          paddingVertical: rHeight(16),
        }}>
        <Text style={styles.about}>
          <Text style={{ fontWeight: 'bold' }}>Privacy Policy</Text>{' '}
          {'\n'}
          We value your trust, hence we insist upon the highest standards of secured transactions and customer information.
          Please read the below privacy policy.
        </Text>
        <Text style={styles.about}>
          <Text style={{ fontWeight: 'bold' }}>
            What information is or may be collected from you
          </Text>{' '}
          {'\n'}
          We may collect personally identifiable information like name, email address, mobile number,
          and opinions of features on our website when you set up an account with srirudra.com.
          {'\n'}
          <Text style={{ fontWeight: 'bold' }}>
            How this information is used
          </Text>{' '}
          {'\n'}
          We use your email address to send you password reminders, registration confirmation, special offers, newsletters, changes in services policy or terms of use, event-based communication such as order information, reminders, invites, etc.
          We use your mobile number to send you password reminders, registration confirmation, and special feature updates.
          We use your personal information to help us provide personalized features, tailor our sites to your interests, and get in touch with you in the case of password retrieval and policy changes.
          We also use it to improve our products, contact you as a survey respondent, and notify you of other concerns or inputs required.
          Generally, we use anonymous traffic information to remind us of who you are in order to deliver a better and more personalized service, recognize your access privileges to our websites, and make sure you don’t see the offer several times.
          We help diagnose problems with our server, administer our websites, and track your session to understand better how people use our sites.
          {'\n'}
        </Text>
        <Text style={styles.about}>
          <Text style={styles.heading}>Sharing and Disclosure of Personal Information</Text>
          <Text style={styles.about}>
            We do not share or rent your email address or mobile number with third parties. srirudra.com will
            send personally identifiable information about you to other companies or people when:
          </Text>
          {'\n'}
          <Text style={styles.about}>{'•'} We have your consent to share the information;</Text>
          {'\n'}
          <Text style={styles.about}>{'•'} We need to share your information to provide the product or service you have requested;</Text>
          {'\n'}
          <Text style={styles.about}>{'•'} We need to share the information with certain service partners to respond to your comments or to resolve service issues;</Text>
          {'\n'}
          <Text style={styles.about}>{'•'} We respond to requests from any government, security, defense, revenue, regulatory, or other authority;</Text>
          {'\n'}
          <Text style={styles.about}>{'•'} We reserve the right to disclose your personally identifiable information as required by law and when we believe that disclosure is necessary to protect our rights and/or comply with legal processes.</Text>
          {'\n'}

          <Text style={[styles.about, { marginTop: rHeight(8) }]}>
            Please note that only anonymous and personally non-identifiable information will be shared with our partners/advertisers/vendors most of the time.
          </Text>
        </Text>
        <Text style={styles.about}>
          <Text style={{ fontWeight: 'bold' }}>
            Security
          </Text>{' '}
          {'\n'}
          We follow generally accepted industry standards to protect the personal information and email address,
          mobile number submitted to us, both during transmission and once we receive it. Your srirudra.com account
          is password-protected. However, no method of transmission over the Internet or method of electronic
          storage is 100% secure. While we strive to use commercially acceptable means to protect your personal
          information, we cannot guarantee its absolute security. If you have any questions about security on
          our website, you can email us at{' '}
          <Text style={styles.highlight}>orders@srirudra.com</Text>. We do not sell your personal information to
          any other person.
        </Text>
        <Text style={[styles.about, { paddingBottom: rHeight(150) }]}>
          <Text style={{ fontWeight: 'bold' }}>Changes to Privacy Policy</Text>
          {'\n'}
          If there is a change in the privacy policy, it will prominently be posted as a link to those changes on
          the site’s homepage, so users are always aware of what information is being collected, how it is being
          used, and under what circumstances, if any, it is disclosed.By using or accessing the site, the user
          expressly and impliedly accepts the practices described in this Privacy Policy.
        </Text>
      </ScrollView>
    </View>
  );
};
export default PrivacyPolicy;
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
    alignItems: 'center',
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
  highlight: {
    fontFamily: fonts.Font_400,
    textDecorationLine: 'underline',
    color: '#007bff',
  },
});
