import {
  View,
  Text,
  SafeAreaView,
  StatusBar,
  Image,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  BackHandler,
} from 'react-native';
import React, {useState, useCallback, useEffect} from 'react';
import constStyles from '../Themes/ConstStyles';
import CartStyles from '../Cart/CartStyles';
import {rWidth, rHeight} from '../Themes/pixals';
import {flexVaraiables} from '../Themes/FlexVariables';
import fonts from '../Themes/Fonts';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import FastImage from 'react-native-fast-image';
import colors from '../Themes/Colors';
import apiConfig from '../Api/ApiConfig';
import {getRequest} from '../Api/ApiCall';
import AsyncStorage from '@react-native-async-storage/async-storage';
const Orders = () => {
  const navigation = useNavigation();
  const [orders, setOrders] = useState([]);
  console.log(orders, 'ordersdata');

  useFocusEffect(
    useCallback(() => {
      fecthData();
    }, []),
  );
  const fecthData = async () => {
    const userLoginData = JSON.parse(await AsyncStorage.getItem('UserLogin'));

    const {userId} = userLoginData;
    try {
      const Data = await getRequest(
        `${apiConfig.base_Url}Orders/${userId}/flag`,
      );
      setOrders(Data);
    } catch (e) {
      console.log(e, 'error');
    }
  };
  const getStatusColor = status => {
    switch (status) {
      case 'Delivery':
        return '#0000FF'; // Blue color
      case 'Cancelled Order':
        return '#FF0000'; // Red color
      case 'Arriving Today':
        return '#008000'; // Green color
      default:
        return '#000';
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
  const formatDate = dateString => {
    const options = {day: '2-digit', month: 'long', year: 'numeric'};
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', options);
  };
  return (
    <SafeAreaView style={[constStyles.main_container]}>
      <StatusBar
        barStyle="dark-content"
        hidden={false}
        backgroundColor="#F77C00"
        translucent={true}
      />
      <View style={CartStyles.Header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image
            source={require('../Assets/leftarrow.png')}
            style={CartStyles.arrow}
          />
        </TouchableOpacity>
        <Text style={CartStyles.Text}>My Orders</Text>
      </View>
      <View style={[Styles.view_con, {height: '100%'}]}>
        {orders.length === 0 ? (
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: rHeight(100),
            }}>
            <Image
              style={{width: rWidth(220), height: rHeight(180)}}
              source={require('../Assets/cart.png')}
            />
            <View
              style={{
                paddingLeft: rWidth(25),
                paddingRight: rWidth(25),
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Text
                style={{
                  fontFamily: fonts.Font_600,
                  color: '#3E3734',
                  paddingTop: rHeight(24),
                  textAlign: 'center',
                }}>
                No Orders!
              </Text>
              <Text
                style={{
                  fontFamily: fonts.Font_400,
                  color: '#858585',
                  textAlign: 'center',
                  marginTop: rHeight(8),
                }}>
                It looks like you haven’t placed any orders yet. Let’s find some
                products you’ll love!” 😋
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
            <Text
              style={{
                color: colors.BUTTON_COLOR,
                fontSize: rWidth(16),
                fontFamily: fonts.Font_600,
              }}>
              ORDERED ITEMS({orders.length})
            </Text>
            <FlatList
              data={orders}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{paddingBottom: 200}}
              // keyExtractor={(item, index) => index.toString()}
              renderItem={({item}) => {
                return (
                  <TouchableOpacity
                    onPress={() => {
                      navigation.navigate('OrderDetails', {
                        order: item,
                      });
                    }}
                    style={Styles.order_con}>
                    <View style={Styles.orderNumber_con}>
                      <View>
                        <Text style={[Styles.text_1header]}>ORDER PLACED</Text>
                        <Text style={[Styles.text_2header]}>
                          {formatDate(item.createdDate)}
                        </Text>
                      </View>
                      <View style={{marginLeft: rWidth(32)}}>
                        <Text style={[Styles.text_1header]}>Order ID</Text>
                        <Text style={[Styles.text_2header]}>
                          {item.orderunqNumber}
                        </Text>
                      </View>
                    </View>

                    <Text
                      style={{
                        color: getStatusColor(item.orderStauts), // Apply dynamic color based on status
                        marginTop: rHeight(10),
                        fontFamily: fonts.Font_700,
                        fontSize: rWidth(14),
                        marginLeft: rWidth(16),
                      }}>
                      {item.orderstatusName}
                    </Text>

                    {item.orderdetaillist?.map(detailItem => (
                      <View
                        style={{
                          padding: 16,
                          flexDirection: flexVaraiables.ROW,
                          alignItems: flexVaraiables.CENTER,
                        }}>
                        <Text style={Styles.quantity_text}>
                          {' '}
                          {detailItem.quantity}x
                        </Text>
                        <FastImage
                          source={{
                            uri: detailItem.productImage
                              ? `${apiConfig.base_Url}${
                                  apiConfig.upload
                                }${encodeURI(
                                  detailItem.productImage.split(',')[0],
                                )}`
                              : `${apiConfig.base_Url}${
                                  apiConfig.upload
                                }/${encodeURI(detailItem.productImage)}`, // Provide a default image
                          }}
                          style={[
                            CartStyles.product_listImage,
                            {marginLeft: rWidth(15)},
                          ]}
                          resizeMode="contain"
                        />
                        {/* <FastImage
                          source={{
                            uri: `${apiConfig.base_Url}${
                              apiConfig.upload
                            }${encodeURI(detailItem.productImage)}`,
                          }}
                          style={[
                            CartStyles.product_listImage,
                            {marginLeft: rWidth(15)},
                          ]}
                          resizeMode="contain"
                        /> */}

                        <View
                          style={{marginLeft: rWidth(20), width: rWidth(180)}}>
                          <Text
                            numberOfLines={1}
                            style={{
                              color: 'rgba(29, 36, 51, 0.80)',
                              fontFamily: fonts.Font_400,
                              fontSize: rWidth(12),
                            }}>
                            {detailItem.productName}
                          </Text>
                          <Text
                            numberOfLines={2}
                            style={[CartStyles.lproduct_name]}>
                           {(detailItem.productDescription ?? "")
  .replace(/<\/?[^>]+(>|$)/g, '')}

                          </Text>

                          {/* <Text
                              numberOfLines={1}
                              style={[
                                CartStyles.lproduct_name,
                               
                               
                              ]}>
                            {detailItem.productName1}
                            </Text> */}
                        </View>
                      </View>
                    ))}
                  </TouchableOpacity>
                );
              }}
            />
          </>
        )}
      </View>
    </SafeAreaView>
  );
};

export default Orders;
const Styles = StyleSheet.create({
  view_con: {
    marginTop: rHeight(10),
    backgroundColor: '#fff',
    padding: 16,
    width: '100%',
  },
  order_con: {
    borderRadius: 16,
    backgroundColor: '#fff',
    width: '100%',
    borderWidth: 1,
    borderColor: 'rgba(228, 228, 228, 0.60)',
    marginTop: rHeight(10),
  },
  orderNumber_con: {
    backgroundColor: 'rgba(247, 124, 0, 0.07)',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 16,
    flexDirection: flexVaraiables.ROW,
    alignItems: flexVaraiables.CENTER,
  },
  text_1header: {
    color: '#858585',

    fontFamily: fonts.Font_400,
    fontSize: rWidth(12),
  },

  text_2header: {
    color: '#000',

    fontFamily: fonts.Font_600,
    fontSize: rWidth(14),
    marginTop: rHeight(5),
  },
  quantity_text: {
    color: '#000',

    fontFamily: fonts.Font_400,
    fontSize: rWidth(14),
  },
});
