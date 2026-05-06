import {
  View,
  Text,
  StatusBar,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
  SafeAreaView,
  Pressable,
  Alert,
  BackHandler,
  FlatList,
} from 'react-native';
import React, {useState, useCallback, useEffect} from 'react';
import CartStyles from '../Cart/CartStyles';
import {rWidth, rHeight} from '../Themes/pixals';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import {flexVaraiables} from '../Themes/FlexVariables';
import {RadioButton, Checkbox} from 'react-native-paper';
import FastImage from 'react-native-fast-image';
import fonts from '../Themes/Fonts';
import Icon from 'react-native-vector-icons/AntDesign';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
import colors from '../Themes/Colors';
import constStyles from '../Themes/ConstStyles';
import apiConfig from '../Api/ApiConfig';
import {getRequest, postRequest} from '../Api/ApiCall';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon1 from 'react-native-vector-icons/AntDesign';
import Icon2 from 'react-native-vector-icons/AntDesign';
import Toast from 'react-native-toast-message';
import RazorpayCheckout from 'react-native-razorpay';
import {ArrowRight2, CloseCircle, DiscountShape} from 'iconsax-react-native';
import styles from '../Login/Styles';
const Cart = ({route}) => {
  const navigation = useNavigation();

  const [address, setAddress] = useState([]);
  const [cartData, setCartData] = useState([]);
  console.log('cartDataaa', cartData);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [deliveryChargeThreshold, setDeliveryChargeThreshold] = useState(0);
  const [selectedCoupon, setSelectedCoupon] = useState();
  const [discount, setDiscount] = useState(0);
  const [newTotalAmount, setNewTotalAmount] = useState(0);
  const [charges, setCharges] = useState([]);
  const [hasSelectedItems, setHasSelectedItems] = useState(false);
  const [selectedOption, setSelectedOption] = useState('online');
  const [deliveryCharges, setDeliveryCharges] = useState([]);

  const [cashPayment, setCashPayment] = useState([]);
  const [isLoading, setIsLoading] = useState('');
  const [selectedItems, setSelectedItems] = useState(() => {
    return cartData.reduce((acc, item) => {
      acc[item.cartId] = false; // Initialize all items to unselected
      return acc;
    }, {});
  });
  const handleSelection = option => {
    if (option === 'cod' && cashPayment <= charges[0]) {
      return;
    }
    setSelectedOption(option);
  };
  useEffect(() => {
    // Check if there are any items selected
    const anySelected = Object.values(selectedItems).some(status => status);
    setHasSelectedItems(anySelected);
  }, [selectedItems]);

  useFocusEffect(
    useCallback(() => {
      fecthCart();
      fecthAddress();
      fetchCoupons();
      fetchDeliveryCharge();
      fetchDeliveryCharges();
    }, []),
  );
  useEffect(() => {
    const totalAfterDiscount = TotalItemCost - discount;
    setNewTotalAmount(totalAfterDiscount);
  }, [TotalItemCost, discount]);
  useEffect(() => {
    const hasSelectedAddress = selectedAddress !== null;
    const hasSelectedItems =
      Object.keys(selectedItems).length > 0 &&
      Object.values(selectedItems).includes(true);
  }, [selectedAddress, selectedItems]);
  const fetchCoupons = async () => {
    try {
      const coupon = JSON.parse(await AsyncStorage.getItem('Coupons'));
      if (coupon && coupon.offerCode) {
        setSelectedCoupon(coupon);
      } else {
        setSelectedCoupon(null);
      }
    } catch (error) {
      console.error('Error fetching coupons:', error);
    }
  };
  useEffect(() => {
    if (cartData.length > 0) {
      setSelectedItems(prevState => {
        const updatedState = {...prevState};
        cartData.forEach(item => {
          updatedState[item.cartId] = true;
        });
        return updatedState;
      });
    }
  }, [cartData]);
  const fecthAddress = async () => {
    const userLoginData = JSON.parse(await AsyncStorage.getItem('UserLogin'));
    const {userId} = userLoginData;
    try {
      const Addres = await getRequest(
        `${apiConfig.base_Url}${apiConfig.getAddresses_ByuserId(userId)}`,
      );
      setAddress(Addres);
    } catch (e) {
      setIsButtonDisabled(true);
    }
  };
  const deleteAddress = async billingAddressId => {
    try {
      const postAddress = await postRequest(
        `${apiConfig.base_Url}BillingAddresses/${billingAddressId}/Delete`,
        null,
      );
      fecthAddress();
    } catch (error) {}
  };
  const fecthCart = async () => {
    const userLoginData = JSON.parse(await AsyncStorage.getItem('UserLogin'));
    const {userId} = userLoginData;
    try {
      const cartdata = await getRequest(
        `${apiConfig.base_Url}Carts/${userId}/flag`,
      );
      const validCartData = Array.isArray(cartdata) ? cartdata : [];
      const cartWithQuantity = validCartData.map(item => ({
        ...item,
        quantity: item.productdetails.quantity,
      }));
      setCartData(cartWithQuantity);
    } catch (e) {
      console.log(e, 'Error fetching cart data');
    }
  };
  const fetchDeliveryCharges = async () => {
    try {
      const response = await getRequest(`${apiConfig.base_Url}Cod`);
      setDeliveryCharges(response);
    } catch (e) {
      console.log('Error fetching delivery charges:', e);
    }
  };
  const fetchDeliveryCharge = async () => {
    try {
      const response = await getRequest(`${apiConfig.base_Url}DeliveryCharges`);
      setCharges(response);
    } catch (e) {
      Alert.alert('Error', 'Failed to fetch delivery charges.');
    }
  };
  const increaseQuantity = cartId => {
    setCartData(prevCartData => {
      const item = prevCartData.find(cartItem => cartItem.cartId === cartId);
      if (item) {
        if (item.quantity === item.productdetails.stockQuantity) {
          Alert.alert(
            'Stock Limit Reached',
            'You cannot add more items. The product is out of stock.',
          );
          return prevCartData;
        }
        const updatedCart = prevCartData.map(cartItem =>
          cartItem.cartId === cartId
            ? {...cartItem, quantity: cartItem.quantity + 1}
            : cartItem,
        );
        const updatedItem = updatedCart.find(item => item.cartId === cartId);
        updatequantity(cartId, updatedItem.quantity);

        return updatedCart;
      }

      return prevCartData;
    });
    setSelectedItems(prevState => ({
      ...prevState,
      [cartId]: prevState[cartId] || true,
    }));
  };

  const decreaseQuantity = cartId => {
    setCartData(prevCartData => {
      const updatedCart = prevCartData.map(item =>
        item.cartId === cartId && item.quantity > 1
          ? {...item, quantity: item.quantity - 1}
          : item,
      );
      const updatedItem = updatedCart.find(item => item.cartId === cartId);
      updatequantity(cartId, updatedItem.quantity);
      return updatedCart;
    });

    setSelectedItems(prevState => ({
      ...prevState,
      [cartId]: prevState[cartId] || true, // Update only if it was already selected
    }));
  };
  const updatequantity = async (cartId, newQuantity) => {
    const userLoginData = JSON.parse(await AsyncStorage.getItem('UserLogin'));
    const {userId} = userLoginData;
    try {
      // Post the updated quantity to the server for the specific cart item
      const cartdata = await postRequest(
        `${apiConfig.base_Url}UpdateCartQuantity?cartid=${cartId}&userid=${userId}&quantity=${newQuantity}`,
      );
    } catch (e) {
      console.log(e, 'Error updating cart quantity');
    }
  };
  const totalItems = cartData.filter(
    item => item.productdetails.productName !== null,
  ).length;
  const showCartProductDelete = id => {
    if (selectedItemsArray.length === 0) {
      Alert.alert('Please select items before deleting');
      return;
    }

    Alert.alert('!Alert', 'Do you want to remove the product from the cart?', [
      {
        text: 'Cancel',
        style: 'cancel',
        onPress: () => {
          console.log('Cancel Pressed');
        },
      },
      {
        text: 'OK',
        onPress: () => {
          if (removeProductFromCart) {
            removeProductFromCart(id); // Call the function to remove the product } else {
          }
        },
      },
    ]);
  };
  useEffect(() => {
    const totalBeforeDiscount = calculateTotalPrice();
    let discountAmount = 0;
    if (selectedCoupon) {
      const percentage = parseFloat(selectedCoupon.offerPercentage);

      discountAmount = (totalBeforeDiscount * percentage) / 100;
    }
    discountAmount = Math.min(discountAmount, totalBeforeDiscount);
    const finalAmount = totalBeforeDiscount - discountAmount;
    setDiscount(discountAmount);
    setCashPayment(finalAmount);
    setNewTotalAmount(finalAmount);
  }, [cartData, selectedCoupon, selectedItems]);
  const calculateTotalPrice = () => {
    if (!cartData || cartData.length === 0) {
      return 0;
    }

    return cartData.reduce((total, item) => {
      if (
        selectedItems[item.cartId] &&
        item.productdetails.productName !== null
      ) {
        return (
          total +
          parseFloat(item.productdetails.indianafterofferPrice) * item.quantity
        );
      }
      return total;
    }, 0);
  };

  const finalTotalPrice = Math.round(
    newTotalAmount +
      (newTotalAmount < parseFloat(charges[0]?.deliveryCharge)
        ? parseFloat(deliveryCharges[0]?.deliverycharges)
        : 0),
  );
  useEffect(() => {
    if (
      cashPayment < charges[0]?.deliveryCharge &&
      selectedOption !== 'online'
    ) {
      handleSelection('online');
    }
  }, [cashPayment, charges, selectedOption]);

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
  const TotalItemCost = calculateTotalPrice();
  const selectedItemsArray = cartData.filter(
    item => selectedItems[item.cartId],
  );

  const amount = Math.round(finalTotalPrice) * 100;
  // const amount = 3 * 100;

  const OnlinePayment = async () => {
    try {
      if (!selectedItemsArray || selectedItemsArray.length === 0) {
        Alert.alert(
          'Please select items',
          'Please select items before proceeding with payment',
        );
        return;
      }
      if (!address || address.length <= 0) {
        Alert.alert(
          'Add Delivery Address',
          'Please add a delivery address before placing an order.',
        );
        return;
      }
      const outOfStockItems = selectedItemsArray.filter(
        item => item.productdetails.stockQuantity === 0,
      );

      if (outOfStockItems.length > 0) {
        // Show an alert if there are any out of stock items
        Alert.alert(
          'Out of Stock',
          'Some products are out of stock. Please remove them before proceeding.',
          [
            {
              text: 'OK',
              onPress: () => {
                // Handle the removal of out-of-stock items from the selectedItemsArray
                outOfStockItems.forEach(item => {
                  const index = selectedItemsArray.findIndex(
                    selectedItem => selectedItem.cartId === item.cartId,
                  );
                  if (index > -1) {
                    selectedItemsArray.splice(index, 1);
                  }
                });

                // setSelectedItemsArray([...selectedItemsArray]);
              },
            },
          ],
          {cancelable: false},
        );
        return;
      }

      const options = {
        description: 'Credits towards SriRudra',
        image:
          'http://20.198.5.41:7029/api/Upload/Uploads%5C%5CImages%5C%5CWhatsApp%20Image%202024-09-02%20at%2011.46.44%20AM.jpeg',
        currency: 'INR',
        // key: 'rzp_test_aEe0wdnOI2ay8u',
        key: 'rzp_live_djOOjmSZG9Ag1z',
        
        amount: amount,
        name: 'SriRudra',
        prefill: {
          email: 'SriRudra@gmail.com',
          contact: '+919703666665',
          name: 'SriRudra',
        },
        theme: {color: '#2F6FED'},
      };
      RazorpayCheckout.open(options)
        .then(async data => {
          await postTranscations1(data.razorpay_payment_id);
          await postTranscations(data.razorpay_payment_id);

          await AsyncStorage.removeItem('Coupons');
          for (const cartItem of selectedItemsArray) {
            await deleteSuccessOrderCartItems(cartItem.cartId);
          }
          navigation.navigate('Orders');
        })
        .catch(error => {
          console.error('Razorpay Error:', error);
          Alert.alert(
            'Payment Failed',
            'Unable to complete the transaction. Please try again.',
          );
        });
    } catch (error) {
      console.error('Error in OnlinePayment:', error);
      Alert.alert('An unexpected error occurred. Please try again later.');
    }
  };
  const postTranscations1 = async paymentId => {
    const userLoginData = JSON.parse(await AsyncStorage.getItem('UserLogin'));
    const {userId} = userLoginData;
    try {
      const obj = {
        payorderId: 'string',
        payorderId: paymentId ? paymentId : 'string',
        userId: userId,
        amount: String(finalTotalPrice),

        currency: 'INR',
        transactionStatus: paymentId ? 'success' : 'unsuccess',
        // international: contryId == 1 ? false : true,
        isDelete: false,
      };
      const res = await postRequest(`${apiConfig.base_Url}Transactions`, obj);
    } catch (e) {
      console.log(e);
    }
  };

  const postTranscations = async paymentId => {
    const userLoginData = JSON.parse(await AsyncStorage.getItem('UserLogin'));
    const {userId} = userLoginData;
    try {
      if (address.length <= 0) {
        Alert.alert(
          'Add Delivery Address',
          'Please add a delivery address before placing an order.',
        );
      } else {
        selectedItemsArray.forEach(item => {
          const {productId, productdeailId} = item.productdetails;
          // Directly use item.quantity for clarity
          const quantity = item.quantity;
          item.productvsproductdetailsvsquantitylist = `${productId}-${productdeailId}-${quantity}`;
        });
        // Generate combined productDetails
        const formattedSelectedItems = selectedItemsArray.map(item => {
          return item.productvsproductdetailsvsquantitylist;
        });
        const combinedFormattedItems = formattedSelectedItems.join(',');

        // Calculate total quantity
        const totalQuantity = selectedItemsArray.reduce(
          (total, item) => total + item.quantity,
          0,
        );
        let deliveryCharge = '0'; // Default to free delivery
        // Set the correct delivery charge value
        if (newTotalAmount < parseFloat(charges[0]?.deliveryCharge)) {
          deliveryCharge =
            deliveryCharges[0]?.deliverycharges?.toString() || '0';
        }
        const obj = {
          totalPrice: newTotalAmount,
          productDetails: combinedFormattedItems,
          countryId: 1,
          orderedBy: userId,
          quantity: totalQuantity,
          deliveryCharge: deliveryCharge || 0,
          billingAddressId: selectedAddress.billingAddressId,
          createdBy: userId,
          createdDate: new Date().toISOString(),
          isOrderClosed: false,
          payorderId: paymentId ? paymentId : 'string',
        };
        if (selectedCoupon && selectedCoupon.offerId !== 0) {
          obj.offerId = selectedCoupon.offerId;
          obj.offerCode = selectedCoupon.offerCode || '';
          obj.offerPercentage = selectedCoupon.offerPercentage || ''; // Add percentage
        }

        if (newTotalAmount < parseFloat(charges[0]?.deliveryCharge)) {
          obj.deliveryChargesId = charges[0]?.deliveryChargesId;
          obj.deliveryCharges = charges[0]?.deliverycharges?.toString() || '0'; // Ensure deliveryCharges is in string format
        }

        const post = await postRequest(
          `${apiConfig.base_Url}${apiConfig.postOrders}`,
          obj,
        );
        await AsyncStorage.removeItem('Coupons');
        selectedItemsArray.forEach(async cartItem => {
          await deleteSuccessOrderCartItems(cartItem.cartId);
        });
        navigation.navigate('Orders');
      }
    } catch (error) {
      console.log(error, 'error=====');
    }
  };
  const postOrders = async (paymentId, orderId) => {
    const userLoginData = JSON.parse(await AsyncStorage.getItem('UserLogin'));
    const {userId} = userLoginData;

    try {
      if (address.length <= 0) {
        Alert.alert(
          'Add Delivery Address',
          'Please add a delivery address before placing an order.',
        );
        return; // Early return if address is not valid
      }

      // Check if any selected item is out of stock
      const outOfStockItems = selectedItemsArray.filter(
        item => item.productdetails.stockQuantity === 0,
      );

      if (outOfStockItems.length > 0) {
        // Show an alert if there are any out of stock items
        Alert.alert(
          'Out of Stock',
          'Some products are out of stock. Please remove them before proceeding.',
          [
            {
              text: 'OK',
              onPress: () => {
                // Handle the removal of out-of-stock items from the selectedItemsArray
                outOfStockItems.forEach(item => {
                  const index = selectedItemsArray.findIndex(
                    selectedItem => selectedItem.cartId === item.cartId,
                  );
                  if (index > -1) {
                    selectedItemsArray.splice(index, 1); // Remove out-of-stock items from the cart
                  }
                });
                // Ensure that the cart page remains active, without navigating
                // setSelectedItemsArray([...selectedItemsArray]); // Re-render the updated cart items
              },
            },
          ],
          {cancelable: false},
        );
        return; // Don't proceed further until out-of-stock items are removed
      }

      setIsLoading(true); // Start loading

      // Format the selected items for the order
      selectedItemsArray.forEach(item => {
        const {productId, productdeailId} = item.productdetails;
        const updatedQuantity = item.quantity;
        item.productvsproductdetailsvsquantitylist = `${productId}-${productdeailId}-${updatedQuantity}`;
      });

      const formattedSelectedItems = selectedItemsArray.map(item => {
        return item.productvsproductdetailsvsquantitylist;
      });

      const combinedFormattedItems = formattedSelectedItems.join(',');

      const totalQuantity = selectedItemsArray.reduce(
        (total, item) => total + item.quantity,
        0,
      );

      const obj = {
        totalPrice: newTotalAmount,
        productDetails: combinedFormattedItems,
        countryId: 1,
        orderedBy: userId,
        quantity: totalQuantity,
        addresses: selectedAddress,
        billingAddressId: selectedAddress.billingAddressId,
        createdBy: userId,
        createdDate: new Date().toISOString(),
        isOrderClosed: false,
        payorderId: null || '',
      };

      if (selectedCoupon !== undefined && selectedCoupon?.offerId !== 0) {
        obj.offerId = selectedCoupon?.offerId || 0;
        console.log('Coupon Added:', selectedCoupon?.offerId);
      }

      console.log('Sending POST request to API...');
      const post = await postRequest(
        `${apiConfig.base_Url}${apiConfig.postOrders}`,
        obj,
      );

      await AsyncStorage.removeItem('Coupons');
      // Don't navigate to 'Orders', just stay on the cart page
      setIsLoading(false);
      Alert.alert('Order placed successfully', 'Your order has been placed.');

      // Optionally, clear selectedItemsArray from the cart
      selectedItemsArray.forEach(async cartItem => {
        await deleteSuccessOrderCartItems(cartItem.cartId);
      });
      navigation.navigate('Orders');
    } catch (error) {
      console.error('Error in postOrders function:', error.response);
      setIsLoading(false);
    }
  };

  const deleteSuccessOrderCartItems = async id => {
    try {
      const deleteCart = await postRequest(
        `${apiConfig.base_Url}${apiConfig.deleteCart_ById(id)}`,
        null,
      );
    } catch (error) {}
  };
  useEffect(() => {
    if (address.length > 0) {
      setSelectedAddress(address[0]); // Set the first address as selected by default
    }
  }, [address]);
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
    <SafeAreaView style={constStyles.main_container}>
      <StatusBar
        barStyle="dark-content"
        hidden={false}
        backgroundColor="#F77C00"
        translucent={true}
      />
      <View style={[CartStyles.Header, {alignItems: 'center'}]}>
        <TouchableOpacity
          onPress={() => {
            navigation.goBack();
          }}>
          <Image
            source={require('../Assets/leftarrow.png')}
            style={CartStyles.arrow}
          />
        </TouchableOpacity>
        <Text style={CartStyles.Text}>My Cart</Text>
      </View>
      <View>
        {cartData.length === 0 ||
        cartData.every(item => item.productdetails.productName === null) ? (
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: rHeight(100),
            }}>
            <Image
              style={{width: '60%', height: '50%'}}
              source={require('../Assets/cart.png')}
            />
            <View
              style={{
                paddingLeft: rWidth(16),
                paddingRight: rWidth(16),
                alignItems: 'center',
              }}>
              <Text
                style={{
                  fontFamily: fonts.Font_600,
                  color: '#3E3734',
                  paddingTop: rHeight(24),
                }}>
                Empty Cart!
              </Text>
              <Text
                style={{
                  fontFamily: fonts.Font_400,
                  color: '#858585',
                  marginTop: rHeight(8),
                }}>
                It looks like your cart is empty. Let’s find some products
                you’ll love! 😋
              </Text>
            </View>
            <TouchableOpacity
              style={{
                backgroundColor: '#F77C00',
                paddingHorizontal: rWidth(50),
                paddingVertical: rHeight(12),
                borderRadius: rWidth(16),
                marginTop: rHeight(24),
              }}
              onPress={() => {
                navigation.navigate('Home');
              }}>
              <Text
                style={{
                  fontFamily: fonts.Font_600,
                  color: '#fff',
                  fontSize: rWidth(14),
                }}>
                Browse
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <ScrollView
              showsVerticalScrollIndicator={false}
              snapToInterval={10}
              contentContainerStyle={{
                marginTop: rHeight(3),
                marginBottom: rHeight(150),
              }}>
              <View style={CartStyles.view_con}>
                <View
                  style={{
                    flexDirection: flexVaraiables.ROW,
                    alignItems: flexVaraiables.CENTER,
                    justifyContent: flexVaraiables.SPACEBETWEEN,
                  }}>
                  <Text style={[CartStyles.address_header, {width: '40%'}]}>
                    Deliver to
                  </Text>
                  
                  <View style={CartStyles.address_con}>
                    <Pressable
                      onPress={() => {
                        navigation.navigate('Address');
                      }}>
                      <Text style={CartStyles.changes_text}>Add Address</Text>
                    </Pressable>
                  </View>
                </View>
                <ScrollView
                  style={{maxHeight: rHeight(150)}}
                  nestedScrollEnabled={true}>
                  {address.map((item, index) => (
                    <View key={item.billingAddressId}>
                      <View
                        style={{
                          flexDirection: flexVaraiables.ROW,
                          marginTop: rHeight(10),
                        }}>
                        <RadioButton
                          value={item}
                          status={
                            selectedAddress === item ? 'checked' : 'unchecked'
                          }
                          onPress={() => setSelectedAddress(item)}
                          color={colors.BUTTON_COLOR}
                        />
                        <View>
                          <Text style={CartStyles.address_text}>
                            {item.name}
                          </Text>
                          <Text
                            numberOfLines={1}
                            ellipsizeMode="tail"
                            style={{
                              color: '#858585',
                              marginTop: rHeight(5),
                              width: rWidth(250),
                            }}>
                            {item.addressLine1}, {item.addressLine2}
                          </Text>
                          <Text
                            numberOfLines={2}
                            ellipsizeMode="tail"
                            style={{
                              color: '#858585',
                              marginTop: rHeight(5),
                              width: rWidth(185),
                            }}>
                            {item.landmark}, {item.city}, {item.state},{' '}
                            {item.pincode}
                          </Text>
                          <Text style={{marginTop: rHeight(5)}}>
                            {item.alternatenumber}
                          </Text>
                        </View>
                      </View>
                      <View style={CartStyles.addressLine2}>
                        <Pressable
                          onPress={() => navigation.navigate('Address', {item})}
                          style={{
                            flexDirection: 'row',
                            alignItems: flexVaraiables.CENTER,
                          }}>
                          <Icon1
                            name="edit"
                            size={15}
                            style={{color: colors.BUTTON_COLOR}}
                          />
                          <Text style={CartStyles.edit}>Edit</Text>
                        </Pressable>

                        <Pressable
                          onPress={() => deleteAddress(item.billingAddressId)}
                          style={{
                            flexDirection: 'row',
                            alignItems: flexVaraiables.CENTER,
                            marginLeft: rWidth(10),
                          }}>
                          <Icon2
                            name="delete"
                            size={15}
                            style={{color: colors.BUTTON_COLOR}}
                          />
                          <Text style={CartStyles.delete}>Delete</Text>
                        </Pressable>
                      </View>
                    </View>
                  ))}
                </ScrollView>
              </View>

              <View style={CartStyles.view_con}>
                <Text style={[CartStyles.cartListHeader_1]}>
                  Your Items ({totalItems})
                </Text>
                <View style={CartStyles.top}>
                  <FlatList
                    data={cartData.filter(
                      item => item.productdetails.productName !== null,
                    )}
                    keyExtractor={item => item.cartId.toString()}
                    renderItem={({item}) => (
                      <View style={CartStyles.productCard_1}>
                        <View style={{flexDirection: 'row', alignItems: 'center',borderWidth:2,borderColor:'#E1E6EF',borderRadius:99,marginRight:rWidth(8)}}>
                        <Checkbox
                          status={
                            selectedItems[item.cartId] ? 'checked' : 'unchecked'
                          }
                          onPress={() => {
                            setSelectedItems(prev => ({
                              ...prev,
                              [item.cartId]: !prev[item.cartId],
                            }));
                          }}
                          color={
                            selectedItems[item.cartId]
                              ? colors.BUTTON_COLOR
                              : '#94A3B3'
                          }
                          
                          
                        />
                        </View>
                        <TouchableOpacity
                          onPress={() => {
                            navigation.navigate('Product', {
                              productsId: item.productdetails.productId,
                            });
                          }}>
                          <FastImage
                            source={{
                              uri: item.productdetails.productImage
                                ? `${apiConfig.base_Url}${
                                    apiConfig.upload
                                  }${encodeURI(
                                    item.productdetails.productImage.split(
                                      ',',
                                    )[0],
                                  )}`
                                : `${apiConfig.base_Url}${
                                    apiConfig.upload
                                  }/${encodeURI(
                                    item.productdetails.productImage,
                                  )}`, // Provide a default image
                            }}
                            style={CartStyles.product_listImage}
                            resizeMode="contain"
                          />
                        </TouchableOpacity>

                        <TouchableOpacity
                          onPress={() => {
                            navigation.navigate('Product', {
                              productsId: item.productdetails.productId,
                            });
                          }}
                          style={CartStyles.left}>
                          <Text
                            numberOfLines={1}
                            style={{
                              color: 'rgba(29, 36, 51, 0.80)',
                              fontFamily: fonts.Font_600,
                              fontSize: rWidth(14),
                              width: '85%',
                            }}>
                            {item.productdetails.productName}
                          </Text>

                          <Text
                            numberOfLines={1}
                            style={[
                              CartStyles.lproduct_brand,
                              {
                                marginTop: rHeight(4),
                                fontSize: rWidth(14),
                                fontFamily: fonts.Font_700,
                              },
                            ]}>
                            ₹
                            {item.productdetails.indianafterofferPrice *
                              item.quantity}
                          </Text>
                          {item.sizeName && (
                            <Text
                              numberOfLines={1}
                              style={CartStyles.lproduct_name}>
                              {item.productdetails.sizeName}
                            </Text>
                          )}
                          {item.productdetails.stockQuantity === 0 && (
                            <Text
                              style={{
                                color: colors.Red,
                                fontSize: 14,
                                fontFamily: fonts.Font_700,
                                marginTop: rHeight(5),
                              }}>
                              Out of Stock
                            </Text>
                          )}
                        </TouchableOpacity>

                        <View style={CartStyles.quantitySelector}>
                          <TouchableOpacity
                            onPress={() =>
                              item.quantity > 1
                                ? decreaseQuantity(item.cartId)
                                : showCartProductDelete(item.cartId)
                            }>
                            <Icon
                              name={item.quantity > 1 ? 'minus' : 'delete'}
                              size={20}
                              color={item.quantity > 1 ? '#F77C00' : '#E44956'}
                            />
                          </TouchableOpacity>
                          <Text style={CartStyles.quantityText_1}>
                            {item.quantity}
                          </Text>
                          <TouchableOpacity
                            onPress={() => increaseQuantity(item.cartId)}>
                            <Icon name="plus" size={20} color={'#F77C00'} />
                          </TouchableOpacity>
                        </View>
                        <View
                          style={{
                            flexDirection: flexVaraiables.ROW,
                            marginTop: rHeight(1),
                          }}>
                          <Text
                            numberOfLines={1}
                            style={[
                              CartStyles.lproduct_brand1,
                              {
                                marginLeft: rWidth(1),
                                textDecorationLine: 'line-through',
                              },
                            ]}>
                            {/* ₹
                              {item.productdetails.sellingPrice * item.quantity} */}
                          </Text>
                        </View>
                      </View>
                    )}
                  />
                </View>
              </View>
              <View
                style={[CartStyles.view_con, {flex: 1, flexDirection: 'row'}]}>
                <View
                  style={{flex: 1, flexDirection: 'row', alignItems: 'center'}}>
                  <RadioButton
                    value="online"
                    status={
                      selectedOption === 'online' ? 'checked' : 'unchecked'
                    }
                    onPress={() => handleSelection('online')}
                    color={colors.BUTTON_COLOR}
                  />
                  <Text style={[CartStyles.address_header]}>
                    Online Payment
                  </Text>
                </View>
                {cashPayment >= charges[0]?.deliveryCharge && (
                  <View
                    style={{
                      flex: 1,
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}>
                    <RadioButton
                      value="cod"
                      status={
                        selectedOption === 'cod' ? 'checked' : 'unchecked'
                      }
                      onPress={() => handleSelection('cod')}
                      color={colors.BUTTON_COLOR}
                    />
                    <Text
                      style={[
                        CartStyles.address_header,
                        {fontSize: rWidth(14)},
                      ]}>
                      Cash on Delivery
                    </Text>
                  </View>
                )}
              </View>
              <View style={[CartStyles.view_con, {alignItems: 'center'}]}>
                <Text
                  style={[
                    CartStyles.address_header,
                    {color: '#F77C00', fontSize: rWidth(14)},
                  ]}>
                  Cash On Delivery will be applicable for orders greater than ₹
                  {charges[0]?.deliveryCharge}
                </Text>
              </View>
              <View style={CartStyles.view_con}>
                <View
                  style={{
                    flexDirection: flexVaraiables.ROW,
                    alignItems: flexVaraiables.CENTER,
                    justiftContent: flexVaraiables.SPACEBETWEEN,
                  }}>
                  <Text style={CartStyles.address_header}>
                    Discount Coupons
                  </Text>
                  <Pressable
                    style={{position: flexVaraiables.ABSOLUTE, right: 0}}
                    onPress={() => {
                      navigation.navigate('Coupons');
                    }}>
                    <Text style={[CartStyles.changes_text]}>View all</Text>
                  </Pressable>
                </View>
                <View style={CartStyles.coupons_con}>
                  <Icons name="tag" size={20} color={'#858585'} />
                  <Text style={CartStyles.coupon_text}>
                    {selectedCoupon && selectedCoupon.offerCode
                      ? `${selectedCoupon.offerCode}`
                      : 'Apply Coupon Code'}
                  </Text>
                  {selectedCoupon && selectedCoupon.offerCode ? (
                    <View style={{marginLeft: rWidth(60)}}>
                      <CloseCircle
                        size={24}
                        color="#F77C00"
                        onPress={() => {
                          setSelectedCoupon(null);
                          AsyncStorage.removeItem('Coupons');
                        }}
                      />
                    </View>
                  ) : (
                    <TouchableOpacity
                      style={[
                        CartStyles.apply_con,
                        {
                          backgroundColor: Object.values(selectedItems).some(
                            status => status,
                          )
                            ? '#F77C00' // or any other active background color
                            : 'gray', // disabled background color
                        },
                      ]}
                      onPress={() => {
                        if (!selectedCoupon) {
                          navigation.navigate('Coupons'); // Now this will work properly
                        }
                      }}
                      disabled={
                        !Object.values(selectedItems).some(status => status)
                      }>
                      <Text style={CartStyles.apply_text}>Apply</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
              {/* {charges < 1000 && ( */}
              <View style={[CartStyles.view_con, {alignItems: 'center'}]}>
                <Text
                  style={[
                    CartStyles.address_header,
                    {color: '#F77C00', fontSize: rWidth(14)},
                  ]}>
                  Delivery Charges will be applicable for orders less than ₹
                  {charges[0]?.deliveryCharge}
                </Text>
              </View>
              <View style={[CartStyles.view_con, {paddingBottom: rHeight(50)}]}>
                <Text style={CartStyles.address_header}>Price Details</Text>
                <View
                  style={{
                    flexDirection: flexVaraiables.ROW,
                    alignItems: flexVaraiables.CENTER,
                    justiftContent: flexVaraiables.SPACEBETWEEN,
                    marginTop: rHeight(16),
                  }}>
                  <Text
                    numberOfLines={1}
                    style={[CartStyles.lproduct_brand, {width: rWidth(300)}]}>
                    Product Price
                  </Text>
                  <Text numberOfLines={1} style={[CartStyles.lproduct_brand]}>
                    ₹ {Math.round(calculateTotalPrice())}
                  </Text>
                </View>
                {selectedCoupon && (
                  <View>
                    <View
                      style={{
                        flexDirection: flexVaraiables.ROW,
                        alignItems: flexVaraiables.CENTER,
                        justiftContent: flexVaraiables.SPACEBETWEEN,
                        marginTop: rHeight(16),
                      }}>
                      <Text
                        numberOfLines={1}
                        style={[
                          CartStyles.lproduct_brand,
                          {width: rWidth(300)},
                        ]}>
                        Coupon Discount
                      </Text>
                      <Text
                        numberOfLines={1}
                        style={[CartStyles.lproduct_brand]}>
                        {selectedCoupon.offerPercentage || '0'}%
                      </Text>
                    </View>
                  </View>
                )}
                {(!selectedItemsArray ||
                  selectedItemsArray.length === 0 ||
                  newTotalAmount < parseFloat(charges[0]?.deliveryCharge)) && (
                  <View
                    style={{
                      flexDirection: flexVaraiables.ROW,
                      alignItems: flexVaraiables.CENTER,
                      justiftContent: flexVaraiables.SPACEBETWEEN,
                      marginTop: rHeight(16),
                    }}>
                    <Text
                      numberOfLines={1}
                      style={[CartStyles.lproduct_brand, {width: rWidth(300)}]}>
                      Delivery Charges
                    </Text>
                    <Text numberOfLines={1} style={[CartStyles.lproduct_brand]}>
                      ₹{' '}
                      {selectedItemsArray && selectedItemsArray.length === 0
                        ? 0
                        : deliveryCharges[0]?.deliverycharges || 0}
                    </Text>
                  </View>
                )}
                <View style={[CartStyles.dotted_line]} />
                {cartData.length > 0 && (
                  <View
                    style={{
                      flexDirection: flexVaraiables.ROW,
                      alignItems: flexVaraiables.CENTER,
                      justiftContent: flexVaraiables.SPACEBETWEEN,
                      marginTop: rHeight(16),
                    }}>
                    <Text
                      style={[CartStyles.address_header, {width: rWidth(300)}]}>
                      Total Price
                    </Text>
                    <Text numberOfLines={1} style={[CartStyles.address_header]}>
                      ₹{' '}
                      {Math.round(
                        selectedItemsArray && selectedItemsArray.length === 0
                          ? 0
                          : finalTotalPrice || 0,
                      )}
                    </Text>
                  </View>
                )}
                <View style={[CartStyles.dotted_line]} />
                <Text
                  style={[
                    CartStyles.address_header,
                    {color: '#08875D', marginTop: rHeight(10)},
                  ]}>
                  You will save ₹ {discount.toFixed(2)} on this order
                </Text>
              </View>
              <View style={{height: rHeight(145)}} />
            </ScrollView>
          </>
        )}
      </View>
      {/* {cartData.length > 0 && (
        <View style={CartStyles.bottom_con}>
          <Text style={[CartStyles.address_header, {marginTop: rHeight(5)}]}>
            ₹{' '}
            {selectedItemsArray.length === 0
              ? 0
              : Math.round(finalTotalPrice || 0)}
          </Text>
          <TouchableOpacity
            onPress={() => {
              if (!selectedOption) {
                Alert.alert(
                  'Select Payment Option',
                  'Please select a payment option to proceed.',
                );
              } else {
                selectedOption === 'online' ? OnlinePayment() : postOrders();
              }
            }}
            style={[CartStyles.apply_con]}>
            <Text style={CartStyles.apply_text}>Place Order</Text>
          </TouchableOpacity>
        </View>
      )} */}
      {cartData.length > 0 &&
        !cartData.some(item => item.productdetails.productName === null) && (
          <TouchableOpacity
            onPress={() => {
              if (!selectedOption) {
                Alert.alert(
                  'Select Payment Option',
                  'Please select a payment option to proceed.',
                );
              } else {
                selectedOption === 'online' ? OnlinePayment() : postOrders();
              }
            }}
            style={{
              position: 'absolute',
              bottom: 0,
              backgroundColor: '#F77C00',
              width: '100%',
              paddingHorizontal: rWidth(16),
              paddingVertical: rHeight(16),
            }}>
            <Text style={[CartStyles.apply_text, {textAlign: 'center'}]}>
              Place Order
            </Text>
          </TouchableOpacity>
        )}
    </SafeAreaView>
  );
};

export default Cart;
