import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StatusBar,
  Image,
  Pressable,
  BackHandler,
  ScrollView,
  TouchableWithoutFeedback,
  Modal,
  Alert
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {useNavigation} from '@react-navigation/native';
import AddressStyles from './AddressStyles';
import {rWidth, rHeight} from '../Themes/pixals';
import fonts from '../Themes/Fonts';
import colors from '../Themes/Colors';
import {flexVaraiables} from '../Themes/FlexVariables';
import {getRequest, postRequest} from '../Api/ApiCall';
import apiConfig from '../Api/ApiConfig';
import {RadioButton, Checkbox} from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Address = ({route}) => {
  const EditingAddress = route?.params;
  const navigation = useNavigation();
  const [AddressTypes, setAddressType] = useState([]);
  const [alternateNumber, setalternateNumber] = useState('');
  const [name, setName] = useState('');
  const [area, setArea] = useState('');
  const [doorNo,setDoorNo] = useState('');
  const [doorNoError,setDoorNoError] = useState('');
  const [locality, setlocality] = useState('');
  const [city, setcity] = useState('');
  const [landMark, setLandmark] = useState('');
  const [pinCode, setPincode] = useState('');
  const [state, setState] = useState('');
  const [selectedItems, setSelectedItems] = useState({});
  const [selectedItemsError,setSelectedItemsError] = useState('');
  const [nameError, setNameError] = useState('');
  const [areaError, setAreaError] = useState('');
  const [pinCodeError, setPinCodeError] = useState('');
  const [alternateNumberError, setalternateNumberError] = useState('');
  const [localityError, setlocalityError] = useState('');
  const [cityError, setcityError] = useState('');
  const [stateError, setStateError] = useState('');
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [inputStates, setInputStates] = useState({
    input1: {focused: false, value: ''},
    input2: {focused: false, value: ''},
    input3: {focused: false, value: ''},
    input4: {focused: false, value: ''},
    input5: {focused: false, value: ''},
    input6: {focused: false, value: ''},
    input7: {focused: false, value: ''},
    input8: {focused: false, value: ''},
  });
  const [data, setData] = useState({
    name: '',
    mobile: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState({
    nameError: '',
    mobileError: '',
    emailError: '',
    passwordError: '',
    confirmPasswordError: '',
  });
  const handleFocus = inputName => {
    setInputStates(prevStates => ({
      ...prevStates,
      [inputName]: {...prevStates[inputName], focused: true},
    }));
  };
  const handleBlur = inputName => {
    setInputStates(prevStates => ({
      ...prevStates,
      [inputName]: {...prevStates[inputName], focused: false},
    }));
  };

  useEffect(() => {
    if (EditingAddress !== undefined) {
      setAddressType(EditingAddress?.AddressTypes);
      setName(EditingAddress?.item.name);
      setDoorNo(EditingAddress?.item.addressLine1);
      setArea(EditingAddress?.item.addressLine2);
      setlocality(EditingAddress?.item.country);
      setcity(EditingAddress?.item.city);
      setState(EditingAddress?.item.state);
      setPincode(EditingAddress?.item.pincode);
      setSelectedItems(EditingAddress?.item.billingAddressTypeId);
      setalternateNumber(EditingAddress?.item.alternatenumber);
      setLandmark(EditingAddress?.item.landmark);
    }
  }, []);

  const postAddress = async () => {
    let hasError = false;
  
    try {
      if (!name) {
        setNameError('Please enter the name.');
        hasError = true;
      } else {
        setNameError('');
      }
  
      if (!area) {
        setAreaError('Please enter a valid Address.');
        hasError = true;
      } else {
        setAreaError('');
      }

      if (!doorNo) {
        setDoorNoError('Please enter a valid FlatNO.');
        hasError = true;
      } else {
        setDoorNoError('');
      }
  
      if (!pinCode) {
        setPinCodeError('Please enter a valid Pincode.');
        hasError = true;
      } else if (pinCode.length !== 6) {
        setPinCodeError('Pincode must be exactly 6 digits.');
        hasError = true;
      } else {
        setPinCodeError('');
      }
  
      if (!locality) {
        setlocalityError('Please enter a valid Country.');
        hasError = true;
      } else {
        setlocalityError('');
      }
  
      if (!city) {
        setcityError('Please enter a valid City.');
        hasError = true;
      } else {
        setcityError('');
      }
  
      if (!state) {
        setStateError('Please enter a valid State.');
        hasError = true;
      } else {
        setStateError('');
      }
  
      if (!alternateNumber) {
        setalternateNumberError('Please enter mobile number.');
        hasError = true;
      } else {
        setalternateNumberError('');
      }
  
      if (!selectedItems || (typeof selectedItems !== 'string' && typeof selectedItems !== 'number')) {
        setSelectedItemsError('Please select an Address Type.');
        hasError = true;
      } else {
        setSelectedItemsError('');
      }
  
      // If there are errors, return early
      if (hasError) {
        return;
      }
  
      console.log("🔹 selectedItems:", selectedItems);
  
      const userLoginData = JSON.parse(await AsyncStorage.getItem('UserLogin'));
      const { userId } = userLoginData;
  
      if (!userId) {
        setShowRegisterModal(true);
        return;
      }
  
      const obj = {
        name: name,
        billingAddressTypeId: selectedItems,
        addressLine1: doorNo,
        addressLine2: area,
        country:locality,
        landmark: landMark,
        pincode: pinCode,
        alternatenumber: alternateNumber,
        city: city,
        state: state,
        userId: userId,
        isDelete: true,
      };
  console.log("🔹 Address Object to be sent:", obj);
      if (EditingAddress !== undefined) {
        obj.billingAddressId = EditingAddress?.item.billingAddressId;
      }
  
      if (EditingAddress !== undefined) {
        await postRequest(
          `${apiConfig.base_Url}BillingAddresses/${EditingAddress?.item.billingAddressId}`,
          obj
        );
      } else {
        await postRequest(
          `${apiConfig.base_Url}BillingAddresses`,
          obj
        );
      }
  
      navigation.goBack();
    } catch (error) {
      console.log('💕 ~ Error in postAddress:', error);
    }
  };
  
  useEffect(() => {
    getAddressType();
  }, []);
  const getAddressType = async () => {
    try {
      const addressTypes = await getRequest(
        `${apiConfig.base_Url}${apiConfig.BillingAddressTypes}`,
      );
      setAddressType(addressTypes);
      // setFilteredProducts(productsData);
    } catch (e) {
      console.log(e, 'error');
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
    <View style={AddressStyles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F77C00"
        translucent={true}
      />
      <View style={AddressStyles.Header}>
        <TouchableOpacity
          onPress={() => {
            navigation.goBack();
          }}>
          <Image
            source={require('../Assets/leftarrow.png')}
            style={AddressStyles.arrow}
          />
        </TouchableOpacity>
        <Text style={AddressStyles.Text}>
  {EditingAddress ? "Edit Address" : "Add Address"}
</Text>
      </View>
      <Modal
        visible={showRegisterModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowRegisterModal(false)}>
        <TouchableWithoutFeedback onPress={() => setShowRegisterModal(false)}>
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
            }}>
            <TouchableOpacity
              style={{
                backgroundColor: '#000',
                padding: 10,
                borderRadius: 20,
                marginBottom: rHeight(10),
              }}
              onPress={() => setShowRegisterModal(false)}>
              <Image
                source={require('../Assets/Close.png')}
                style={{width: 20, height: 20}}
              />
            </TouchableOpacity>
            <View
              style={{
                width: '80%',
                paddingHorizontal: rWidth(16),
                backgroundColor: 'white',
                borderRadius: 10,
                paddingVertical: rHeight(16),
                alignItems: 'center',
              }}>
              <Text
                style={{
                  fontFamily: fonts.Font_600,
                  fontSize: rWidth(14),
                  color: '#000',
                }}>
                Please login to add Address.
              </Text>
              <TouchableOpacity
                style={{
                  backgroundColor: '#F77C00',
                  width: '50%',
                  alignItems: 'center',
                  borderRadius: 12,
                  alignSelf: 'center',
                  marginTop: rHeight(12),
                }}
                onPress={() => {
                  setShowRegisterModal(false); // Close modal
                  navigation.navigate('NumberLogin'); // Navigate to Sign screen
                }}>
                <Text
                  style={{
                    color: '#fff',
                    paddingVertical: rHeight(8),
                    fontFamily: fonts.Font_600,
                    fontSize: rWidth(14),
                  }}>
                 Login
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
      <ScrollView contentContainerStyle={{paddingBottom: 20}}>
        <Text style={AddressStyles.addTxt}>Address</Text>
        <View style={AddressStyles.form}>
          <TextInput
            style={[
              AddressStyles.input,
              {
                width: rWidth(365),
                borderColor: inputStates.input1.focused ? '#F77C00' : '#EBEBEB',
              },
            ]}
            value={name}
            placeholder="Name *"
            placeholderTextColor="#858585"
            onFocus={() => handleFocus('input1')}
            onBlur={() => handleBlur('input1')}
            // onChangeText={text => {
            //   setName(text);
            //   setNameError('');
            // }}
            onChangeText={text => {
              const filteredText = text.replace(/[^a-zA-Z\s]/g, ''); // allows only alphabetic characters and spaces
              setName(filteredText);
              setNameError('');
            }}
          />
        </View>
        {nameError ? (
          <Text
            style={{
              color: 'red',
              fontSize: 10,
              fontFamily: fonts.Font_400,
              marginTop: rHeight(5),
              paddingLeft: rWidth(18),
            }}>
            {nameError}
          </Text>
        ) : null}
        <TextInput
          style={[
            AddressStyles.input,
            {
              width: rWidth(365),
              marginHorizontal: rWidth(15),
               // borderColor: inputStates.input2.focused ? '#F77C00' : '#EBEBEB',
            },
          ]}
          value={doorNo}
          placeholderTextColor="#858585"
          placeholder="House No. / Flat No. *"
          // onFocus={() => handleFocus('input2')}
          // onBlur={() => handleBlur('input2')}
          onChangeText={text => {
            setDoorNo(text);
            setDoorNoError('');
          }}
        />
        {doorNoError ? (
          <Text
            style={{
              color: 'red',
              fontSize: 10,
              fontFamily: fonts.Font_400,
              marginTop: rHeight(5),
              paddingLeft: rWidth(18),
            }}>
            {doorNoError}
          </Text>
        ) : null}
        <TextInput
          style={[
            AddressStyles.input,
            {
              width: rWidth(365),
              marginHorizontal: rWidth(15),
              borderColor: inputStates.input2.focused ? '#F77C00' : '#EBEBEB',
            },
          ]}
          value={area}
          placeholderTextColor="#858585"
          placeholder="Address (Area and street) *"
          onFocus={() => handleFocus('input2')}
          onBlur={() => handleBlur('input2')}
          onChangeText={text => {
            setArea(text);
            setAreaError('');
          }}
        />
        {areaError ? (
          <Text
            style={{
              color: 'red',
              fontSize: 10,
              fontFamily: fonts.Font_400,
              marginTop: rHeight(5),
              paddingLeft: rWidth(18),
            }}>
            {areaError}
          </Text>
        ) : null}

        <View style={AddressStyles.form}>
          <View>
            <TextInput
              style={[
                AddressStyles.input,
                {
                  borderColor: inputStates.input5.focused
                    ? '#F77C00'
                    : '#EBEBEB',
                },
              ]}
              value={city}
              placeholder="City/District/Town *"
              placeholderTextColor="#858585"
              onFocus={() => handleFocus('input5')}
              onBlur={() => handleBlur('input5')}
              onChangeText={text => {
                setcity(text);
                setcityError('');
              }}
            />
            {cityError ? (
              <Text
                style={{
                  color: 'red',
                  fontSize: 10,
                  fontFamily: fonts.Font_400,
                  marginTop: rHeight(5),
                  paddingLeft: rWidth(10),
                }}>
                {cityError}
              </Text>
            ) : null}
          </View>
          <View>
            <TextInput
              value={state}
              style={[
                AddressStyles.input,
                {
                  borderColor: inputStates.input6.focused
                    ? '#F77C00'
                    : '#EBEBEB',
                },
              ]}
              placeholder="State *"
              placeholderTextColor="#858585"
              onFocus={() => handleFocus('input6')}
              onBlur={() => handleBlur('input6')}
              onChangeText={text => {
                setState(text);
                setStateError('');
              }}
            />
            {stateError ? (
              <Text
                style={{
                  color: 'red',
                  fontSize: 10,
                  fontFamily: fonts.Font_400,
                  marginTop: rHeight(5),
                  paddingLeft: rWidth(10),
                }}>
                {stateError}
              </Text>
            ) : null}
          </View>
        </View>
        <View style={AddressStyles.form}>
          <View>
            <TextInput
              style={[
                AddressStyles.input,
                {
                  borderColor: inputStates.input4.focused
                    ? '#F77C00'
                    : '#EBEBEB',
                },
              ]}
              value={locality}
              placeholderTextColor="#858585"
              placeholder="Country *"
              onFocus={() => handleFocus('input4')}
              onBlur={() => handleBlur('input4')}
              onChangeText={text => {
                setlocality(text);
                setlocalityError('');
              }}
            />
            {localityError ? (
              <Text
                style={{
                  color: 'red',
                  fontSize: 10,
                  fontFamily: fonts.Font_400,
                  marginTop: rHeight(5),
                }}>
                {localityError}
              </Text>
            ) : null}
          </View>
          <View>
            <TextInput
              style={[
                AddressStyles.input,
                {
                  borderColor: inputStates.input3.focused
                    ? '#F77C00'
                    : '#EBEBEB',
                },
              ]}
              value={pinCode}
              placeholder="Pin code *"
              placeholderTextColor="#858585"
              onFocus={() => handleFocus('input3')}
              onBlur={() => handleBlur('input3')}
              onChangeText={text => {
                const filteredText = text.replace(/[^0-9]/g, '');
                setPincode(filteredText);
                setPinCodeError('');
              }}
              maxLength={6}
              keyboardType={'number-pad'}
            />
            {pinCodeError ? (
              <Text
                style={{
                  color: 'red',
                  fontSize: 10,
                  fontFamily: fonts.Font_400,
                  marginTop: rHeight(5),
                }}>
                {pinCodeError}
              </Text>
            ) : null}
          </View>
        </View>
        <View style={AddressStyles.form}>
          <View>
            <TextInput
              value={landMark}
              style={[
                AddressStyles.input,
                {
                  borderColor: inputStates.input7.focused
                    ? '#F77C00'
                    : '#EBEBEB',
                },
              ]}
              placeholder="Landmark (Optional)"
              placeholderTextColor="#858585"
              onFocus={() => handleFocus('input7')}
              onBlur={() => handleBlur('input7')}
              onChangeText={text => {
                setLandmark(text);
              }}
            />
          </View>
          <View>
            <TextInput
              value={alternateNumber}
              style={[
                AddressStyles.input,
                {
                  borderColor: inputStates.input8.focused
                    ? '#F77C00'
                    : '#EBEBEB',
                },
              ]}
              placeholderTextColor="#858585"
              keyboardType="numeric"
              maxLength={10}
              placeholder="Mobile Number *"
              onFocus={() => handleFocus('input8')}
              onBlur={() => handleBlur('input8')}
              autoComplete="off"
              autoCorrect={false}
              onChangeText={text => {
                let numericText = text.replace(/[^0-9]/g, '');

                if (numericText.startsWith('91') && numericText.length > 10) {
                  numericText = numericText.slice(2);
                }

                setalternateNumber(numericText);
                setalternateNumberError('');
              }}
            />

            {alternateNumberError ? (
              <Text
                style={{
                  color: 'red',
                  fontSize: 10,
                  fontFamily: fonts.Font_400,
                  marginTop: rHeight(5),
                  paddingLeft: rWidth(10),
                }}>
                {alternateNumberError}
              </Text>
            ) : null}
          </View>
        </View>
        <Text
          style={{
            fontFamily: fonts.Font_400,
            fontSize: rWidth(12),
            color: colors.BLACK,
            marginTop: rHeight(10),
            padding: rWidth(16),
          }}>
          Address type {<Text style={{color: 'red'}}>*</Text>}
        </Text>
        <View
          style={{
            flexDirection: flexVaraiables.ROW,
            paddingHorizontal: rWidth(16),
          }}>
          {AddressTypes?.map(item => (
            <View
              key={item.billingAddressTypeId}
              style={AddressStyles.checkcontainer}>
              <Checkbox
                status={
                  selectedItems === item.billingAddressTypeId
                    ? 'checked'
                    : 'unchecked'
                }
                onPress={() => {
                  setSelectedItems(item.billingAddressTypeId); // Set the selected billing address type ID
                }}
                color={
                  selectedItems === item.billingAddressTypeId
                    ? '#F77C00' // Highlight color when selected
                    : '#94A3B3' // Default color when not selected
                }
              />
              <Text
                style={{
                  fontSize: rWidth(12),
                  fontFamily: fonts.Font_400,
                  marginLeft: rWidth(5),
                  alignSelf: 'center',
                  color: '#858585',
                }}>
                {item.billingAddressTypeName}
              </Text>
            </View>
          ))}
        </View>
        {selectedItemsError ? (
              <Text
                style={{
                  color: 'red',
                  fontSize: 10,
                  fontFamily: fonts.Font_400,
                  marginTop: rHeight(5),
                  paddingLeft: rWidth(10),
                }}>
                {selectedItemsError}
              </Text>
            ) : null}
        <View
          style={{
            flexDirection: flexVaraiables.ROW,
            marginHorizontal: rWidth(20),
            marginTop: rHeight(230),
          }}>
          <Pressable
            style={AddressStyles.cancel}
            onPress={() => {
              // Clear form data
              setData({
                name: '',
                mobile: '',
                email: '',
                password: '',
                confirmPassword: '',
              });

              // Clear error messages
              setError({
                nameError: '',
                mobileError: '',
                emailError: '',
                passwordError: '',
                confirmPasswordError: '',
              });

              navigation.goBack();
            }}>
            <Text style={[AddressStyles.input1]}>Cancel</Text>
          </Pressable>
          <Pressable
            style={AddressStyles.save}
            onPress={async () => {
              const loginUserData = JSON.parse(
                await AsyncStorage.getItem('UserLogin'),
              );
              const userId = loginUserData?.userId;

              // Phone number validation before saving
              if (!alternateNumber || alternateNumber.length !== 10) {
                setalternateNumberError('Please enter valid number.');
                return;
              }
              if (!/^[6789]\d{9}$/.test(alternateNumber)) {
                setalternateNumberError(
                  'Mobile number should start with 6, 7, 8, or 9.',
                );
                return;
              }

              if (!userId || userId === 'guest') {
                setShowRegisterModal(true); // Show modal if user is guest or userId is null
              } else {
                postAddress();
              }
            }}>
            <Text style={[AddressStyles.input2]}>Save & Deliver Here</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
};

export default Address;
