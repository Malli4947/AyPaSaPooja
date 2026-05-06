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
  Modal,
  TouchableWithoutFeedback,
} from 'react-native';
import React, {useState, useCallback, useEffect} from 'react';
import CartStyles from '../Cart/CartStyles';
import {rWidth, rHeight} from '../Themes/pixals';
import Icon2 from 'react-native-vector-icons/AntDesign';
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
import {CloseCircle} from 'iconsax-react-native';
import Styles from '../Home/Styles';
const LocalCart = () => {
  const navigation = useNavigation();
  const [cartData, setCartData] = useState([]);

  const [hasSelectedItems, setHasSelectedItems] = useState(false);
  const [newTotalAmount, setNewTotalAmount] = useState(0);
  const [charges, setCharges] = useState([]);
  // const [selectedItems, setSelectedItems] = useState({});
  const [discount, setDiscount] = useState(0);
  const [quantity, setQuantity] = useState({});
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const [deliveryCharges, setDeliveryCharges] = useState('');
  const [cashPayment, setCashPayment] = useState([]);
  const [selectedOption, setSelectedOption] = useState('online');
  const [selectedItems, setSelectedItems] = useState({});

  const handleSelection = option => {
    if (option === 'cod' && cashPayment <= 1000) {
      return;
    }
    setSelectedOption(option);
  };

  useEffect(() => {
    initializeSelectedItems();
}, [cartData]);

const initializeSelectedItems = () => {
    if (cartData.length === 0) return;
    
    const allSelected = cartData.reduce((acc, item, index) => {
        acc[index] = !!item.productToLocalCart.quantity;
        return acc;
    }, {});
    
    // Select the first item by default
    allSelected[0] = true;
    
    setSelectedItems(allSelected);
};

  useFocusEffect(
    useCallback(() => {
      const fetchCartData = async () => {
        try {
          const savedCartData = await AsyncStorage.getItem('CartData');
          const fetchedCartData = savedCartData
            ? JSON.parse(savedCartData)
            : [];
          const cartWithQuantity = fetchedCartData.map(item => ({
            ...item,
            productToLocalCart: {
              ...item.productToLocalCart,
              quantity: item.productToLocalCart?.quantity || NaN,
              size: item.productToLocalCart?.size,
            },
          }));

          // Set the cart data to state
          setCartData(cartWithQuantity);

          // Save the updated cart data to AsyncStorage as well
          await AsyncStorage.setItem(
            'CartData',
            JSON.stringify(cartWithQuantity),
          );
        } catch (error) {
          console.error('Error fetching or updating cart data:', error);
        }
      };

      fetchCartData();

      return () => {
        setCartData([]); // Cleanup if needed
      };
    }, []),
  );

  const showCartProductDelete = index => {
    if (cartData.length === 0) {
      Alert.alert('Error', 'No items available to delete');
      return;
    }
    if (index < 0 || index >= cartData.length) {
      console.error(`Invalid index: ${index}`);
      return;
    }
    Alert.alert('!Alert', 'Do you want to remove the product from the cart?', [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'OK',
        onPress: async () => {
          const updatedCartData = [...cartData];
          const itemToDelete = updatedCartData.splice(index, 1)[0];
          try {
            if (itemToDelete?.productToLocalCart?.id) {
              // Call API to delete item from server
              await deleteRequest(
                `${apiConfig.base_Url}Carts/${itemToDelete.productToLocalCart.id}`,
              );
            }
            // Update AsyncStorage and state
            await AsyncStorage.setItem(
              'CartData',
              JSON.stringify(updatedCartData),
            );
            setCartData(updatedCartData);
          } catch (error) {
            console.error('Error deleting cart item:', error);
          }
        },
      },
    ]);
  };
  useEffect(() => {
    const totalBeforeDiscount = calculateTotalPrice();
    // No coupon logic, calculate directly
    const discountAmount = 0; // No discount applied
    const finalAmount = totalBeforeDiscount - discountAmount;

    setDiscount(discountAmount);
    setCashPayment(finalAmount);
    setNewTotalAmount(finalAmount);
  }, [cartData, selectedItems]);
  const calculateTotalPrice = () => {
    let totalPrice = 0;
    cartData.forEach((item, index) => {
      if (selectedItems[index]) {
        totalPrice +=
          item.productToLocalCart.product.afteroffersellingprice *
          item.productToLocalCart.quantity;
      }
    });
    return totalPrice;
  };
  const selectedItemsCount = Object.keys(selectedItems).length;
  const totalProductPrice = calculateTotalPrice() || 0;
  const deliveryChargeThreshold =
    parseFloat(charges[0]?.deliveryCharge) || 1000;
  const deliveryCharge = parseFloat(deliveryCharges[0]?.deliverycharges) || 0;

  const finalTotalPrice =
    selectedItemsCount > 0
      ? Math.round(
          totalProductPrice +
            (totalProductPrice < deliveryChargeThreshold ? deliveryCharge : 0),
        )
      : 0;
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
      const response = await getRequest(
        `${apiConfig.base_Url}DeliveryCharges/1`,
      );

      setCharges(response);
    } catch (e) {
      Alert.alert('Error', 'Failed to fetch delivery charges.');
    }
  };
  useFocusEffect(
    useCallback(() => {
      fetchDeliveryCharges();
      fetchDeliveryCharge();
    }, []),
  );
  const handleIncrement = index => {
    setCartData(prevCartData => {
      const updatedCartData = prevCartData.map((item, idx) => {
        if (idx === index) {
          const productDetails = item.productToLocalCart?.product;
          if (!productDetails || !productDetails.stockQuantity) {
            return item;
          }
          const stockQuantity = Number(productDetails.stockQuantity);
          const currentQuantity = item.productToLocalCart?.quantity || 0;

          // Prevent increment if stockQuantity is equal to current quantity
          if (currentQuantity >= stockQuantity) {
            Alert.alert(
              'Stock Limit Reached',
              'You cannot add more items as the stock limit has been reached.',
            );
            return item; // Don't update the item if quantity is already at stock limit
          }

          // Allow the increment if stock is available
          return {
            ...item,
            productToLocalCart: {
              ...item.productToLocalCart,
              quantity: currentQuantity + 1, // Increment quantity by 1
            },
            cartItem: {
              ...item.cartItem,
              productvsproductdetailsvsquantitylist: `${
                item.cartItem.productvsproductdetailsvsquantitylist.split(
                  '-',
                )[0]
              }-${
                item.cartItem.productvsproductdetailsvsquantitylist.split(
                  '-',
                )[1]
              }-${currentQuantity + 1}`,
            },
          };
        }
        return item; // Return the item unchanged if it's not the one we are updating
      });

      // Check if the product is already in the cart
      const productExistsInCart = prevCartData.some(
        item =>
          item.productToLocalCart.product.productId ===
          prevCartData[index].productToLocalCart.product.productId,
      );

      // If the product exists and is at stock limit, prevent adding again
      if (!productExistsInCart) {
        const newProduct = {
          ...prevCartData[index], // Create a copy of the item to be added
          productToLocalCart: {
            ...prevCartData[index].productToLocalCart,
            quantity: 1, // New product instance with quantity 1
          },
        };

        updatedCartData.push(newProduct); // Add the new product to the cart
      }

      // Save updated cart data to AsyncStorage
      AsyncStorage.setItem('CartData', JSON.stringify(updatedCartData));

      return updatedCartData; // Return updated cart data
    });
  };

  const handleDecrement = index => {
    setCartData(prevCartData => {
      const updatedCartData = prevCartData.map((item, idx) =>
        idx === index && item.productToLocalCart.quantity > 1
          ? {
              ...item,
              productToLocalCart: {
                ...item.productToLocalCart,
                quantity: item.productToLocalCart.quantity - 1,
              },
              cartItem: {
                ...item.cartItem,
                productvsproductdetailsvsquantitylist: `${
                  item.cartItem.productvsproductdetailsvsquantitylist.split(
                    '-',
                  )[0]
                }-${
                  item.cartItem.productvsproductdetailsvsquantitylist.split(
                    '-',
                  )[1]
                }-${item.productToLocalCart.quantity - 1}`,
              },
            }
          : item,
      );

      // Save updated cart data to AsyncStorage
      AsyncStorage.setItem('CartData', JSON.stringify(updatedCartData));

      return updatedCartData;
    });

    // After decrementing, make sure only the modified item is selected
    setSelectedItems(prevSelectedItems => ({
      ...prevSelectedItems,
      [index]: true,
    }));
  };

  const toggleSelection = index => {
    setSelectedItems(prevSelectedItems => {
      const newSelectedItems = {...prevSelectedItems};

      if (newSelectedItems[index]) {
        delete newSelectedItems[index]; // Unselect the item
      } else {
        newSelectedItems[index] = true; // Select the item
      }

      return newSelectedItems;
    });
  };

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
      {/* Modal */}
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
              style={Styles.mod}
              onPress={() => setShowRegisterModal(false)}>
              <Image
                source={require('../Assets/Close.png')}
                style={{width: 20, height: 20}}
              />
            </TouchableOpacity>
            <View style={Styles.main1}>
              <Text style={Styles.main}>{modalMessage}</Text>
              <TouchableOpacity
                style={Styles.registerBtn}
                onPress={() => {
                  setShowRegisterModal(false); // Close modal
                  navigation.navigate('NumberLogin'); // Navigate to Sign screen
                }}>
                <Text
                  style={[
                    Styles.registerTxt,
                    {fontFamily: fonts.Font_600, fontSize: rWidth(14)},
                  ]}>
                  Login
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
      <View>
        {cartData.length === 0 ? (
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
                    justiftContent: flexVaraiables.SPACEBETWEEN,
                  }}>
                  <Text style={CartStyles.address_header}>Deliver to</Text>
                  <View style={CartStyles.address_con}>
                    <Pressable
                      onPress={() => {
                        const isLoggedIn = false;
                        if (isLoggedIn) {
                          navigation.navigate('Address');
                        } else {
                          setShowRegisterModal(true);
                          setModalMessage('Please login to add Address.');
                        }
                      }}>
                      <Text style={CartStyles.changes_text}>Add Address</Text>
                    </Pressable>
                  </View>
                </View>
              </View>
              <View style={CartStyles.view_con}>
                <View style={CartStyles.top}>
                  {cartData.map((item, index) => {
                    const productImages =
                      item.productToLocalCart.product.productImage.split(',');
                    const firstImage = productImages[0];
                    const imageUrl = `${apiConfig.base_Url}${
                      apiConfig.upload
                    }${encodeURI(firstImage)}`;

                    return (
                      <View key={index} style={CartStyles.productCard_1}>
                        {/* Checkbox to select/deselect an item */}
                        <View style={{flexDirection: 'row', alignItems: 'center',borderWidth:2,borderColor:'#E1E6EF',borderRadius:99,marginRight:rWidth(8)}}>
                        <Checkbox
                          status={
                            selectedItems[index] ? 'checked' : 'unchecked'
                          }
                          onPress={() => toggleSelection(index)}
                          color={selectedItems[index] ? '#F77C00' : '#94A3B3'}
                        />
                        </View>
                        {/* Product Image */}
                        <FastImage
                          source={{
                            uri: imageUrl,
                          }}
                          style={CartStyles.product_listImage}
                          resizeMode="contain"
                        />
                        {/* Product Details */}
                        <View
                          style={[CartStyles.left, {marginTop: rHeight(10)}]}>
                          <Text
                            numberOfLines={1}
                            style={CartStyles.lproduct_brand}>
                            {item.productToLocalCart.product.productName}
                          </Text>
                          <Text
                            numberOfLines={1}
                            style={[CartStyles.lproduct_name, {width: '90%'}]}>
                            {
                              item.productToLocalCart.product
                                .productCategoryName
                            }
                          </Text>

                          <Text
                            numberOfLines={1}
                            style={CartStyles.lproduct_name}>
                            ₹
                            {(
                              item.productToLocalCart.product
                                .afteroffersellingprice *
                              cartData[index]?.productToLocalCart?.quantity
                            ).toFixed(2)}
                          </Text>
                          <Text
                            numberOfLines={1}
                            style={CartStyles.lproduct_name}>
                            {item.productToLocalCart.selectedWeightName}
                          </Text>
                        </View>

                        {/* Quantity Selector */}
                        <View style={CartStyles.quantitySelector}>
                          {/* Decrement Button or Delete Button */}
                          {cartData[index]?.productToLocalCart?.quantity > 1 ? (
                            <TouchableOpacity
                              style={CartStyles.increment_decrement_btn}
                              onPress={() => handleDecrement(index)}>
                              <Icon name="minus" size={20} color="#F77C00" />
                            </TouchableOpacity>
                          ) : (
                            <TouchableOpacity
                              onPress={() => showCartProductDelete(index)}>
                              <Icon2 name="delete" size={20} color="#E44956" />
                            </TouchableOpacity>
                          )}

                          {/* Quantity Display */}
                          <Text
                            style={[
                              CartStyles.quantityText_1,
                              {color: '#000'},
                            ]}>
                            {cartData[index]?.productToLocalCart?.quantity ?? 0}
                          </Text>

                          {/* Increment Button */}
                          <TouchableOpacity
                            style={CartStyles.increment_decrement_btn}
                            onPress={() => handleIncrement(index)}>
                            <Icon name="plus" size={20} color="#F77C00" />
                          </TouchableOpacity>
                        </View>
                      </View>
                    );
                  })}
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
                {cashPayment >= deliveryChargeThreshold && (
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
                  Cash On Delivery will be applicable for orders greater than
                  ₹1000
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
                      const isLoggedIn = false; // Change based on your auth logic
                      if (isLoggedIn) {
                        navigation.navigate('Coupons');
                      } else {
                        setShowRegisterModal(true); // Open the modal
                      }
                    }}>
                    <Text style={[CartStyles.changes_text]}>View all</Text>
                  </Pressable>
                </View>
                <View style={CartStyles.coupons_con}>
                  <Icons name="tag" size={20} color={'#858585'} />
                  <Text style={CartStyles.coupon_text}>Apply Coupon Code</Text>
                  <View style={{marginLeft: rWidth(60)}}></View>
                  <TouchableOpacity
                    style={[
                      CartStyles.apply_con,
                      {
                        backgroundColor: Object.values(selectedItems).some(
                          status => status,
                        )
                          ? '#F77C00'
                          : 'gray', // disabled background color
                      },
                    ]}
                    onPress={() => {
                      const isLoggedIn = false;
                      if (isLoggedIn) {
                        navigation.navigate('Coupons');
                      } else {
                        setShowRegisterModal(true);
                        setModalMessage('Please login to apply Coupons.');
                      }
                    }}>
                    <Text style={CartStyles.apply_text}>Apply</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View style={[CartStyles.view_con, {alignItems: 'center'}]}>
                <Text
                  style={[
                    CartStyles.address_header,
                    {color: '#F77C00', fontSize: rWidth(14)},
                  ]}>
                  Delivery Charges will be applicable for orders less than ₹
                  {deliveryChargeThreshold}
                </Text>
              </View>
              <View style={CartStyles.view_con}>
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
                    ₹ {Math.round(totalProductPrice)}
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: flexVaraiables.ROW,
                    alignItems: flexVaraiables.CENTER,
                    justiftContent: flexVaraiables.SPACEBETWEEN,
                    marginTop: rHeight(16),
                  }}></View>
                {cartData.length > 0 &&
                  totalProductPrice < deliveryChargeThreshold &&
                  Object.keys(selectedItems).length > 0 && (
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
                        Delivery Charges
                      </Text>
                      <Text
                        numberOfLines={1}
                        style={[CartStyles.lproduct_brand]}>
                        ₹{Math.round(deliveryCharges[0]?.deliverycharges)}
                      </Text>
                    </View>
                  )}
                {/* )} */}

                <View style={[CartStyles.dotted_line]} />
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
                  <Text numberOfLines={1} style={[CartStyles.lproduct_brand]}>
                    ₹ {Math.round(finalTotalPrice)}
                  </Text>
                </View>
                <View style={[CartStyles.dotted_line]} />
              </View>
              <View style={{height: rHeight(165)}} />
            </ScrollView>
          </>
        )}
      </View>
      {/* {cartData.length > 0 && (
        <View style={[CartStyles.bottom_con]}>
          <Text style={[CartStyles.address_header, {marginTop: rHeight(5)}]}>
            ₹ {Math.round(finalTotalPrice)}
          </Text>
          <TouchableOpacity
            onPress={() => {
              setShowRegisterModal(true);
              setModalMessage('Please register to Place Order.');
            }}
            style={[
              CartStyles.apply_con,
              {
                width: rWidth(120),
                alignItems: 'center',
                paddingVertical: 20,
                backgroundColor: colors.ORENGE,
              },
            ]}>
            <Text style={CartStyles.apply_text}>Place Order</Text>
          </TouchableOpacity>
        </View>
      )} */}
      {cartData.length > 0 && (
        <TouchableOpacity
          onPress={() => {
            setShowRegisterModal(true);
            setModalMessage('Please Login to Place Order.');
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

export default LocalCart;
