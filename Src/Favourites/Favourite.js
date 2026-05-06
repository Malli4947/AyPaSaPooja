import React, {useState, useCallback} from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Button,
  TextInput,
  StatusBar,
  Pressable,
  Alert,
  ScrollView,
} from 'react-native';
import fonts from '../Themes/Fonts';
import {rWidth, rHeight} from '../Themes/pixals';
import Favoritestyles from './Favoritestyles';
import {flexVaraiables} from '../Themes/FlexVariables';
import colors from '../Themes/Colors';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import Icons from 'react-native-vector-icons/AntDesign';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiConfig from '../Api/ApiConfig';
import {getRequest, postRequest} from '../Api/ApiCall';
import FastImage from 'react-native-fast-image';
import Styles from '../Home/Styles';
const Favourite = () => {
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [favData, setFavData] = useState([]);
  console.log('favDataaa', favData);
  useFocusEffect(
    useCallback(() => {
      fecthfavProducts();
    }, []),
  );
  // const handleProductPress = product => {
  //   setSelectedProduct(product);
  //   setModalVisible(true);
  // };
  const fecthfavProducts = async () => {
    const userLoginData = JSON.parse(await AsyncStorage.getItem('UserLogin'));

    const {userId} = userLoginData;
    try {
      const favData = await getRequest(
        `${apiConfig.base_Url}Favourites/${userId}/flag`,
      );
      console.log(favData, ' favData');
      setFavData(favData);
    } catch (e) {
      console.log(e, 'error');
    }
  };
  const showFavProductDelete = id => {
    Alert.alert('!Alert', 'Do u want to remove the product from Favourites.', [
      {
        text: 'Cancel',
        style: 'cancel',
        onPress: () => {
          {
          }
        },
      },
      {
        text: 'OK',
        onPress: () => removeFavProduct(id),
      },
    ]);
  };
  const removeFavProduct = async id => {
    try {
      const deleteCart = await postRequest(
        `${apiConfig.base_Url}${apiConfig.deleteFavourites_ById(id)}`,
        null,
      );
      fecthfavProducts();
    } catch (err) {}
  };
  return (
    <View style={[Favoritestyles.container]}>
      <StatusBar
        barStyle="dark-content"
        hidden={false}
        backgroundColor="#F77C00"
        translucent={true}
      />
      <View style={[Favoritestyles.Header]}>
        <View style={{flexDirection: 'row', paddingVertical: rHeight(16)}}>
          <View
            style={[
              Favoritestyles.headertext,
              {flexDirection: 'row', alignItems: 'center'},
            ]}>
            <TouchableOpacity
              onPress={() => {
                navigation.goBack();
              }}>
              <Image
                source={require('../Assets/leftarrow.png')}
                style={{width: rWidth(20), height: rHeight(20)}}
              />
            </TouchableOpacity>
            <Text
              style={{
                fontFamily: fonts.Font_600,
                fontSize: rWidth(16),
                color: '#fff',
                paddingLeft: rWidth(10),
              }}>
              Favorite Products
            </Text>
          </View>
        </View>
      </View>
      {favData.length === 0 ? (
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

          <Text
            style={{
              fontFamily: fonts.Font_600,
              color: '#3E3734',
              paddingTop: rHeight(24),
              textAlign: 'center',
            }}>
            Empty Favorite!
          </Text>
          <Text
            style={{
              fontFamily: fonts.Font_400,
              color: '#858585',
              textAlign: 'center',
              marginTop: rHeight(8),
            }}>
            It looks like your favorites are empty. Let’s find some products
            you’ll love! 😋
          </Text>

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
        <ScrollView
          showsVerticalScrollIndicator={false}
          snapToInterval={10}
          contentContainerStyle={{
            marginTop: rHeight(3),
            paddingBottom: rHeight(10),
          }}>
          <View style={Styles.container}>
            <>
              <FlatList
                data={favData}
                numColumns={2}
                showsHorizontalScrollIndicator={false}
                keyExtractor={item => item.favouriteId.toString()}
                renderItem={({item}) => (
                  <Pressable
                    key={item.favouriteId}
                    style={Styles.cardContainer}
                    onPress={() => {
                      // navigation.navigate('Product', {
                      //   productsId: item.productId,
                      // });
                    }}>
                    <Pressable
                      style={{
                        position: flexVaraiables.ABSOLUTE,
                        right: 10,
                        top: 15,
                      }}
                      onPress={() => showFavProductDelete(item.favouriteId)}>
                      <Icons name="heart" size={18} color={'#F77C00'} />
                    </Pressable>

                    <FastImage
                      source={{
                        uri:
                          `${apiConfig.base_Url}` +
                          `${apiConfig.upload}` +
                          encodeURI(item.productImage.split(',')[0].trim()),
                      }}
                      style={Styles.productImage}
                      resizeMode="contain"
                    />

                    <Text numberOfLines={1} style={Styles.productTitle}>
                      {item.productName}
                    </Text>

                    <Text numberOfLines={2} style={Styles.productDescription}>
                      {item.productDescription.replace(/<\/?[^>]+(>|$)/g, '')}
                    </Text>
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
                  </Pressable>
                )}
              />
            </>
          </View>
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: rWidth(22),
    fontFamily: fonts.Font_600,
    marginVertical: rHeight(10),
  },
  // listContent: {
  //   justifyContent: 'space-between',
  // },
  card: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 10,
    // width: 165,
    // height: 350,

    backgroundColor: colors.WHITE,
    borderColor: colors.BORDER_COLOR,
    marginLeft: rHeight(10),
    marginTop: rHeight(10),
  },
  container: {
    flexDirection: flexVaraiables.ROW,
    flexWrap: flexVaraiables.WRAP,
  },
  // card: {
  //   backgroundColor: '#fff',
  //   // margin: rHeight(10),
  //   borderRadius: 10,
  //   padding: 16,
  //   shadowColor: '#000',
  //   shadowOffset: {width: 0, height: 2},
  //   shadowOpacity: 0.2,
  //   shadowRadius: 4,
  //   elevation: 5,

  // },
  productImage: {
    width: '100%',
    height: rHeight(150),
    resizeMode: 'contain',
  },
  productTitle: {
    fontSize: rWidth(14),
    fontFamily: fonts.Font_600,
    marginVertical: rHeight(5),
    color: '#1D2028',
  },
  productDetails: {
    fontSize: rWidth(12),
    color: '#666',
    marginBottom: rHeight(5),
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: rHeight(5),
  },
  currentPrice: {
    fontSize: rWidth(12),
    fontFamily: fonts.Font_600,
    color: '#000',
  },
  originalPrice: {
    fontSize: rWidth(12),
    textDecorationLine: 'line-through',
    marginLeft: rWidth(5),
    color: '#888',
  },
  discount: {
    fontSize: rWidth(12),
    color: 'green',
    marginLeft: rWidth(5),
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: rHeight(10),
    justifyContent: 'space-between',
  },
  removeButton: {
    borderRadius: 5,
    borderColor: '#F77C00',
    borderWidth: 1,
    paddingVertical: rHeight(6),
    paddingHorizontal: rWidth(10),
  },
  cartButton: {
    backgroundColor: '#ff9900',
    paddingVertical: rHeight(6),
    paddingHorizontal: rWidth(10),
    borderRadius: 5,
    alignItems: flexVaraiables.CENTER,
  },
  buttonText: {
    color: '#F77C00',
    fontFamily: fonts.Font_700,
    fontSize: rWidth(12),
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    alignItems: 'center',
    paddingBottom: 40,
  },
  modalImage: {
    width: rWidth(200),
    height: rHeight(200),
    resizeMode: 'contain',
  },
  modalTitle: {
    fontSize: rWidth(20),
    fontFamily: fonts.Font_600,
    marginVertical: rHeight(10),
  },
  modalPrice: {
    fontSize: rWidth(18),
    fontFamily: fonts.Font_600,
    color: '#000',
  },
  modalDetails: {
    fontSize: rWidth(14),
    color: '#666',
    marginVertical: rWidth(5),
  },
});

export default Favourite;
