import {
  View,
  Text,
  StatusBar,
  Image,
  TouchableOpacity,
  Pressable,
  BackHandler,
  Alert,
  ScrollView,
} from 'react-native';
import React, { useState, useEffect, useCallback } from 'react';
import SelectAddressstyles from './SelectAddressstyles';
import { flexVaraiables } from '../Themes/FlexVariables';
import { rWidth, rHeight } from '../Themes/pixals';
import fonts from '../Themes/Fonts';
import colors from '../Themes/Colors';
import constStyles from '../Themes/ConstStyles';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import apiConfig from '../Api/ApiConfig';
import { getRequest, postRequest } from '../Api/ApiCall';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon1 from 'react-native-vector-icons/AntDesign';
import Icon2 from 'react-native-vector-icons/AntDesign';

const SelectAddress = () => {
  const navigation = useNavigation();
  const [address, setAddress] = useState([]);

  useEffect(() => {
    fecthAddress();
  }, []);

  useFocusEffect(
    useCallback(() => {
      fecthAddress();
    }, []),
  );

  const fecthAddress = async () => {
    const userLoginData = JSON.parse(await AsyncStorage.getItem('UserLogin'));
    const { userId } = userLoginData;
    try {
      const Addres = await getRequest(
        `${apiConfig.base_Url}${apiConfig.getAddresses_ByuserId(userId)}`
      );
      setAddress(Addres);
    } catch (e) {
      console.log(e, 'e----');
    }
  };

  const deleteAddress = async billingAddressId => {
    try {
      await postRequest(
        `${apiConfig.base_Url}BillingAddresses/${billingAddressId}/Delete`,
        null,
      );
      fecthAddress();
    } catch (error) {
      console.log(error, 'error====');
    }
  };

  // HANDLE ANDROID BACK BUTTON
  useEffect(() => {
    const backAction = () => {
      navigation.goBack();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, []);

  return (
    <View style={[constStyles.main_container, { flex: 1 }]}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F77C00"
        translucent={true}
      />

      {/* HEADER */}
      <View style={SelectAddressstyles.Header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image
            source={require('../Assets/leftarrow.png')}
            style={SelectAddressstyles.arrow}
          />
        </TouchableOpacity>

        <Text style={SelectAddressstyles.Text}>Select Address</Text>
      </View>

      {/* ADD ADDRESS SECTION */}
      <View style={SelectAddressstyles.addaddress}>
        <TouchableOpacity
          style={{
            flexDirection: flexVaraiables.ROW,
            paddingVertical: rHeight(14),
            paddingHorizontal: rWidth(16),
          }}
          onPress={() => navigation.navigate('Address')}
        >
          <Image source={require('../Assets/add.png')} style={SelectAddressstyles.add} />
          <Text style={SelectAddressstyles.address}>Add Address</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            right: 15,
            position: 'absolute',
            alignSelf: flexVaraiables.CENTER,
          }}
          onPress={() => navigation.navigate('Address')}
        >
          <Image
            source={require('../Assets/arrowright.png')}
            style={SelectAddressstyles.right}
          />
        </TouchableOpacity>
      </View>

      {/* SAVED ADDRESSES */}
      <View style={[SelectAddressstyles.savedcontainer, { flex: 1 }]}>
        <Text style={SelectAddressstyles.saved}>Saved Addresses</Text>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingBottom: rHeight(120) }}
          showsVerticalScrollIndicator={false}
        >
          {address.length === 0 ? (
            <View style={{ alignItems: 'center', marginTop: rHeight(20) }}>
              <Image
                style={{ width: rWidth(220), height: rHeight(180) }}
                source={require('../Assets/cart.png')}
              />
              <Text
                style={{
                  fontFamily: fonts.Font_400,
                  fontSize: rWidth(18),
                  color: colors.BUTTON_COLOR,
                  marginTop: rHeight(20),
                }}
              >
                Address list is empty.
              </Text>

              <Text
                style={{
                  fontFamily: fonts.Font_400,
                  fontSize: rWidth(18),
                  color: '#858585',
                  marginTop: rHeight(10),
                }}
              >
                Please add a new address.
              </Text>
            </View>
          ) : (
            address.map((item, index) => (
              <View key={index} style={SelectAddressstyles.cardaddress}>

                {/* Row */}
                <View style={{ flexDirection: flexVaraiables.ROW, alignItems: flexVaraiables.CENTER }}>
                  <Text
                    style={{
                      fontFamily: fonts.Font_400,
                      fontSize: rWidth(12),
                      color: colors.BUTTON_COLOR,
                      padding: rWidth(14),
                    }}
                  >
                    DELIVERS TO
                  </Text>

                  <Text style={SelectAddressstyles.home}>
                    {item.billingAddressTypeId === 1 ? "Home" : "Work"}
                  </Text>

                  {/* Edit */}
                  <Pressable
                    onPress={() => navigation.navigate("Address", { item })}
                    style={{ position: flexVaraiables.ABSOLUTE, right: 20 }}
                  >
                    <Icon1 name="edit" size={22} color={colors.BUTTON_COLOR} />
                  </Pressable>

                  {/* Delete */}
                  <Pressable
                    onPress={() => {
                      Alert.alert(
                        'Delete Address',
                        'Are you sure you want to delete this address?',
                        [
                          { text: 'No', style: 'cancel' },
                          {
                            text: 'Yes',
                            onPress: () => deleteAddress(item.billingAddressId),
                          },
                        ]
                      );
                    }}
                    style={{ position: flexVaraiables.ABSOLUTE, right: 60 }}
                  >
                    <Icon2 name="delete" size={22} color={colors.BUTTON_COLOR} />
                  </Pressable>
                </View>

                {/* Name & Number */}
                <View style={SelectAddressstyles.namecontainer}>
                  <Text style={SelectAddressstyles.peter}>{item.name}</Text>
                  <Text style={SelectAddressstyles.number}>{item.alternatenumber}</Text>
                </View>

                {/* Address Line */}
                <Text style={SelectAddressstyles.goldentext}>
                  {item.addressLine1},{item.addressLine2},{item.landmark},
                  {item.city},{item.state},{item.pincode}
                </Text>

              </View>
            ))
          )}
        </ScrollView>
      </View>
    </View>
  );
};

export default SelectAddress;
