import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  FlatList,
  Image,
  StatusBar,
  ScrollView,
  BackHandler,
} from 'react-native';
import {SearchBar} from '@rneui/themed';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useState, useEffect} from 'react';
import Styles from '../Home/Styles';
import {rHeight, rWidth} from '../Themes/pixals';
import colors from '../Themes/Colors';
import {useNavigation} from '@react-navigation/native';
import constStyles from '../Themes/ConstStyles';
import apiConfig from '../Api/ApiConfig';
import {getRequest} from '../Api/ApiCall';
import styles from '../Categories/styles';
import FastImage from 'react-native-fast-image';
import {flexVaraiables} from '../Themes/FlexVariables';
import fonts from '../Themes/Fonts';
const HomeCategory = ({route}) => {
    const product = route.params.product;
      console.log('producttttt', product);
      const categoryId = route.params.product.productCategoryId;
      const categoryName = route.params.product.productCategoryName;
      const productCategory = route.params.productCategory;
      console.log('productCategory123', productCategory);
      const subCategory = route.params.subCategoryId || 0;
      console.log('Route Params:', route.params);
      console.log('Category ID:', route.params.product?.productCategoryId);
      console.log('Category Name:', route.params.product?.productCategoryName);
      console.log('SubCategory ID:', route.params.subCategoryId);
      console.log('subCategory', subCategory);
      const navigation = useNavigation();
      const [productCat, setProductCat] = useState([]);
      const [isExpanded, setIsExpanded] = useState(false);
      const [searchText, setSearchText] = useState(''); // Search text state
      const [filteredProducts, setFilteredProducts] = useState([]);
      console.log('filteredProducts', filteredProducts);
      useEffect(() => {
        fetchProducts();
      }, []);

        useEffect(() => {
    if (searchText) {
      const filteredData = productCategory.filter(product =>
        product.productName?.toLowerCase().includes(searchText.toLowerCase()),
      );
      setFilteredProducts(filteredData);
    } else {
      setFilteredProducts(productCategory); // Show all products if searchText is empty
    }
  }, [searchText, productCategory]);
 

  const fetchProducts = async () => {
    try {
      const categoryId = route.params.product.productCategoryId;
      const subCategoryId = route.params.subCategoryId;
      console.log('Product Data:', route.params.product);

      let eanValue = route.params.product.ean || '';
      const sanitizedEAN = eanValue.replace(/\D/g, '');
      console.log('Sanitized EAN:', sanitizedEAN);
      if (!sanitizedEAN) {
        console.log('No valid EAN found. Proceeding without EAN.');
      }

      const url = `${apiConfig.base_Url}${apiConfig.product_bycatId1(
        categoryId,
        subCategoryId,
        sanitizedEAN,
      )}`;

      console.log('Fetching Products...');
      console.log('Constructed API URL:', url);

      const productsData = await getRequest(url);

      console.log('Fetched Products Data:', productsData);

      if (!productsData || productsData.length === 0) {
        console.log('No Products Found for Given Category & Subcategory.');
      }

      setProductCat(productsData);
    } catch (e) {
      console.log('Error Fetching Products:', e.response ? e.response.data : e);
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
    <View style={[styles.categoryContainer]}>
      <StatusBar
        barStyle="dark-content"
        hidden={false}
        backgroundColor="#F77C00"
        translucent={true}
      />
      <View style={[styles.Header]}>
        <TouchableOpacity
          onPress={() => {
            navigation.goBack();
          }}>
          <Image
            source={require('../Assets/leftarrow.png')}
            style={styles.arrow}
          />
        </TouchableOpacity>

        <Text
          style={{
            color: colors.WHITE,
            fontSize: rWidth(16),
            fontFamily: fonts.Font_700,
            marginLeft: rHeight(20),
          }}>
          {categoryName}
        </Text>
      </View>
      <View style={{paddingLeft: rWidth(15)}}>
        <SearchBar
          placeholder="Search Products"
          platform="android"
          onChangeText={text => setSearchText(text)} // Set searchText state
          value={searchText}
          containerStyle={{
            backgroundColor: colors.WHITE,
            borderRadius: rWidth(12),
            flexDirection: 'row',
            alignItems: 'center',
            width: '96%',
            // paddingLeft:rWidth(10),
            marginTop: rHeight(10),
            height: rHeight(50),
            
          }}
          inputStyle={{
            fontSize: rWidth(14),
            // marginTop: rHeight(10),
            color: colors.BUTTON_COLOR,
          }}
          placeholderTextColor="#607080"
          clearIcon={{color: colors.BLACK, size: rWidth(25)}}
          searchIcon={{
            height: rHeight(25),
            width: rWidth(20),
            color: colors.BLACK,
          }}
        />
      </View>
      <View style={Styles.container}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{paddingBottom: rHeight(170)}}>
          {filteredProducts?.length === 0 ? (
            <View
              style={{
                marginTop: rHeight(150),
                alignItems: 'center',
                marginLeft: rWidth(50),
              }}>
              <Image
                source={require('../Assets/EmptyImage.png')}
                style={{
                  height: rHeight(184),
                  width: rWidth(294),
                }}
              />
              <Text style={Styles.noProductsText}>No Products Avaiable</Text>
            </View>
          ) : (
            <FlatList
              data={filteredProducts}
              numColumns={2}
              showsVerticalScrollIndicator={false}
              keyExtractor={item =>
                item?.productId?.toString?.() ?? Math.random().toString()
              }
              renderItem={({item}) => (
                <TouchableOpacity
                  key={item.productId}
                  style={Styles.cardContainer}
                  onPress={() => {
                    navigation.navigate('Product', {
                      productsId: item.productId,
                    });
                  }}>
                  <FastImage
                    source={{
                      uri: item.productImage
                        ? `${apiConfig.base_Url}${apiConfig.upload}${encodeURI(
                            item.productImage.split(',')[0],
                          )}`
                        : `${apiConfig.base_Url}${apiConfig.upload}/${encodeURI(
                            item.productImage,
                          )}`,
                    }}
                    style={Styles.productImage}
                    resizeMode="contain"
                  />
                  {item.stockQuantity !== null && item.stockQuantity <= 10 && (
                    <View
                      style={{
                        position: 'absolute',
                        top: 10,
                        right: 20,
                        padding: 5,
                        backgroundColor: '#fff',
                        borderRadius: 16,
                        borderColor: colors.BORDER_COLOR,
                        borderWidth: 1,
                      }}>
                      <Text numberOfLines={2} style={Styles.stock}>
                        {item.stockStatus}
                      </Text>
                    </View>
                  )}

                  <Text numberOfLines={1} style={Styles.productTitle}>
                    {item.productName}
                  </Text>

                  <Text numberOfLines={2} style={Styles.productDescription}>
                    {item.productDescription?.replace(/<\/?[^>]+(>|$)/g, '')
                      }
                  </Text>

                  {item.productTypeId !== 2 && (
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
                  )}
                  {item.productTypeId === 2 && (
                    <View style={Styles.priceContainer}>
                      <Text
                        style={[
                          Styles.currentPrice,
                          {fontFamily: fonts.Font_400},
                        ]}>
                        ₹{item.min}
                      </Text>
                      <Text style={Styles.currentPrice}> - </Text>
                      <Text
                        style={[
                          Styles.currentPrice,
                          {fontFamily: fonts.Font_400},
                        ]}>
                        ₹{item.max}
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
                        navigation.navigate('Product', {
                          productsId: item.productId,
                        });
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
          )}
        </ScrollView>
      </View>
    </View>
  );
};

export default HomeCategory