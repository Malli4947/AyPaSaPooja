import {
  View,
  Text,
  StatusBar,
  Image,
  TouchableOpacity,
  ScrollView,
  FlatList,
  Pressable,
  SafeAreaView,
  BackHandler,
  Modal,
  Button,
  Alert,
  Linking,
  Platform,
} from 'react-native';
import {TouchableWithoutFeedback} from 'react-native';
import React, {useState, useEffect, useRef, useCallback} from 'react';
import Styles from './Styles';
import productstyles from '../Product/productstyles';
import {Badge} from '@rneui/themed';
import constStyles from '../Themes/ConstStyles';
import colors from '../Themes/Colors';
import {rHeight, rWidth} from '../Themes/pixals';
import {flexVaraiables} from '../Themes/FlexVariables';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import fonts from '../Themes/Fonts';
import apiConfig from '../Api/ApiConfig';
import {getRequest, postRequest} from '../Api/ApiCall';
import AsyncStorage from '@react-native-async-storage/async-storage';
import FastImage from 'react-native-fast-image';
import {Avatar} from '@rneui/themed';
import Icon from 'react-native-vector-icons/FontAwesome';
import DeviceInfo from 'react-native-device-info';
import {SearchBar} from '@rneui/themed';
import Snackbar from 'react-native-snackbar';
const HomePage = () => {
  const navigation = useNavigation();
  const [dashboardData, setDashboardData] = useState([]);
  const [notification, setNotification] = useState([]);

  const [searchText, setSearchText] = useState('');
  const [productCategories, setProductCategories] = useState([]);
  const [selectedSizeId, setSelectedSizeId] = useState(null);
  const [selectedSizeName, setSelectedSizeName] = useState(null);

  const [selectedSubCategoryId, setSelectedSubCategoryId] = useState(null);
  const [productByCategory, setProductByCategory] = useState({});
  const [filteredProducts, setFilteredProducts] = useState(productByCategory);
  // console.log('Filtered Products:', filteredProducts);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isModalVisible1, setIsModalVisible1] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState({});
  const [selectedSubCategories, setSelectedSubCategories] = useState([]);
  const [imageError, setImageError] = useState(false);
  const [modalActionType, setModalActionType] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState([]);
  const [modalMessage, setModalMessage] = useState('');
  const [userDetails, setUserDetails] = useState();
  const [banner, setBanner] = useState([]);
  const [cartData, setCartData] = useState([]);
  const [data, setData] = useState([]);
  const [banners, setBanners] = useState([]);
  const [reload, setReload] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [version, setVersion] = useState(null);
  const flatListRef = useRef(null);
  const currentIndex = useRef(0);
  const [isAdVisible, setIsAdVisible] = useState(false);
  const appVersion = DeviceInfo.getVersion();
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const [latestVersion, setLatestVersion] = useState(null);
  useEffect(() => {
    if (isModalVisible && selectedProduct?.productDetails?.length > 0) {
      const defaultSize = selectedProduct.productDetails[0];
      setSelectedSizeId(defaultSize.productDetailsId);
      setSelectedSizeName(`${defaultSize.size} ${defaultSize.uom}`);
    }
  }, [isModalVisible, selectedProduct]);

  useEffect(() => {
    fetchDashBoardData();
    fetchNotifications();
    fetchVersion();
  }, []);
  useFocusEffect(
    useCallback(() => {
      fetchDashBoardData();
      getUserDetails();
      fetchCartData();
      fetchVersion();
      fetchNotifications();
    }, []),
  );

  const fetchCartData = async () => {
    const userLoginData = JSON.parse(await AsyncStorage.getItem('UserLogin'));
    const userId = userLoginData?.userId || 1;
    try {
      const response = await getRequest(
        `${apiConfig.base_Url}Carts/${userId}/flag`,
      );
      setCartData(response);
    } catch (e) {
      console.log('Error fetching cart data:', e);
    }
  };
  const fetchVersion = async () => {
    try {
      const data = await getRequest(`${apiConfig.base_Url}AppUpdates`);
      setVersion(data);
      setLatestVersion(data?.version);
      checkForUpdates(data?.version);
    } catch (e) {
      console.log(e, 'e000000');
    }
  };
  const fetchDashBoardData = async () => {
    const userLoginData = JSON.parse(await AsyncStorage.getItem('UserLogin'));
    const userId = userLoginData?.userId || 1;
    try {
      const productsData = await getRequest(
        `${apiConfig.base_Url}${apiConfig.dash_Board(userId)}`,
      );
      setDashboardData(productsData);
      setProductCategories(productsData.productCategories);
      setProductByCategory(productsData.productsByCategory);
    } catch (e) {
      console.log(e, 'e000000');
    }
  };
  const updateTocart = async product => {
    try {
      if (!product) {
        console.error('Product is undefined in updateTocart');
        return;
      }
      const stockQuantity = product?.stockQuantity
        ? Number(product.stockQuantity)
        : 0;
      const loginUserData = JSON.parse(await AsyncStorage.getItem('UserLogin'));
      const userId = loginUserData?.userId;

      const cartItem = {
        userId: userId || 'Guest',
        productvsproductdetailsvsquantitylist: `${product.productId}-${
          selectedSizeId || '0'
        }-1`,
        countryId: 1,
        createdBy: userId || 'Guest',
        createdDate: new Date(),
      };
      const productToLocalCart = {
        product: product,
        quantity: 1,
        selectedWeight: selectedSizeId || 0,
        selectedWeightName: selectedSizeName,
      };

      const combinedCartData = {
        cartItem,
        productToLocalCart,
      };

      let currentCart =
        JSON.parse(await AsyncStorage.getItem('CartData')) || [];
      const existingProductIndex = currentCart.findIndex(
        item =>
          item.cartItem.productvsproductdetailsvsquantitylist ===
          combinedCartData.cartItem.productvsproductdetailsvsquantitylist,
      );

      const existingCartQuantity =
        existingProductIndex !== -1
          ? currentCart[existingProductIndex].productToLocalCart.quantity
          : 0;

      // Check stock quantity before adding to the cart
      if (stockQuantity <= existingCartQuantity) {
        Alert.alert(
          'Stock Limit Reached',
          'The product is out of stock and cannot be added to the cart',
        );
        return;
      }

      if (existingProductIndex !== -1) {
        currentCart[existingProductIndex].productToLocalCart.quantity += 1;
      } else {
        currentCart.push(combinedCartData);
      }
      await AsyncStorage.setItem('CartData', JSON.stringify(currentCart));

      if (!userId) {
        setIsModalVisible(false);
        Snackbar.show({
          text: 'Item added to cart!',
          duration: Snackbar.LENGTH_SHORT,
          backgroundColor: '#F77C00',
          action: {
            text: 'OK',
            textColor: 'white',
            onPress: () => {
              Snackbar.dismiss();
            },
          },
        });
        setSelectedSizeId(null);
        setSelectedSizeName(null);
      } else {
        const postToCart = await postRequest(
          `${apiConfig.base_Url}Carts`,
          cartItem,
        );
        setIsModalVisible(false);
        Snackbar.show({
          text: 'Item added to cart!',
          duration: Snackbar.LENGTH_SHORT,
          backgroundColor: '#F77C00',
          action: {
            text: 'OK',
            textColor: 'white',
            onPress: () => {
              Snackbar.dismiss();
            },
          },
        });
      }
    } catch (e) {
      console.error('Error in updateTocart:', e);
    }
  };
  const checkForUpdates = latest => {
    if (
      latest &&
      compareVersions(latest, appVersion) > 0 &&
      Platform.OS != 'ios'
    ) {
      setUpdateAvailable(true);
    }
  };

  const compareVersions = (v1, v2) => {
    const v1Parts = v1.split('.').map(Number);
    const v2Parts = v2.split('.').map(Number);

    for (let i = 0; i < Math.max(v1Parts.length, v2Parts.length); i++) {
      const num1 = v1Parts[i] || 0;
      const num2 = v2Parts[i] || 0;
      if (num1 > num2) return 1;
      if (num1 < num2) return -1;
    }
    return 0;
  };

  useEffect(() => {
    getUserDetails();
    getBanner();
  }, []);
  const getUserDetails = async () => {
    const userLoginData = JSON.parse(await AsyncStorage.getItem('UserLogin'));
    const {userId} = userLoginData;
    try {
      const userdata = await getRequest(
        `${apiConfig.base_Url}${apiConfig.postUser_ByID(userId)}`,
      );
      setUserDetails(userdata);
    } catch (err) {
      console.log(err, 'err');
    }
  };
  const getBanner = async () => {
    try {
      const data = await getRequest(
        `${apiConfig.base_Url}ImageUpload/get-all-images`,
      );

      setBanner(data);
    } catch (err) {
      console.log(err, 'err');
    }
  };
  useEffect(() => {
    const backAction = () => {
      BackHandler.exitApp();
      return true;
    };
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );
    return () => backHandler.remove(); 
  }, [navigation]);
  const renderImageItem = ({item}) => (
    <View>
      <FastImage
        source={{
          uri:
            `${apiConfig.base_Url}` +
            `${apiConfig.upload}` +
            encodeURI(item.fileName),
        }}
        style={Styles.vinayak}
        resizeMode="contain"
      />
    </View>
  );
  const handleItemPress = subCategoryId => {
    // Toggle the selection by updating the selectedSubCategoryId state
    setSelectedSubCategoryId(
      subCategoryId === selectedSubCategoryId ? null : subCategoryId,
    );
    setIsModalVisible1(false);
  };
  const handleWhatsApp = () => {
    const phoneNumber = '8926023456';
    const url = `whatsapp://send?phone=+91${phoneNumber}`;

    Linking.openURL(url).catch(err =>
      console.error("Couldn't open WhatsApp", err),
    );
  };
  const handleUpdate = () => {
    const storeUrl =
      'https://play.google.com/store/apps/details?id=com.sriRudra';
    Linking.openURL(storeUrl)
      .then(() => {
        setUpdateAvailable(false);
      })
      .catch(err => {
        console.error('Failed to open the URL:', err);
      });
  };

  useEffect(() => {}, [searchText]);

  useEffect(() => {
    if (searchText.trim() === '') {
      setFilteredProducts(productByCategory);
    } else {
      const filtered = Object.keys(productByCategory).reduce(
        (acc, categoryId) => {
          const products = productByCategory[categoryId]?.filter(product =>
            product?.productName
              ?.toLowerCase()
              ?.includes(searchText.toLowerCase()),
          );

          if (products?.length > 0) {
            acc[categoryId] = products;
          }
          return acc;
        },
        {},
      );

      setFilteredProducts(filtered);
    }
  }, [searchText, productByCategory]);

  const fetchNotifications = async () => {
    try {
      const userLoginData = JSON.parse(await AsyncStorage.getItem('UserLogin'));
      const {userId} = userLoginData;
      const response = await getRequest(
        `${apiConfig.base_Url}Notifications/${userId}/flag`,
      );

      setNotification(response || []);
    } catch (error) {
      console.error('Failed to fetch notifications:', error);
    }
  };
  useEffect(() => {
    fetchBannerData();
  }, []);

  const fetchBannerData = async () => {
    try {
      const response = await getRequest(`${apiConfig.base_Url}advbanners/list`);
      console.log('API Response:', response); // Log response

      if (Array.isArray(response) && response.length > 0) {
        setBanners(response);
        setIsAdVisible(true); // Show banner
        await AsyncStorage.setItem('hasShownBanner', 'true'); // Set flag to avoid showing again
      } else {
        console.log('Response is not a valid array or is empty');
      }
    } catch (error) {
      console.error('Error fetching banners:', error);
    }
  };
  useEffect(() => {
    const checkBannerStatus = async () => {
      const hasShownBanner = await AsyncStorage.getItem('hasShownBanner');

      if (hasShownBanner === 'true') {
        // Don't fetch or show the banner if it has already been shown
        setIsAdVisible(false);
      } else {
        // Fetch banner data if it hasn't been shown yet
        fetchBannerData();
      }
    };

    checkBannerStatus(); // Check banner status when the component mounts
  }, []);

  useEffect(() => {
    if (!Array.isArray(banner) || banner.length === 0) {
      console.error('Banner is not a valid array or is empty');
      return;
    }

    const slideShow = setInterval(() => {
      currentIndex.current = (currentIndex.current + 1) % banner.length;

      // Ensure currentIndex is valid before scrolling
      if (currentIndex.current >= 0 && currentIndex.current < banner.length) {
        flatListRef.current?.scrollToIndex({
          index: currentIndex.current,
          animated: true,
        });
      } else {
        console.error('currentIndex out of range', currentIndex.current);
      }
    }, 7000); // 7 seconds interval

    return () => clearInterval(slideShow);
  }, [banner]);

  useEffect(() => {
    if (banners.length > 0) {
      const imageUrl = `${apiConfig.base_Url}${encodeURI(banners[0].filePath)}`;
    }
  }, [banners]);

  return (
    <SafeAreaView style={constStyles.main_container}>
      <StatusBar
        barStyle="dark-content"
        hidden={false}
        backgroundColor="#F77C00"
        translucent={true}
      />
      <View style={Styles.Header}>
        <View style={Styles.header1}>
          <TouchableOpacity
            onPress={() => {
              if (dashboardData?.userName === 'Guest') {
                navigation.navigate('LocalProfile');
              } else {
                navigation.navigate('Profile');
              }
            }}>
            {dashboardData?.userName === 'Guest' ||
            imageError ||
            !userDetails?.profileImage ? (
              <Avatar
                size={70}
                rounded
                title="SR"
                titleStyle={{
                  color: colors.BUTTON_COLOR,
                  fontSize: rWidth(18),
                  fontFamily: fonts.Font_700,
                }}
                containerStyle={{
                  backgroundColor: '#F0F5FF',
                  borderColor: 'rgba(47, 111, 237, 0.15)',
                  borderWidth: 1,
                }}
              />
            ) : (
              <FastImage
                source={{
                  uri: `${apiConfig.base_Url}${apiConfig.upload}${encodeURI(
                    userDetails.profileImage,
                  )}`,
                }}
                style={[Styles.imag,{width:65,height:65,borderRadius:65/2,borderWidth:1,borderColor: '#D95D39',}]}
                resizeMode="cover"
                onLoad={() => {
                  console.log('Image loaded successfully');
                  setImageError(false); // Ensure state resets if image loads fine
                }}
                onError={() => {
                  console.error('Failed to load profile image');
                  setImageError(true); // Trigger re-render to show Avatar
                }}
              />
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              if (dashboardData?.userName === 'Guest') {
                navigation.navigate('LocalProfile');
              } else {
                navigation.navigate('Profile');
              }
            }}
            style={[Styles.headertext, {marginLeft: rWidth(5)}]}>
            <Text style={Styles.txt}>Welcome</Text>
            <Text style={Styles.txt1}>
              {dashboardData?.userName
                ? dashboardData.userName
                : 'SriRudra User'}
            </Text>
          </TouchableOpacity>
        </View>

        <View
          style={{
            flexDirection: flexVaraiables.ROW,
            alignItems: flexVaraiables.CENTER,
            paddingHorizontal: rWidth(16),
          }}>
      <SearchBar
        placeholder="Search Products"
        platform="dafault"
        onChangeText={text => setSearchText(text)}
        value={searchText}
        containerStyle={{
   backgroundColor: colors.WHITE,
    borderRadius: rWidth(12),
    flexDirection: 'row',
    alignItems: 'center',
    // marginTop: rHeight(30),
    height: rHeight(45),
  }}
  inputContainerStyle={{
    backgroundColor: '#ffffff', 
    
  }}
  inputStyle={{
   fontSize: rWidth(16),
    color: colors.BUTTON_COLOR,
    fontFamily: fonts.Font_400,
  }}
  searchIcon={
    <Image
      source={require('../Assets/search.png')}
      style={{ width: 20, height: 20, tintColor: '#607080' }}
      resizeMode="contain"
    />
  }
  clearIcon={
    searchText && searchText.length > 0 ? (
      <TouchableOpacity onPress={() => setSearchText('')}>
        <Image
          source={require('../Assets/Close.png')}
          style={{ width: 20, height: 20, tintColor: '#607080' }}
          resizeMode="contain"
        />
      </TouchableOpacity>
    ) : (
      <View /> 
    )
  }
      />

          <Pressable
            style={Styles.locationCon1}
            onPress={() => {
              if (dashboardData?.userName === 'Guest') {
                setModalMessage('Please login to show  Notifications');
                setShowRegisterModal(true);
              } else {
                navigation.navigate('Notifications');
              }
            }}>
            <View style={Styles.badge_con}>
              <Badge
                value={
                  Array.isArray(notification)
                    ? notification.filter(item => item.isRead === false).length
                    : 0
                }
                status="error"
                textStyle={{color: 'white'}}
              />
            </View>
            <Image
              source={require('../Assets/notification.png')}
              style={Styles.notification}
            />
          </Pressable>
        </View>
      </View>
      <Modal
        visible={isAdVisible && banners.length > 0}
        transparent
        animationType="fade">
        <View style={Styles.modalContainer}>
          <TouchableOpacity
            style={{
              backgroundColor: '#000',
              padding: 10,
              borderRadius: 20,
              marginBottom: 10,
            }}
            onPress={() => setIsAdVisible(false)}>
            <Image
              source={require('../Assets/Close.png')}
              style={{width: 20, height: 20}}
            />
          </TouchableOpacity>

          <View style={{padding: 10}}>
            {banners.length > 0 && banners[0].fileName ? (
              <FastImage
                source={{
                  uri: `${apiConfig.base_Url}advbanners/${encodeURI(
                    banners[0].fileName,
                  )}`,
                }}
                style={Styles.adImage}
                resizeMode="contain"
                onLoad={() => console.log('Image loaded successfully')}
                onError={e => {
                  console.error('Image Load Error:', e.nativeEvent.error);
                }}
              />
            ) : (
              <Text style={{color: 'white'}}>No Banner Available</Text>
            )}
          </View>
        </View>
      </Modal>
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
                {modalMessage}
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
      <Modal
        transparent={true}
        animationType="slide"
        visible={isModalVisible}
        onRequestClose={() => {
          setIsModalVisible(false);
        }}>
        <View
          style={{
            flex: 1,
            justifyContent: 'flex-end',
            backgroundColor: 'rgba(0,0,0,0.5)',
          }}>
          <TouchableOpacity
            onPress={() => {
              setIsModalVisible(false);
            }}
            style={{
              backgroundColor: '#000',
              padding: 10,
              borderRadius: 20,
              marginBottom: 10,
              alignSelf: 'center',
            }}>
            <Image
              source={require('../Assets/Close.png')}
              style={{
                width: 20,
                height: 20,
                alignItems: 'center',
              }}
            />
          </TouchableOpacity>
          <View
            style={{
              backgroundColor: 'white',
              padding: 20,
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
            }}>
            <Text
              style={{
                fontSize: rWidth(16),
                marginBottom: 10,
                color: '#000',
                fontFamily: fonts.Font_600,
              }}>
              {selectedProduct?.productName}
            </Text>
            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                marginTop: 10,
              }}>
              {selectedProduct?.productDetails?.length > 0 ? (
                selectedProduct.productDetails.map(detail => {
                  const isSelected = selectedSizeId === detail.productDetailsId;
                  return (
                    <TouchableOpacity
                      key={detail.productDetailsId}
                      onPress={() => {
                        setSelectedSizeId(detail.productDetailsId);
                        setSelectedSizeName(`${detail.size} ${detail.uom}`);
                      }}
                      style={{
                        borderWidth: isSelected ? 2 : 1,
                        borderColor: isSelected ? '#F77C00' : '#CCCCCC',
                        margin: 5,
                        padding: 8,
                        borderRadius: 8,
                      }}>
                      <Text
                        style={{
                          fontSize: 16,
                          color: isSelected ? '#F77C00' : '#000',
                        }}>
                        {detail.size} {detail.uom}
                      </Text>
                    </TouchableOpacity>
                  );
                })
              ) : (
                <Text style={{fontSize: 16, marginBottom: 10, color: 'gray'}}>
                  Size and UOM not available
                </Text>
              )}
            </View>
            <TouchableOpacity
              onPress={async () => {
                if (selectedSizeId && selectedSizeName) {
                  await updateTocart(selectedProduct);

                  setIsModalVisible(false);

                  if (modalActionType === 'buy') {
                    setTimeout(() => {
                      navigation.navigate('Cart');
                    }, 200);
                  } else if (modalActionType === 'add') {
                    Snackbar.show({
                      text: 'Item added to cart!',
                      duration: Snackbar.LENGTH_SHORT,
                      backgroundColor: '#F77C00',
                      action: {
                        text: 'OK',
                        textColor: 'white',
                        onPress: () => {
                          Snackbar.dismiss();
                        },
                      },
                    });
                  }

                  // Reset states
                  setSelectedSizeId(null);
                  setSelectedSizeName(null);
                  setModalActionType(null);
                } else {
                  Alert.alert(
                    'Please select a size before adding to the cart.',
                  );
                }
              }}
              style={{
                backgroundColor: '#F77C00',
                padding: 10,
                alignItems: 'center',
                borderRadius: 10,
                marginTop: 20,
              }}>
              <Text
                style={{
                  color: 'white',
                  fontFamily: fonts.Font_600,
                  fontSize: 16,
                }}>
                ADD
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      <Modal
        transparent={true}
        animationType="slide"
        visible={isModalVisible1}
        onRequestClose={() => {
          setIsModalVisible1(false);
        }}>
        <View
          style={{
            flex: 1,
            justifyContent: 'flex-end',
            backgroundColor: 'rgba(0,0,0,0.5)',
          }}>
          <TouchableOpacity
            onPress={() => {
              setIsModalVisible1(false);
            }}
            style={{
              backgroundColor: '#000',
              padding: 10,
              borderRadius: 20,
              marginBottom: 10,
              alignSelf: 'center',
            }}>
            <Image
              source={require('../Assets/Close.png')}
              style={{
                width: 20,
                height: 20,
                alignItems: 'center',
              }}
            />
          </TouchableOpacity>
          <View
            style={{
              height: rHeight(500),
              backgroundColor: 'white',
              padding: 20,
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
            }}>
            <Text
              style={{
                fontSize: rWidth(16),
                marginBottom: 10,
                color: '#000',
                fontFamily: fonts.Font_600,
                textAlign: flexVaraiables.CENTER,
              }}>
              {selectedCategory
                ? `Sub Categories of ${selectedCategory.productCategoryName}`
                : 'Sub Categories'}
            </Text>
            <FlatList
              data={selectedSubCategories}
              keyExtractor={item => item.subCategoryId.toString()}
              renderItem={({item}) => {
                // Determine the border color based on selection
                const isSelected = item.subCategoryId === selectedSubCategoryId;
                const borderColor = isSelected
                  ? '#F77C00'
                  : colors.BORDER_COLOR;

                return (
                  <TouchableOpacity
                    onPress={() => {
                      handleItemPress(item.subCategoryId);
                      navigation.navigate('Categories', {
                        product: selectedCategory,
                        subCategoryId: item.subCategoryId,
                      });
                    }}
                    style={{
                      borderWidth: 1,
                      borderColor: borderColor,
                      width: '100%',
                      padding: 10,
                      borderRadius: 16,
                      marginTop: rHeight(10),
                      flexDirection: flexVaraiables.ROW,
                      alignItems: flexVaraiables.CENTER,
                    }}>
                    <FastImage
                      source={{
                        uri: `${apiConfig.base_Url}${
                          apiConfig.upload
                        }${encodeURI(item.subCategoryImage)}`,
                      }}
                      style={{
                        height: rHeight(50),
                        width: rWidth(50),
                        borderRadius: 16,
                      }}
                      resizeMode="contain"
                    />
                    <Text
                      style={{
                        fontSize: 16,
                        fontFamily: fonts.Font_600,
                        color: '#000',
                        marginLeft: rWidth(10),
                      }}>
                      {item.subCategoryName}
                    </Text>
                  </TouchableOpacity>
                );
              }}
            />
          </View>
        </View>
      </Modal>
      <Modal transparent={true} animationType="slide" visible={updateAvailable}>
        <View
          style={{
            flex: 1,
            justifyContent: 'flex-end',
            backgroundColor: 'rgba(0,0,0,0.5)',
          }}>
          <TouchableOpacity
            onPress={() => {
              setUpdateAvailable(false);
            }}
            style={{
              backgroundColor: '#000',
              padding: 10,
              borderRadius: 20,
              marginBottom: 10,
              alignSelf: 'center',
            }}>
            <Image
              source={require('../Assets/Close.png')}
              style={{
                width: 20,
                height: 20,
                alignItems: 'center',
              }}
            />
          </TouchableOpacity>
          <View
            style={{
              backgroundColor: 'white',
              padding: 20,
              alignItems: 'center',
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
            }}>
            <Text
              style={{
                fontSize: rWidth(16),
                marginBottom: 10,
                color: '#000',
                fontFamily: fonts.Font_600,
              }}>
              Download The Latest Version
            </Text>
            <Image
              source={require('../Assets/SriRudraUpdatelogo.png')}
              style={{height: rHeight(225), width: rWidth(250)}}
            />
            <TouchableOpacity
              style={{
                backgroundColor: '#F77C00',
                padding: 10,
                alignItems: 'center',
                borderRadius: 10,
                marginTop: 20,
                width: '100%',
              }}
              onPress={() => {
                handleUpdate();
              }}>
              <Text
                style={{
                  color: 'white',
                  fontFamily: fonts.Font_600,
                  fontSize: 16,
                }}>
                Update Now
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      <ScrollView>
        {banner.length > 0 ? (
          <FlatList
            data={banner}
            renderItem={renderImageItem}
            keyExtractor={(item, index) => index.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            pagingEnabled
            ref={flatListRef}
          />
        ) : (
          <Text style={{textAlign: 'center'}}>No banners available.</Text>
        )}

        <View style={Styles.categoryContainer}>
          <View style={Styles.flex}>
            <Text style={Styles.categoryText}>Select categories</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Explore')}>
              <Text style={Styles.viewAll}>View All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
            {productCategories.map(item => (
              <TouchableOpacity
                key={item.productCategoryId}
                onPress={() => {
                  const matchedSubCategories =
                    dashboardData.subCategory[item.productCategoryName] || [];

                  if (matchedSubCategories.length > 0) {
                    setSelectedSubCategoryId('');
                    setSelectedSubCategories(matchedSubCategories);
                    setSelectedCategory(item);
                    setIsModalVisible1(true);
                  } else {
                    navigation.navigate('Categories', {product: item});
                  }
                }}>
                <View key={item.productCategoryId} style={Styles.categoryItem}>
                  <FastImage
                    source={{
                      uri:
                        `${apiConfig.base_Url}` +
                        `${apiConfig.upload}` +
                        encodeURI(item.productImage),
                    }}
                    style={Styles.categoryImage}
                    resizeMode="contain"
                  />
                  <Text style={Styles.categoryLabel} numberOfLines={2}>
                    {item.productCategoryName}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
        {Object.keys(filteredProducts).length > 0 ? (
          Object.keys(filteredProducts).map(index => {
            const categoryProducts = filteredProducts[index].slice(0, 2);
            const category = productCategories.find(
              cat => cat.productCategoryId === parseInt(index),
            );
            const categoryName = category
              ? category.productCategoryName
              : 'Unknown Category';

            if (categoryProducts.length > 0) {
              return (
                <View key={index} style={{marginVertical: 10}}>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      marginBottom: 10,
                      width: '95%',
                    }}>
                    <Text style={Styles.collectiontext}>{categoryName}</Text>
                    {category && (
                      <TouchableOpacity
                        onPress={() => {
                          navigation.navigate('HomeCategories', {
                            product: category,
                            productCategory: filteredProducts[index],
                            subcategoryId: category.subcategoryId,
                          });
                        }}
                        style={Styles.viewAllButton}>
                        <Text style={Styles.viewAll}>View All</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                  <View style={Styles.container}>
                    {categoryProducts.map((item, index) => (
                      <TouchableOpacity
                        onPress={() => {
                          navigation.navigate('Product', {
                            productsId: item.productId,
                          });
                        }}
                        key={item.productId}
                        style={Styles.cardContainer}>
                        <FastImage
                          source={{
                            uri: item.productImage
                              ? `${apiConfig.base_Url}${
                                  apiConfig.upload
                                }${encodeURI(item.productImage.split(',')[0])}`
                              : `${apiConfig.base_Url}${
                                  apiConfig.upload
                                }/${encodeURI(item.productImage)}`,
                          }}
                          style={Styles.productImage}
                          resizeMode="contain"
                        />
                        {item.stockQuantity != null && (
                          <View
                            style={{
                              position: 'absolute',
                              top: 10,
                              right: 15,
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
                        {item.size && item.uom && (
                          <Text>
                            Size: {item.size} {item.uom}
                          </Text>
                        )}
                        <Text
                          numberOfLines={2}
                          style={Styles.productDescription}>
                          {item.productDescription.replace(
                            /<\/?[^>]+(>|$)/g,
                            '',
                          )}
                        </Text>
                        {item.productTypeId !== 2 && (
                          <View style={Styles.priceContainer}>
                            <Text style={Styles.currentPrice}>
                              ₹{item.afteroffersellingprice}
                            </Text>
                            {item.productDiscountPercentage &&
                              item.productDiscountPercentage !== '0' && (
                                <>
                                  <Text style={Styles.originalPrice}>
                                    ₹{item.sellingPrice}
                                  </Text>
                                  <Text style={Styles.discountText}>
                                    ({item.productDiscountPercentage}% OFF)
                                  </Text>
                                </>
                              )}
                          </View>
                        )}
                        {item.productTypeId === 2 && (
                          <View style={Styles.priceContainer}>
                            <Text
                              style={[
                                Styles.currentPrice,
                                {fontFamily: fonts.Font_400},
                              ]}>
                              ₹{item.afteroffersellingprice}
                            </Text>
                            {/* <Text style={Styles.currentPrice}> - </Text> */}
                            <Text
                              style={[
                                Styles.originalPrice,
                                {fontFamily: fonts.Font_400},
                              ]}>
                              ₹{item.sellingPrice}
                            </Text>
                            {item.productDiscountPercentage &&
                              item.productDiscountPercentage !== '0' && (
                                <Text style={Styles.discountText}>
                                  ({item.productDiscountPercentage}% OFF)
                                </Text>
                              )}
                          </View>
                        )}
                        <View style={Styles.buttonContainer}>
                          <TouchableOpacity
                            onPress={() => {
                              console.log('Add to cart button clicked:', item);
                              if (item.productTypeId === 2) {
                                setModalActionType('add');
                                setIsModalVisible(true);
                                setSelectedProduct(item);
                                console.log('Showing modal for product:', item);
                              } else {
                                const cartItem = (cartData || []).find(
                                  cart =>
                                    cart.productdetails.productId ===
                                    item.productId,
                                );
                                const cartQuantity = cartItem
                                  ? cartItem.productdetails.quantity
                                  : 0;

                                if (item.stockQuantity <= cartQuantity) {
                                  Alert.alert(
                                    'Stock Limit Reached',
                                    `The product is out of stock and cannot be added to the cart. Available Stock: ${item.stockQuantity}`,
                                  );
                                } else {
                                  updateTocart(item);
                                  console.log('Product added to cart:', item);
                                }
                              }
                            }}
                            style={{
                              backgroundColor: colors.BUTTON_COLOR,
                              borderRadius: 10,
                              width: rWidth(150),
                              alignItems: 'center',
                              borderWidth: 1,
                              borderColor: colors.BUTTON_COLOR,
                            }}>
                            <Text style={Styles.buyNowText}>Add to cart</Text>
                          </TouchableOpacity>
                        </View>
                        <View style={Styles.buyContainer}>
                          <TouchableOpacity
                            onPress={async () => {
                              console.log('Buy now button clicked:', item);
                              if (item.productTypeId === 2) {
                                setModalActionType('buy');
                                setIsModalVisible(true);
                                setSelectedProduct(item);
                                console.log('Showing modal for product:', item);
                              } else {
                                const cartItem = (cartData || []).find(
                                  cart =>
                                    cart.productdetails.productId ===
                                    item.productId,
                                );
                                const cartQuantity = cartItem
                                  ? cartItem.productdetails.quantity
                                  : 0;

                                if (item.stockQuantity <= cartQuantity) {
                                  Alert.alert(
                                    'Stock Limit Reached',
                                    `The product is out of stock and cannot be added to the cart. Available Stock: ${item.stockQuantity}`,
                                  );
                                } else {
                                  await updateTocart(item);
                                  setTimeout(() => {
                                    navigation.navigate('Cart');
                                  }, 200);
                                }
                              }
                            }}
                            style={{
                              backgroundColor: '#FFF',
                              borderColor: colors.BUTTON_COLOR,
                              borderRadius: 10,
                              width: rWidth(150),
                              alignItems: 'center',
                              borderWidth: 1,
                            }}>
                            <Text style={Styles.nowText}>Buy now</Text>
                          </TouchableOpacity>
                        </View>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              );
            }
            return null;
          })
        ) : (
          <View
            style={{
              marginTop: rHeight(90),
              alignItems: 'center',
            }}>
            <Image
              source={require('../Assets/EmptyImage.png')}
              style={{
                height: rHeight(184),
                width: rWidth(294),
              }}
            />
            <Text style={{fontSize: 20, color: colors.Red}}>
              No Products Avaiable
            </Text>
          </View>
        )}
      </ScrollView>
      <TouchableOpacity
        onPress={handleWhatsApp}
        style={{
          position: 'absolute',
          bottom: 80,
          right: 20,
          backgroundColor: '#25D366',
          padding: 15,
          borderRadius: 50,
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1, // Ensure the icon stays on top
        }}>
        <Icon name="whatsapp" size={30} color="#fff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default HomePage;
