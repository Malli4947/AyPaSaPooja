import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  TouchableHighlight,
  Linking,
  StatusBar,
  Image,
  BackHandler,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useColorScheme} from 'react-native';
import {rWidth, rHeight} from '../Themes/pixals';
import React, {useEffect} from 'react';
import fonts from '../Themes/Fonts';
import colors from '../Themes/Colors';
import {flexVaraiables} from '../Themes/FlexVariables';
const Help = () => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme == 'dark';
  const navigation = useNavigation();

  const handleCallNow = () => {
    const url = `tel:${8926023456}`;
    Linking.openURL(url);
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
    <SafeAreaView>
      <View>
        <StatusBar
          barStyle="dark-content"
          hidden={false}
          backgroundColor="#F77C00"
          translucent={true}
        />
        <View
          style={{
            marginTop: rHeight(20),
            backgroundColor: colors.BUTTON_COLOR,
            paddingVertical: rHeight(16),
            paddingHorizontal: rWidth(16),
            flexDirection: 'row',
            alignItems: 'center',
            borderBottomLeftRadius: rWidth(16),
            borderBottomRightRadius: rWidth(16),
          }}>
          <TouchableOpacity
            onPress={() => {
              navigation.goBack();
            }}>
            <Image
              source={require('../Assets/leftarrow.png')}
              style={{height: rHeight(25), width: rWidth(25)}}
            />
          </TouchableOpacity>

          <Text
            style={{
              color: colors.WHITE,
              fontSize: rWidth(16),
              fontFamily: fonts.Font_700,
              marginLeft: rHeight(20),
            }}>
            Contact Us
          </Text>
        </View>
        <Text
          style={{
            fontSize: rWidth(20),
            textAlign: 'center',
            color: 'black',
            marginTop: rHeight(20),
          }}>
          Help
        </Text>
        {/* <TouchableHighlight
          activeOpacity={0.6}
          onPress={() => {
            navigation.goBack();
          }}>
          <Text style={{textAlign: 'center', color:'black'}}>Go Back</Text>
        </TouchableHighlight> */}
        <Image source={require('../Assets/Contact.png')} />
      </View>

      <View style={{alignItems: 'center'}}>
        <Text
          style={{
            fontSize: rWidth(14),
            paddingTop: rWidth(16),
            marginTop: rHeight(16),
            marginBottom: rHeight(16),
            color: 'black',
          }}>
          Didn't find your Answer
        </Text>
        <Text style={{color: 'black'}}>Contact with us.</Text>
      </View>

      <View style={{alignItems: 'center'}}>
        {/* <Frame /> */}
        {/* Add Frame image here */}
      </View>

      <View
        style={{
          margin: rWidth(16),
          padding: rWidth(16),
          borderRadius: rWidth(16),
          backgroundColor: '#fff',
          shadowColor: '#000',
          shadowOffset: {width: 0, height: rHeight(1)},
          shadowOpacity: 0.2,
          shadowRadius: 1,
          elevation: 3,
        }}>
        <View style={{flexDirection: 'row', alignItems: flexVaraiables.CENTER}}>
          <View style={{paddingLeft: rWidth(12)}}>
            <Text style={{color: 'black'}}>Email:</Text>
            <Text style={{color: 'black'}}>orders@srirudra.com</Text>
          </View>
        </View>

        <View
          style={{
            flexDirection: 'row',
            paddingTop: rHeight(16),
            alignItems: flexVaraiables.CENTER,
          }}>
          <View style={{paddingLeft: rWidth(12)}}>
            <Text style={{color: 'black'}}>Contact Us:</Text>
            <Text style={{color: 'black'}}>+91 8648056789</Text>
          </View>
        </View>
      </View>

      <View
        style={{
          // position: 'absolute',
          bottom: 0,
          width: '100%',
          // height:'200%',
          padding: rWidth(16),
          height: 150,
        }}>
        <TouchableOpacity
          style={{
            backgroundColor: '#F77C00',
            paddingVertical: rWidth(10),
            borderRadius: rWidth(99),
            alignItems: 'center',

            // marginTop:rHeight(50)
          }}
          onPress={handleCallNow}>
          <Text
            style={{
              // marginTop:rHeight(50),
              color: '#fff',
              fontSize: rWidth(16),
              fontFamily: fonts.Font_600,
            }}>
            Call
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Help;
