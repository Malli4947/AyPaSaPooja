import {
  View,
  Text,
  SafeAreaView,
  StatusBar,
  Image,
  TouchableOpacity,
  StyleSheet,
  Pressable,
  FlatList,
  ScrollView,
  Alert,
} from 'react-native';
import React, {useEffect, useState, useCallback} from 'react';
import constStyles from '../Themes/ConstStyles';
import CartStyles from '../Cart/CartStyles';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Entypo';
import {rWidth, rHeight} from '../Themes/pixals';
import {flexVaraiables} from '../Themes/FlexVariables';
import fonts from '../Themes/Fonts';
import colors from '../Themes/Colors';
import FastImage from 'react-native-fast-image';
import {getRequest} from '../Api/ApiCall';
import apiConfig from '../Api/ApiConfig';
import RNPrint from 'react-native-print';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import CustomInput from '../Components/CustomInput';
import {postRequest} from '../Api/ApiCall';
// import moment from 'moment';
const OrderDetails = ({route}) => {
  const {order} = route.params;
  // console.log('Order Details:', order);
  const navigation = useNavigation();
  const [orderDetails, setOrderDetails] = useState({});
  const [showCancelInput, setShowCancelInput] = useState(false);
  const [cancelReason, setCancelReason] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setOrderDetails(order);
  }, [order]);

  const generateHtml = () => {
    return `
      <html>
        <head>
         <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0 ,maximum-scale=1.0, minimum-scale=1.0, user-scalable=no">
        <title>GoArena</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; }
            .container { max-width: 800px; margin: auto; padding: 20px; border: 1px solid #eee; }
            .header { text-align: center; margin-bottom: 30px; }
            .header h2 { margin: 0; font-size: 24px; }
            .details { margin-bottom: 20px; }
            .cont {
  display: flex;
  flex-direction: column;
  align-items: center; 
  justify-content: center; 
  
  text-align: center; 
}
            img{
  margin-top:10px;
}
  #note1{
  padding-top:10px;
  color:black;
  font-size:20px;
  font-weight:400;
}
            .details table { width: 100%; }
            .details td { padding: 8px 0; }
            .details .label { font-weight: bold; }
            .items { width: 100%; margin-bottom: 20px; }
            .items table { width: 100%; border-collapse: collapse; }
            .items th, .items td { border: 1px solid #eee; padding: 10px; text-align: left; }
            .items th { background-color: #f5f5f5; }
            .footer { border-top: 2px solid #eee; padding-top: 20px; text-align: right; font-weight: bold; display: flex; 
  flex-direction: column; }
          </style>
        </head>
        <body>
          <div class="container">
          <div class='cont'>
           <img src="https://srirudraapi-test.codefactstech.com/api/Upload/Uploads%5C%5CImages%5C%5CUploads__Images__Logo.png" width="250" height="100" alt="">
           <p id="note1">Thanks for choosing Srirudra! Here are your order details:</p>
 </div>
            <div class="header">
            
              <h2>Order Details</h2>
            </div>
            <div class="details">
              <table>
                <tr>
                  <td class="label">Order ID:</td>
                  <td>${order.orderunqNumber}</td>
                </tr>
               
                <tr>
                  <td class="label">Deliver To:</td>
                  <td>${order.billingAddress?.name || 'N/A'}, ${
      order.billingAddress?.addressLine1 || 'N/A'
    }, ${order.billingAddress?.city || 'N/A'}, ${
      order.billingAddress?.state || 'N/A'
    } - ${order.billingAddress?.pincode || 'N/A'}</td>
                </tr>
                
              </table>
            </div>
            <div class="items">
              <table>
                <thead>
                  <tr>
                    <th>Product Name</th>
                    <th>Quantity</th>
                    <th>Price</th>
                   
                  </tr>
                </thead>
                <tbody>
                  ${
                    orderDetails.orderdetaillist &&
                    orderDetails.orderdetaillist.length > 0
                      ? orderDetails.orderdetaillist
                          .map(
                            item => `
                      <tr>
                        <td>${item.productName || 'N/A'}</td>
                        <td>${item.quantity || 0}</td>
                        <td>₹${item.productPrice || 0}</td>
                        
                      </tr>`,
                          )
                          .join('')
                      : '<tr><td colspan="4">No items in this order</td></tr>'
                  }
                </tbody>
              </table>
            </div>
            <div class="footer">
             <div>
    Total Price:   ₹ ${Math.round(order?.totalPrice)}
  </div>
              <div>
    Discount:   ${
      order?.offerPercentage
        ? `${Math.round(order.offerPercentage)}%`
        : order?.offerPercentage
        ? `₹ ${Math.round(order.offerDiscountedPrice)}`
        : 'No Discount'
    }
  </div>
  <div>
    Delivery Charges :   ${
      order?.deliveryCharge ? `₹ ${order.deliveryCharge}` : 'FREE Delivery'
    }
  </div>
 
  <div>
    Grand Total:    ₹${Math.round(calculateGrandTotal(order))}
  </div>
            </div>
           
          </div>
        </body>
      </html>
    `;
  };

  const printPDF = async () => {
    try {
      const results = await RNHTMLtoPDF.convert({
        html: generateHtml(),
        fileName: `Order_${orderDetails.orderId}`,
        base64: true,
      });
      await RNPrint.print({filePath: results.filePath});
    } catch (error) {
      console.error('Error generating or printing PDF:', error);
    }
  };
  const calculateGrandTotal = order => {
    const totalPrice = parseFloat(order?.totalPrice) || 0;
    const discount = order?.offerPercentage
      ? totalPrice * (parseFloat(order.offerPercentage) / 100)
      : 0;
    const shipping = parseFloat(order?.deliveryCharge) || 0;
    const grandTotal = totalPrice - discount + shipping;
    return Math.round(grandTotal);
  };
  const getStatusColor = orderStatusId => {
    switch (orderStatusId) {
      case 1:
        return 'green';
      case 2:
        return 'blue';
      case 3:
        return 'orange';
      case 4:
        return 'red';
      default:
        return '#1D2433'; // Default color
    }
  };

  const handleCancelOrderClick = () => {
    setShowCancelInput(true);
  };

  const handleSubmitCancellation = async () => {
    setIsSubmitting(true);
    try {
      const obj = {
        OrderId: orderDetails.orderId,
        Reason: cancelReason.trim(),
      };
      const resData = await postRequest(
        `${apiConfig.base_Url}CancelOrderApprovals`,
        obj,
      );
      if (resData?.cancelOrderApprovalId) {
        Alert.alert(
          'Success',
          'Order cancellation request submitted successfully',
          [
            {
              text: 'OK',
              onPress: () => {
                console.log(
                  '🧹 Step 6: Resetting UI after successful cancellation.',
                );
                setShowCancelInput(false);
                setCancelReason('');
              },
            },
          ],
        );
      } else {
        Alert.alert('Error', 'Failed to cancel order');
      }
    } catch (error) {
      Alert.alert(
        'Error',
        error?.response?.data?.message || 'Network error. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancelInput = () => {
    setShowCancelInput(false);
    setCancelReason('');
  };

  return (
    <SafeAreaView style={constStyles.main_container}>
      <StatusBar
        barStyle="dark-content"
        hidden={false}
        backgroundColor="#F77C00"
        translucent={true}
      />
      <TouchableOpacity
        onPress={() => {
          navigation.goBack();
        }}
        style={CartStyles.Header}>
        <Image
          source={require('../Assets/leftarrow.png')}
          style={CartStyles.arrow}
        />
        <Text style={CartStyles.Text}>Order Details</Text>
      </TouchableOpacity>
      <ScrollView style={{marginBottom: rHeight(10)}}>
        <View style={[Styles.Order_Id_invoice_row]}>
          <View>
            <View
              style={[
                Styles.orderId_row,
                {
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                },
              ]}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  width: rWidth(250),
                }}>
                <Text style={[Styles.text_1header]}>ORDER ID :</Text>
                <Text style={[Styles.text_2header]} numberOfLines={1}>
                  {order.orderunqNumber}
                </Text>
              </View>

              {!showCancelInput &&
                order.orderstatusName?.trim().replace(/\s+/g, ' ') !==
                  'Order Cancelled' && (
                  <TouchableOpacity onPress={handleCancelOrderClick}>
                    <Text
                      style={{
                        color: '#FF0033',
                        fontFamily: fonts.Font_600,
                        fontSize: rWidth(14),
                        textAlign: 'right',
                      }}>
                      Cancel Order
                    </Text>
                  </TouchableOpacity>
                )}
            </View>

            {showCancelInput && (
              <View
                style={{
                  marginTop: rHeight(8),
                  padding: 16,
                  backgroundColor: '#FFF',
                  borderRadius: 12,
                  borderWidth: 1,
                  borderColor: '#e0e0e0',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <Text
                  style={{
                    fontSize: rWidth(16),
                    fontFamily: fonts.Font_600,
                    color: '#070707',
                  }}>
                  Reason for Cancellation:
                </Text>

                <CustomInput
                  placeholder={'Enter Reason for Cancellation'}
                  value={cancelReason}
                  onChangeText={setCancelReason}
                  multiline={true}
                  style={{
                    marginBottom: rHeight(8),
                    minHeight: rHeight(60),
                    textAlignVertical: 'top',
                    padding: 10,
                  }}
                />

                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}>
                  <TouchableOpacity
                    onPress={handleCancelInput}
                    style={{
                      flex: 1,
                      paddingVertical: rHeight(12),
                      paddingHorizontal: rWidth(20),
                      borderRadius: 6,
                      borderWidth: 1,
                      borderColor: '#ddd',
                      backgroundColor: '#fff',
                      alignItems: 'center',
                      marginTop: rHeight(8),
                    }}>
                    <Text
                      style={{
                        color: '#666',
                        fontFamily: fonts.Font_500,
                        fontSize: rWidth(14),
                      }}>
                      Cancel
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={handleSubmitCancellation}
                    disabled={isSubmitting}
                    style={{
                      flex: 1,
                      paddingVertical: rHeight(12),
                      paddingHorizontal: rWidth(20),
                      borderRadius: 6,
                      backgroundColor: isSubmitting ? '#ccc' : '#F77C00',
                      alignItems: 'center',
                      marginTop: rHeight(8),
                    }}>
                    <Text
                      style={{
                        color: '#fff',
                        fontFamily: fonts.Font_600,
                        fontSize: rWidth(14),
                      }}>
                      {isSubmitting ? 'Submitting...' : 'Submit'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>

          {order?.orderStatusId === 3 && ( // Use === for strict comparison
            <TouchableOpacity style={[Styles.invoice_btn]} onPress={printPDF}>
              <Icon name="download" size={20} color={'#E02D3C'} />
              <Text
                style={[
                  Styles.text_1header,
                  {color: '#000', marginLeft: rHeight(5)},
                ]}>
                Download Invoice
              </Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={CartStyles.view_con}>
          <Text
            style={{
              color: colors.BUTTON_COLOR,
              fontSize: rWidth(16),
              fontFamily: fonts.Font_600,
            }}>
            ORDERED ITEMS({order.orderdetaillist.length})
          </Text>

          <FlatList
            data={order.orderdetaillist}
            showsVerticalScrollIndicator={false}
            // contentContainerStyle={{ paddingBottom: 200 }}
            renderItem={({item}) => {
              return (
                <View>
                  <Text
                    style={{
                      fontFamily: fonts.Font_700,
                      fontSize: rWidth(12),
                      color: getStatusColor(order.orderStatusId),
                      position: 'absolute',
                      right: 10,
                    }}>
                    {order.orderstatusName}
                  </Text>
                  <View
                    style={{
                      padding: 16,
                      flexDirection: flexVaraiables.ROW,
                      alignItems: flexVaraiables.CENTER,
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
                      style={[CartStyles.product_listImage]}
                      resizeMode="contain"
                    />

                    <View style={{marginLeft: rWidth(20), width: rWidth(180)}}>
                      <Text
                        numberOfLines={1}
                        style={[CartStyles.lproduct_name]}>
                        {item.productName}
                      </Text>
                      <Text style={Styles.quantity_text}>
                        Quantity: {item.quantity} Price: {item.productPrice}{' '}
                        {'  '}
                      </Text>
                    </View>
                  </View>
                </View>
              );
            }}
          />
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
              Price({order?.orderdetaillist.length} Item)
            </Text>
            <Text numberOfLines={1} style={[CartStyles.lproduct_brand]}>
              ₹ {Math.round(order?.totalPrice)}
            </Text>
          </View>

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
              Shipping and handling:
            </Text>
            <Text
              numberOfLines={1}
              style={[CartStyles.lproduct_brand, {color: '#08875D'}]}>
              {order?.deliveryCharge
                ? `₹ ${order.deliveryCharge}`
                : 'FREE Delivery'}
            </Text>
          </View>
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
              Discount:
            </Text>
            {/* <Text
              numberOfLines={1}
              style={[CartStyles.lproduct_brand, {color: '#08875D'}]}>
              {order?.offerPercentage
                ? `${Math.round(order.offerPercentage)}%`
                : order?.offerPercentage
                ? `-₹ ${Math.round(order.offerDiscountedPrice)}`
                : 'No Discount'}
            </Text> */}
            <Text
              numberOfLines={1}
              style={[CartStyles.lproduct_brand, {color: '#08875D'}]}>
              {order?.offerPercentage}%
            </Text>
          </View>
          <View style={[CartStyles.dotted_line]} />
          <View
            style={{
              flexDirection: flexVaraiables.ROW,
              alignItems: flexVaraiables.CENTER,
              justiftContent: flexVaraiables.SPACEBETWEEN,
              marginTop: rHeight(16),
            }}>
            <Text style={[CartStyles.address_header1, {width: rWidth(260)}]}>
              Grand Total
            </Text>
            <Text
              numberOfLines={1}
              style={[CartStyles.address_header1, {marginLeft: rWidth(0)}]}>
              {/* ₹ {order.totalPriceAfterDiscount} */}₹{' '}
              {Math.round(calculateGrandTotal(order))}
            </Text>
          </View>
          <View style={[CartStyles.dotted_line]} />
          <Text
            style={[
              CartStyles.address_header,
              {
                color: '#08875D',
                marginTop: rHeight(10),
                textAlign: flexVaraiables.CENTER,
              },
            ]}>
            You will save{' '}
            {order?.offerPercentage
              ? ` ${Math.round(order.offerPercentage)}%`
              : order?.offerPercentage
              ? `-₹ ${Math.round(order.offerDiscountedPrice)}`
              : 'No Discount'}{' '}
            on this order
          </Text>
          <Text
            style={{
              color: colors.BUTTON_COLOR,
              fontSize: rWidth(16),
              fontFamily: fonts.Font_600,
              marginTop: rHeight(10),
            }}>
            Order Details
          </Text>
          <View
            style={{
              flexDirection: flexVaraiables.ROW,
              alignItems: flexVaraiables.CENTER,
              // justiftContent: flexVaraiables.SPACEBETWEEN,
              marginTop: rHeight(16),
            }}>
            <Text
              numberOfLines={1}
              style={[
                CartStyles.lproduct_brand,
                {width: rWidth(180), fontFamily: fonts.Font_700},
              ]}>
              Order Number
            </Text>
            <Text numberOfLines={1} style={[CartStyles.lproduct_brand]}>
              {order?.orderunqNumber}
            </Text>
          </View>
          <View
            style={{
              flexDirection: flexVaraiables.ROW,
              alignItems: flexVaraiables.CENTER,
              // justiftContent: flexVaraiables.SPACEBETWEEN,
              marginTop: rHeight(16),
            }}>
            <Text
              numberOfLines={1}
              style={[
                CartStyles.lproduct_brand,
                {width: rWidth(180), fontFamily: fonts.Font_700},
              ]}>
              Date
            </Text>
            <Text numberOfLines={1} style={[CartStyles.lproduct_brand]}>
              {new Date(order?.createdDate).toLocaleDateString()}
            </Text>
          </View>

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
                {width: rWidth(180), fontFamily: fonts.Font_700},
              ]}>
              Deliver To
            </Text>
            <Text
              numberOfLines={4}
              style={[CartStyles.lproduct_brand, {width: rWidth(190)}]}>
              {`${order?.billingAddress?.addressLine1}, ${order?.billingAddress?.city}, ${order?.billingAddress?.state} - ${order?.billingAddress?.pincode}`}
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
export default OrderDetails;
const Styles = StyleSheet.create({
  view_con: {
    marginTop: rHeight(10),
    backgroundColor: '#fff',
    padding: 16,
    width: '100%',
  },
  orderId_row: {
    flexDirection: flexVaraiables.ROW,
    alignItems: flexVaraiables.CENTER,
  },
  invoice_btn: {
    flexDirection: flexVaraiables.ROW,
    justifyContent: flexVaraiables.SPACEBETWEEN,
    borderWidth: 1,
    borderColor: 'rgba(228, 228, 228, 0.60)',
    paddingVertical: rHeight(8),
    paddingHorizontal: rWidth(12),
    borderRadius: 99,
  },
  Order_Id_invoice_row: {
    flexDirection: flexVaraiables.ROW,
    justifyContent: flexVaraiables.SPACEBETWEEN,
    alignItems: flexVaraiables.CENTER,
    padding: 16,
    width: `100%`,
    backgroundColor: '#fff',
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
    marginLeft: rWidth(5),
    fontFamily: fonts.Font_600,
    fontSize: rWidth(14),
  },
  quantity_text: {
    color: '#000',
    fontFamily: fonts.Font_400,
    fontSize: rWidth(14),
  },
});
