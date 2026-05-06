import {
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  ScrollView,
  index,
  Alert,
  BackHandler,
  resolveAssetSource,
} from 'react-native';
import React, {useState, useEffect, useCallback} from 'react';
import GenerateListStyles from './GenerateListStyles';
import PoojaStyles from '../Pooja/PoojaStyles';
import {rHeight, rWidth} from '../Themes/pixals';
import FastImage from 'react-native-fast-image';
import {
  useNavigation,
  useFocusEffect,
  getFocusedRouteNameFromRoute,
} from '@react-navigation/native';
import {getRequest} from '../Api/ApiCall';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiConfig from '../Api/ApiConfig';
import {useRoute} from '@react-navigation/native';
import RNPrint from 'react-native-print';
import RNHTMLtoPDF from 'react-native-html-to-pdf';

const GenerateList = ({route}) => {
  const {selectedItems} = route.params || [];
  console.log(selectedItems, 'selectedItems====');
  const navigation = useNavigation();

  const [ceremonies, setCeremonies] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [poojariDetails, setPoojariDetails] = useState({});
  const [quantities, setQuantities] = useState({});
  const [searchText, setSearchText] = useState('');
  const [poojaItemsName, setPoojaItemsName] = useState('');

  const filteredProducts = ceremonies?.poojaItemsVM?.filter(product =>
    product.poojaItemsName.toLowerCase().includes(searchText.toLowerCase()),
  );

  useEffect(() => {
    getPoojariData();
    fetchCeremonies();
  }, []);
  useFocusEffect(
    useCallback(() => {
      getPoojariData();
      fetchCeremonies();
    }, []),
  );
  const getPoojariData = async () => {
    try {
      const userLoginData = JSON.parse(
        await AsyncStorage.getItem('PoojariLogin'),
      );
      const {poojariId} = userLoginData;
      const poojari = await getRequest(
        `${apiConfig.base_Url}Poojaris/${poojariId}`,
      );
      console.log('Fetched Poojari Data:', poojari);
      setPoojariDetails(poojari);
    } catch (error) {
      console.error('Error fetching poojari data:', error);
    }
  };

  const fetchCeremonies = async () => {
    try {
      const productsData = await getRequest(
        `${apiConfig.base_Url}Ceremonies/1`,
      );
      setCeremonies(productsData);

      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  useEffect(() => {
    const backAction = () => {
      navigation.navigate('PoojaHome');
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, [navigation]);

  const GenerateHtml = () => {
    const imageUri =
      poojariDetails.image && poojariDetails.image.startsWith('Uploads')
        ? `${apiConfig.base_Url}${apiConfig.upload}${encodeURI(
            poojariDetails.image,
          )}`
        : poojariDetails.image;
    const imageHtml = imageUri
      ? `
    <img
      src="${imageUri}"
      alt="Poojari Image"
      width="100"
      height="90"
      style="border-radius: 10px;"
    />
  `
      : '';
    const poojariNameHtml = poojariDetails.poojariName
      ? `<p style="color: maroon;"><b>${poojariDetails.poojariName}</b></p>`
      : '';
    const phoneNumberHtml = poojariDetails.phoneNumber
      ? `<p style="color: maroon;"><b>${poojariDetails.phoneNumber}</b></p>`
      : '';
    const emailHtml = poojariDetails.email
      ? `<p style="color: maroon;"><b>${poojariDetails.email}</b></p>`
      : '';
    const addressHtml = poojariDetails.address
      ? `<p style="color: maroon;"><b>Address: </b><b>${poojariDetails.address}</b></p>`
      : '';
    const descriptionHtml = poojariDetails.poojariDescription
      ? `<p style="color: maroon;"><b>Description:</b> <b>${poojariDetails.poojariDescription}</b></p>`
      : '';
    return `
      <html lang="en">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>GoArena</title>
          <style>
              body {
                  font-family: Helvetica, Arial, sans-serif;
                  font-weight: 100;
                  font-size: 14px;
                  margin: 0;
                  padding: 0;
                  color: #000000;
                  width: 100%; /* Ensure the body takes the full width of the page */
                  height: 100%; /* Ensure the body takes the full height */
                  display: flex;
                  justify-content: flex-start;
                  align-items: flex-start;
                  background-color: #fff;
              }
              .container {
                  position: relative;
                  width: 110%; /* Fill the page width */
                  min-height: 92%; /* Ensure the container fills the entire height */
                  background-image: url('https://srirudraapi-test.codefactstech.com/api/Upload/Uploads%5C%5CImages%5C%5CUploads__Images__e226ccc1-30a5-4c22-960e-82d5d3ff614b.jpg');
                  background-size: contain; /* Adjust the image to contain without cutting */
                  background-repeat: no-repeat;
                   background-size: 790px 1023px; /* Resize to fit within A4 size */
                  background-position: center;
                  overflow: hidden;
                  padding: 10mm; /* Space around content */
              }
              .content {
                  position: relative;
                  color: #000;
                  padding: 0;
              }
              h1 {
                  font-size: 2em;
                  margin-top: 0;
              }
              p {
                  margin: 10px 0;
                  font-size: 14px;
              }
              table {
                  width: 100%;
                  border-collapse: collapse;
                  margin-top: 20px;
              }
              th, td {
                  text-align: left;
                  padding: 8px;
                  border: 1px solid #ddd;
                  color:'#000';
              }
                   .cont {
  display: flex;
  flex-direction: column;
  align-items: center; 
  justify-content: center; 
  marginTop:10px,
  text-align: center; 
}
              th {
                  background-color: #f0f0f0;
              }
              footer {
                  text-align: center;
                  font-size: 12px;
                  color: #666;
                  border-top: 1px solid #ddd;
                  padding-top: 10px;
                  position: absolute;
                  bottom: 10mm; /* Position at the bottom of the container */
                  width: calc(100% - 20mm); /* Adjust width considering the padding */
              }
          </style>
      </head>
      <body>
          <div class="container">
              <div class="content">
                  <div class='cont'>
           <img src="https://srirudraapi-test.codefactstech.com/api/Upload/Uploads%5C%5CImages%5C%5CUploads__Images__Logo.png" width="250" height="100" alt="">
           <p id="note1" style="color: green;">
  <b>Thanks for choosing Srirudra! Here are your order details:</b>
</p>
 </div>
                       <div style="display: flex; flex-direction: row; align-items: center; gap: 10px;">
  ${imageHtml}
  <div>
    ${poojariNameHtml}
                          ${phoneNumberHtml}
                          ${emailHtml}
                          ${addressHtml}
                          ${descriptionHtml}

  </div>
</div>

                  <table>
                      <thead>
                          <tr>
                              <th>Item Name</th>
                              <th>Quantity</th>
                          </tr>
                      </thead>
                      <tbody>
                          ${route?.params?.selectedItems
                            .map(
                              item => `
                          <tr>
                              <td>${item.poojaItemsName} ${
                                item.weight ? `(${item.weight})` : ''
                              }</td>
                              <td>${item.quantity}</td>
                          </tr>`,
                            )
                            .join('')}
                      </tbody>
                  </table>
              </div>
              
          </div>
      </body>
      </html>
    `;
  };

  const printPDF = async () => {
    try {
      const results = await RNHTMLtoPDF.convert({
        html: GenerateHtml(), // Updated HTML generation function
        fileName: 'PoojaItemsList',
        base64: true,
      });

      await RNPrint.print({filePath: results.filePath});
    } catch (error) {
      console.error('Error generating PDF:', error);
    }
  };

  return (
    <View>
      {/* Header */}
      <View style={{height: '100%'}}>
        <View
          style={[
            PoojaStyles.header,
            {marginTop: rHeight(33), paddingLeft: rWidth(30)},
          ]}>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('PoojaHome');
            }}>
            <Image
              source={require('../Assets/leftarrow.png')}
              style={PoojaStyles.img}
            />
          </TouchableOpacity>
          <Text style={PoojaStyles.headerTxt}>Generate List</Text>
        </View>
        {/* Profile */}

        <View style={GenerateListStyles.section}>
          <View style={GenerateListStyles.main}>
            <View style={{width: '30%'}}>
              {poojariDetails.image ? (
                <FastImage
                  source={{
                    uri: poojariDetails.image.startsWith('Uploads') // If it starts with "Uploads", construct the full URL.
                      ? `${apiConfig.base_Url}${apiConfig.upload}${encodeURI(
                          poojariDetails.image,
                        )}`
                      : poojariDetails.image,
                  }}
                  style={GenerateListStyles.img}
                  resizeMode="contain"
                />
              ) : (
                <Image
                  source={require('../Assets/Subramanyam.png')}
                  style={GenerateListStyles.img}
                />
              )}
            </View>
            <View style={{marginLeft: rWidth(16)}}>
              <Text numberOfLines={1} style={[GenerateListStyles.profileName]}>
                {poojariDetails.poojariName} Poojari
              </Text>
              <Text style={GenerateListStyles.txt1}>
                {poojariDetails.phoneNumber}
              </Text>

              <Text style={GenerateListStyles.txt1}>
                {poojariDetails.address}
              </Text>
            </View>
          </View>
        </View>
        <Text style={GenerateListStyles.list}>
          List of Pooja Items ({selectedItems?.length})
        </Text>
        <View style={GenerateListStyles.section1}>
          <FlatList
            data={selectedItems}
            keyExtractor={item => item.id}
            showsVerticalScrollIndicator={false}
            renderItem={({item, index}) => {
              return (
                <View style={[GenerateListStyles.productList]}>
                  <Text style={GenerateListStyles.txt1}>
                    {item.poojaItemsName} {item.weight ? ` ${item.weight}` : ''}
                  </Text>
                  <Text style={GenerateListStyles.txt1}>{item.quantity}</Text>
                </View>
              );
            }}
          />
        </View>

        <TouchableOpacity style={GenerateListStyles.btn} onPress={printPDF}>
          <Image
            source={require('../Assets/download.png')}
            style={GenerateListStyles.downloadImage}
          />
          <Text style={GenerateListStyles.btnTxt}>Download PDF</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default GenerateList;
