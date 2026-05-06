import {
  View,
  Text,
  Image,
  StatusBar,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Pressable,
  FlatList,
  ImageBackground,
  Alert,
  BackHandler,
  Modal,
  TouchableWithoutFeedback,
} from 'react-native';
import React, {useState, useEffect, useRef} from 'react';
import productstyles from './productstyles';
import {rHeight, rWidth} from '../Themes/pixals';
import constStyles from '../Themes/ConstStyles';

import {useNavigation, useFocusEffect} from '@react-navigation/native';
import {useCallback} from 'react';
import {Badge} from '@rneui/themed';
import colors from '../Themes/Colors';
import fonts from '../Themes/Fonts';
import {getRequest, postRequest} from '../Api/ApiCall';
import FastImage from 'react-native-fast-image';
// import Icons from 'react-native-vector-icons/AntDesign';
import Styles from '../Home/Styles';
import {flexVaraiables} from '../Themes/FlexVariables';
import {Heart} from 'iconsax-react-native';
import apiConfig from '../Api/ApiConfig';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Snackbar from 'react-native-snackbar';
import Icon from 'react-native-vector-icons/Ionicons';
const Product = ({route}) => {
  const {productsId} = route?.params;

  const navigation = useNavigation();
  const [selectedProductId, setSelectedProductId] = useState(null);
  const scrollViewRef = useRef(null);
  const [selectedWeightName, setSelectedWeightName] = useState('');

  const [productCat, setProductCat] = useState([]);
  const [cartItemCount, setCartItemCount] = useState(0);

  const [userfavProductIds, setuserfavProductIds] = useState([]);
  const [isFavorite, setIsFavorite] = useState(false);
  const [userFavrouties, setUserFavrouties] = useState([]);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [cartData, setCartData] = useState();
  // console.log('cartDataa', cartData);
  const [selectedImage, setSelectedImage] = useState('');
  const [images, setImages] = useState([]);
  const [userData, setUserData] = useState('');

  useEffect(() => {
    if (productCat.productImage) {
      const imageArray = productCat.productImage.split(',');
      setImages(imageArray);
      if (imageArray.length > 0) {
        setSelectedImage(
          `${apiConfig.base_Url}${apiConfig.upload}${encodeURI(
            imageArray[0].trim(),
          )}`,
        );
      }
    }
  }, [productCat]);
  const scrollToTop = () => {
    scrollViewRef.current.scrollTo({x: 0, y: 0, animated: true});
  };
  useFocusEffect(
    useCallback(() => {
      fetchCartData();
    }, []),
  );
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const productsData = await getRequest(
          `${apiConfig.base_Url}ProductsByCountryId/${productsId}/1`,
        );
        setProductCat(productsData);
      } catch (e) {
        console.error(e);
      }
    };

    fetchProducts();
  }, [productsId]);
  const fetchCartData = async () => {
    const userLoginData = JSON.parse(await AsyncStorage.getItem('UserLogin'));
    const userId = userLoginData?.userId || 1;
    setUserData(userId);
    try {
      const response = await getRequest(
        `${apiConfig.base_Url}Carts/${userId}/flag`,
      );

      setCartData(response || []); // Ensure cartData is always an array
      setCartItemCount(response.length);
    } catch (e) {
      setCartData([]); // Fallback to an empty array in case of an error
    }
  };
  const isProductTypeValid = productCat?.productTypeId === 2;
  const filteredProducts = isProductTypeValid ? productCat?.productdetails : [];
  useEffect(() => {
    fetchFavourites();
  }, []);

  useEffect(() => {
    if (selectedProductId) {
      setProductCat(prev => ({
        ...prev,
        afteroffersellingprice: selectedProductId.afteroffersellingprice,
        stock: selectedProductId.stockQuantity,
        sellingPrice: selectedProductId.sellingPrice,
        productDiscountPercentage: selectedProductId.productDiscountPercentage,
        size: selectedProductId.size,
        uom: selectedProductId.uom,
      }));
    }
  }, [selectedProductId]);

  useEffect(() => {
    if (filteredProducts.length > 0) {
      const firstProduct = filteredProducts[0];
      setSelectedProductId(firstProduct); // Store the full item object
      setSelectedWeightName(
        `${firstProduct.size || ''} ${firstProduct.uom || ''}`,
      );
      setProductCat(prev => ({
        ...prev,
        afteroffersellingprice: firstProduct.sellingPrice,
        productPrice: firstProduct.sellingPrice,
      }));
    }
  }, [filteredProducts]);

  const handleWeightSelection = item => {
    if (!item) {
      console.error('Invalid item passed to handleWeightSelection');
      return;
    }

    setSelectedProductId(item); // Store the full item object
    setSelectedWeightName(`${item.size || ''} ${item.uom || ''}`);
  };

  const updateTocart = async product => {
    try {
      const loginUserData = JSON.parse(await AsyncStorage.getItem('UserLogin'));
      const userId = loginUserData?.userId || 'Guest';

      if (!userId) {
        setShowRegisterModal(true);
        return;
      }
      const productDetailsId =
        selectedProductId?.productDetailsId || product.productDetailsId || 0;
      const stockQuantity = Number(
        product.stockQuantity || selectedProductId?.stockQuantity || 0,
      );
      const currentCart =
        JSON.parse(await AsyncStorage.getItem('CartData')) || [];
      const existingProductIndex = currentCart.findIndex(
        item =>
          item.cartItem.productvsproductdetailsvsquantitylist ===
          `${product.productId}-${productDetailsId}-1`,
      );

      const existingCartQuantity =
        existingProductIndex !== -1
          ? Number(
              currentCart[existingProductIndex].productToLocalCart.quantity,
            )
          : 0;

      console.log('Stock Quantity:', stockQuantity);
      console.log('Existing Cart Quantity:', existingCartQuantity);

      // Prevent adding to cart if stock is less than current quantity
      if (existingCartQuantity >= stockQuantity) {
        Alert.alert(
          'Stock Limit Reached',
          'The product is out of stock and cannot be added to the cart',
        );
        return;
      }

      const cartItem = {
        userId,
        productvsproductdetailsvsquantitylist: `${product.productId}-${productDetailsId}-1`,
        countryId: 1,
        createdBy: userId,
        createdDate: new Date().toISOString(),
      };

      const productToLocalCart = {
        product,
        quantity: 1,
        selectedWeightName: selectedWeightName || 'Default Weight',
      };

      if (existingProductIndex !== -1) {
        currentCart[existingProductIndex].productToLocalCart.quantity += 1;
      } else {
        currentCart.push({cartItem, productToLocalCart});
      }

      // Update AsyncStorage
      await AsyncStorage.setItem('CartData', JSON.stringify(currentCart));

      setCartData(currentCart);

      if (userId === 'Guest') {
        fetchCartData();
        Snackbar.show({
          text: 'Item added to cart!',
          duration: Snackbar.LENGTH_SHORT,
          backgroundColor: '#F77C00',
          action: {
            text: 'OK',
            textColor: 'white',
            onPress: () => Snackbar.dismiss(),
          },
        });
      } else {
        await postRequest(`${apiConfig.base_Url}Carts`, cartItem);
        fetchCartData();
        Snackbar.show({
          text: 'Item added to cart!',
          duration: Snackbar.LENGTH_SHORT,
          backgroundColor: '#F77C00',
          action: {
            text: 'OK',
            textColor: 'white',
            onPress: () => Snackbar.dismiss(),
          },
        });
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  const fetchFavourites = async () => {
    const userLoginData = JSON.parse(await AsyncStorage.getItem('UserLogin'));
    const {userId} = userLoginData;
    try {
      const fav = await getRequest(
        `${apiConfig.base_Url}${apiConfig.getFavourites_ByUserId(userId)}`,
      );
      setUserFavrouties(fav);
      const favProductIds = fav.map(item => {
        return item.productId;
      });
      setuserfavProductIds(favProductIds);
    } catch (error) {
      console.log(error, 'eeeeeeeeeeeeeeeeeeeeee');
    }
  };

  const RemoveFav = async () => {
    try {
      const filteredFavorites = userFavrouties.filter(
        item => item.productId === productsId,
      );
      const remov = await postRequest(
        `${apiConfig.base_Url}${apiConfig.deleteFavourites_ById(
          filteredFavorites[0].favouriteId,
        )}`,
        null,
      );
      fetchFavourites();
    } catch (error) {
      console.log(error, 'error=====');
    }
  };
  const postFav = async productId => {
    const loginUserData = JSON.parse(await AsyncStorage.getItem('UserLogin'));
    const userId = loginUserData.userId;
    try {
      // Create Date objects and convert them to ISO strings immediately
      let obj = {
        favourite: true, // Add this line to include the required "favourite" field
        favouritedBy: userId,
        productId: productId.productId,
        createdBy: userId,
        modifiedBy: userId,
        isDelete: false, // Change this to false unless you want to delete the favourite
      };

      const postfav = await postRequest(`${apiConfig.base_Url}Favourites`, obj);

      setIsFavorite(true);
      fetchFavourites();
    } catch (e) {
      console.error(e, 'Error in updateTocart');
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
  const description = productCat.productDescription || '';
  const plainText = description.replace(/(<([^>]+)>)/gi, '');
  // Determine stock for Simple (productTypeId = 1) OR Variable (productTypeId = 2)
const currentStock =
  productCat?.productTypeId === 2
    ? selectedProductId?.stockQuantity ?? 0
    : productCat?.stockQuantity ?? 0;

    const currentStockStatus =
  productCat?.productTypeId === 2
    ? selectedProductId?.stockStatus ?? "In Stock"
    : productCat?.stockStatus ?? "In Stock";




  return (
    <SafeAreaView style={constStyles.main_container}>
      <StatusBar
        barStyle="dark-content"
        hidden={false}
        backgroundColor="#F77C00"
        translucent={true}
      />
      <View style={productstyles.Header}>
        <TouchableOpacity
          onPress={() => {
            navigation.goBack();
          }}>
          <Image
            source={require('../Assets/leftarrow.png')}
            style={productstyles.arrow}
          />
        </TouchableOpacity>
        <Text
          style={{
            color: colors.WHITE,
            fontSize: rWidth(16),
            fontFamily: fonts.Font_700,
            width: rWidth(270),
            marginTop: rHeight(0),
          }}>
          Product Details
        </Text>
        {userData !== 1 &&
          Array.isArray(cartData) &&
          cartData.filter(
            item => item.productdetails && item.productdetails.productName,
          ).length > 0 && (
            <TouchableOpacity
              onPress={() => {
                navigation.navigate('Cart');
              }}
              style={{
                flexDirection: 'row',
              }}>
              <View
                style={{
                  position: 'absolute',
                  top: -10,
                  right: -10,
                }}>
                <Badge
                  value={
                    cartData.filter(
                      item =>
                        item.productdetails && item.productdetails.productName,
                    ).length
                  }
                  status="error"
                  textStyle={{color: 'white'}}
                />
              </View>
              <Icon name={'cart'} size={25} color={'#fff'} />
            </TouchableOpacity>
          )}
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
                Please login to add this product to your favorites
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
                    fontFamily: fonts.Font_500,
                    fontSize: rWidth(14),
                  }}>
                  Login
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
      <ScrollView ref={scrollViewRef}>
        <ImageBackground
          source={require('../Assets/Background1.png')}
          resizeMethod="scale"
          style={productstyles.back_Ground}>
          {/* Main selected image */}
          <FastImage
            source={{uri: selectedImage}}
            style={productstyles.image}
            resizeMode="contain"
          />

          {/* Image list in FlatList */}
          <FlatList
            data={images}
            keyExtractor={(item, index) => index.toString()}
            horizontal
            renderItem={({item}) => {
              const imageUrl = `${apiConfig.base_Url}${
                apiConfig.upload
              }${encodeURI(item.trim())}`;
              const isSelected = selectedImage === imageUrl;

              return (
                <TouchableOpacity onPress={() => setSelectedImage(imageUrl)}>
                  <View
                    style={[
                      productstyles.imageContainer,
                      isSelected && {
                        borderColor: colors.BUTTON_COLOR,
                        borderWidth: 2,
                      },
                    ]}>
                    <FastImage
                      source={{uri: imageUrl}}
                      style={productstyles.images}
                      resizeMode="contain"
                    />
                  </View>
                </TouchableOpacity>
              );
            }}
          />
        </ImageBackground>
        <View
          style={{marginVertical: rHeight(16), marginHorizontal: rWidth(16)}}>
          <FlatList
            data={filteredProducts}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            keyExtractor={item => item.productDetailsId.toString()}
            renderItem={({item}) => {
              const isSelected =
                item.productDetailsId === selectedProductId?.productDetailsId;

              return (
                <TouchableOpacity
                  key={item.productDetailsId}
                  style={[
                    productstyles.cardContainer1,
                    {
                      borderColor: isSelected
                        ? colors.BUTTON_COLOR
                        : colors.BORDER_COLOR,
                      borderWidth: isSelected ? 2 : 1,
                    },
                  ]}
                  onPress={() => handleWeightSelection(item)} // Update selected product
                >
                  <Text
                    style={[
                      productstyles.text,
                      {
                        marginTop: rHeight(0),
                        color: isSelected ? colors.BUTTON_COLOR : colors.BLACK,
                      },
                    ]}>
                    {item.size} {item.uom}
                  </Text>
                  <Text
                    style={[
                      productstyles.text,
                      {
                        marginTop: rHeight(5),
                        color: isSelected ? colors.BUTTON_COLOR : colors.BLACK,
                      },
                    ]}>
                    ₹{item.afteroffersellingprice}
                  </Text>
                </TouchableOpacity>
              );
            }}
          />
        </View>
        <View style={productstyles.productName_con}>
       
<View
  style={{
    position: 'absolute',
    right: 20,
    padding: 5,
    top: 60,
    borderRadius: 16,
    backgroundColor:
      Number(currentStock) === 0
        ? '#FF0033'
        : Number(currentStock) <= 10
        ? '#FFA500'
        : '#28A745',
    borderWidth: 1,
    borderColor:
      Number(currentStock) === 0
        ? '#FF0033'
        : Number(currentStock) <= 10
        ? '#FFA500'
        : '#28A745',
  }}
>
  <Text numberOfLines={2} style={Styles.stock}>
    {Number(currentStock) === 0
      ? 'Out of Stock'
      : Number(currentStock) <= 10
      ? 'Low Stock'
      : 'In Stock'}
  </Text>
</View>




          <View style={{flexDirection: flexVaraiables.ROW}}>
            <Text numberOfLines={1} style={productstyles.title}>
              {productCat.productName}
            </Text>
            <TouchableOpacity
              style={{
                position: 'absolute',
                // top:20,
                right: 16,
                borderColor: '#E1E6EF',
                borderWidth: 1,
                padding: 5,
                borderRadius: 16,
              }}
              onPress={async () => {
                const loginUserData = JSON.parse(
                  await AsyncStorage.getItem('UserLogin'),
                );
                const userId = loginUserData?.userId;

                if (!userId || userId === 'guest') {
                  setShowRegisterModal(true); // Show modal if user is guest or userId is null
                } else {
                  {
                    userfavProductIds.includes(productCat.productId)
                      ? RemoveFav()
                      : postFav(productCat);
                  }
                }
              }}>
              {userfavProductIds.includes(productCat.productId) ? (
                <Heart size={22} color={colors.BUTTON_COLOR} variant="Bold" />
              ) : (
                <Heart size={22} color={'#E1E6EF'} />
              )}
            </TouchableOpacity>
          </View>
          <Text style={[productstyles.title, {marginTop: rHeight(10)}]}>
            Category:{' '}
            <Text style={productstyles.change}>
              {productCat.productCategoryName}
            </Text>{' '}
          </Text>
          <Text style={[productstyles.title,{marginTop: rHeight(10)}]}>
  Stock Quantity:{" "}
  <Text style={productstyles.change}>
    {currentStock}
  </Text>
</Text>

           {/* <Text style={[productstyles.title, {marginTop: rHeight(10)}]}>
            Stock Status:{' '}
            <Text style={productstyles.change}>
  {currentStockStatus}
</Text>
{' '}
          </Text> */}
          
          
          {productCat.subCategoryName ? (
            <Text style={[productstyles.title, {marginTop: rHeight(10)}]}>
              SubCategory:{' '}
              <Text style={productstyles.change}>
                {productCat.subCategoryName}
              </Text>{' '}
            </Text>
          ) : null}
          <View style={{flexDirection: 'row', paddingTop: rHeight(12)}}>
            <Text style={productstyles.price}>
              ₹{productCat?.afteroffersellingprice}
            </Text>
            {productCat.productDiscountPercentage &&
              productCat.productDiscountPercentage !== '0' && (
                <>
                  <Text style={productstyles.originalprice}>
                    ₹{productCat.sellingPrice}
                  </Text>
                  <Text style={productstyles.discount}>
                    ({productCat.productDiscountPercentage}% OFF)
                  </Text>
                </>
              )}
          </View>
          <Text style={productstyles.text}>{plainText}</Text>
        </View>
        {productCat.relatedProducts &&
          productCat.relatedProducts.length > 0 && (
            <View>
              <>
                <Text
                  style={{
                    fontSize: rWidth(16),
                    fontFamily: fonts.Font_700,
                    color: colors.BUTTON_COLOR,
                    marginLeft: rWidth(16),
                    marginTop: rHeight(16),
                  }}>
                  Related Items
                </Text>
                <FlatList
                  data={productCat.relatedProducts?.slice(0, 4)}
                  numColumns={2}
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={item => item.productId.toString()}
                  renderItem={({item}) => (
                    <TouchableOpacity
                      key={item.productId}
                      style={Styles.cardContainer}
                      onPress={() => {
                        scrollToTop();
                        setTimeout(() => {
                          navigation.navigate('Product', {
                            productsId: item.productId,
                          });
                        }, 300); // Wait for scroll animation to finish
                      }}>
                      <FastImage
                        source={{
                          uri: item.productImage
                            ? `${apiConfig.base_Url}${
                                apiConfig.upload
                              }${encodeURI(item.productImage.split(',')[0])}`
                            : `${apiConfig.base_Url}${
                                apiConfig.upload
                              }/${encodeURI(item.productImage)}`, // Provide a default image
                        }}
                        style={Styles.productImage}
                        resizeMode="contain"
                      />
                      {item.stockQuantity !== null &&
                        item.stockQuantity <= 10 && (
                          <View
                            style={{
                              position: 'absolute',
                              top: 10,
                              right: 20,
                              padding: 5,
                              backgroundColor:
                                Number(item.stockQuantity) === 0
                                  ? '#FF0033' // red
                                  : Number(item.stockQuantity) <= 10
                                  ? '#FFA500' // orange
                                  : '#28A745',
                              borderRadius: 16,
                              borderWidth: 1,
                              // borderColor: '#FF0033',
                              borderColor:
                                Number(item.stockQuantity) === 0
                                  ? '#FF0033' // red
                                  : Number(item.stockQuantity) <= 10
                                  ? '#FFA500' // orange
                                  : '#28A745',
                              borderRadius: 16,
                            }}>
                            <Text numberOfLines={2} style={Styles.stock}>
                              {Number(item.stockQuantity) === 0
                                ? 'Out of Stock'
                                : Number(item.stockQuantity) <= 10
                                ? 'Low Stock'
                                : 'In Stock'}
                            </Text>
                          </View>
                        )}
                      <Text numberOfLines={1} style={Styles.productTitle}>
                        {item.productName}
                      </Text>

                      <Text numberOfLines={2} style={Styles.productDescription}>
                        {item.productDescription.replace(/(<([^>]+)>)/gi, '')}
                      </Text>

                      <View style={Styles.priceContainer}>
                        <Text style={Styles.currentPrice}>
                          ₹{item.afteroffersellingprice}
                        </Text>
                        {item.productDiscountPercentage &&
                          item.productDiscountPercentage !== '0' && (
                            <Text style={Styles.originalPrice}>
                              ₹{item.sellingPrice}
                            </Text>
                          )}
                        {item.productDiscountPercentage &&
                          item.productDiscountPercentage !== '0' && (
                            <Text style={Styles.discountText}>
                              ({item.productDiscountPercentage}% OFF)
                            </Text>
                          )}
                      </View>
                      <View style={Styles.buttonContainer}>
                        <TouchableOpacity
                          onPress={() => {
                            scrollToTop();
                            setTimeout(() => {
                              navigation.navigate('Product', {
                                productsId: item.productId,
                              });
                            }, 300); // Wait for scroll animation to finish
                          }}
                          style={{
                            backgroundColor: colors.BUTTON_COLOR,
                            borderRadius: 10,
                            width: rWidth(150),
                            alignItems: flexVaraiables.CENTER,
                          }}>
                          <Text style={Styles.buyNowText}>View Details</Text>
                        </TouchableOpacity>
                      </View>
                    </TouchableOpacity>
                  )}
                />
              </>
            </View>
          )}
        <View style={{height: rHeight(30)}} />
      </ScrollView>
      <View style={productstyles.buttonContainer}>
        {/* <TouchableOpacity
          style={productstyles.addToCartButton}
        
          onPress={() => {
            const cartItem = cartData.find(
              cart => cart.productdetails.productId === productCat.productId,
            );
            const cartQuantity = cartItem
              ? cartItem.productdetails.quantity
              : 0;
            if (productCat.stockQuantity  <= cartQuantity) {
              Alert.alert(
                'Stock Limit Reached',
                'The product is out of stock and cannot be added to the cart',
              );
            } else {
              updateTocart(productCat); // Update the cart for other product types
            }
          }}>
          <Text style={productstyles.addToCartText}>Add to Cart</Text>
        </TouchableOpacity> */}
        <TouchableOpacity
          style={productstyles.addToCartButton}
          onPress={() => {
            // Convert stock quantity to a number
            const stockQuantityToCheck = productCat.stockQuantity
              ? Number(productCat.stockQuantity)
              : Number(selectedProductId?.stockQuantity) || 0;

            // Find the product in the cart
            const cartItem = cartData.find(
              cart => cart.productdetails.productId === productCat.productId,
            );

            // Get the current quantity in the cart
            const cartQuantity = cartItem
              ? Number(cartItem.productdetails.quantity)
              : 0;

            // ** Debugging logs **
            console.log('Product ID:', productCat.productId);
            console.log('Product Stock Quantity:', productCat.stockQuantity);
            console.log(
              'Selected Product Stock Quantity:',
              selectedProductId?.stockQuantity,
            );
            console.log(
              'Stock Quantity to Check (Converted to Number):',
              stockQuantityToCheck,
            );
            console.log('Cart Quantity:', cartQuantity);

            // ** Fix Condition **
            if (cartQuantity >= stockQuantityToCheck) {
              Alert.alert(
                'Stock Limit Reached',
                'The product is out of stock and cannot be added to the cart',
              );
            } else {
              updateTocart(productCat); // Update the cart for other product types
              console.log('Product added to cart:', productCat);
            }
          }}>
          <Text style={productstyles.addToCartText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Product;
