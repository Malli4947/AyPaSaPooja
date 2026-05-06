import {
  View,
  Text,
  StatusBar,
  TouchableOpacity,
  Image,
  TextInput,
  FlatList,
  ScrollView,
  SafeAreaView,
  BackHandler,
} from 'react-native';
import styles from '../Home/Styles';
import {rHeight, rWidth} from '../Themes/pixals';
import React, {useState, useEffect, useCallback} from 'react';
import FastImage from 'react-native-fast-image';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getRequest} from '../Api/ApiCall';
import apiConfig from '../Api/ApiConfig';
import PoojaHomeStyles from './PoojaHomeStyles';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import {SearchBar} from '@rneui/themed';
import {Avatar} from '@rneui/themed';

const PoojaHome = () => {
  const navigation = useNavigation();
  const [isSearchActive, setIsSearchActive] = useState('');
  const [ceremonies, setCeremonies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchText, setSearchText] = useState(''); // Search text state
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [poojariDetails, setPoojariDetails] = useState({});

  useEffect(() => {
    getPoojariData();
    fetchCeremonies();
  }, []);
  useFocusEffect(
    useCallback(() => {
      getPoojariData();
    }, []),
  );
  useEffect(() => {
    if (searchText) {
      const filteredData = ceremonies.filter(product =>
        product.ceremonyName.toLowerCase().includes(searchText.toLowerCase()),
      );
      setFilteredProducts(filteredData);
    } else {
      setFilteredProducts(ceremonies);
    }
  }, [searchText, ceremonies]);

  const getPoojariData = async () => {
    try {
      const userLoginData = JSON.parse(
        await AsyncStorage.getItem('PoojariLogin'),
      );
      const {poojariId} = userLoginData;
      const poojari = await getRequest(
        `${apiConfig.base_Url}Poojaris/${poojariId}`,
      );
      setPoojariDetails(poojari);
    } catch (error) {
      console.error('Error fetching poojari data:', error);
    }
  };

  const fetchCeremonies = useCallback(async () => {
    try {
      const userLoginData = JSON.parse(
        await AsyncStorage.getItem('PoojariLogin'),
      );
      const {poojariId} = userLoginData;

      const productsData = await getRequest(
        `${apiConfig.base_Url}Ceremonies?userId=${poojariId}`,
      );
      let url = `${apiConfig.base_Url}Ceremonies?userId=${poojariId}`;

      setCeremonies(productsData);
      setLoading(false);
    } catch (error) {
      console.log('Error:', error);
      setError('Failed to load data. Please try again.');
      // setLoading(false);
    }
  }, [searchText]);

  useEffect(() => {
    const backAction = () => {
      BackHandler.exitApp();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove(); // Cleanup the event listener
  }, [navigation]);

  const renderItem = ({item}) => (
    <TouchableOpacity
      style={[PoojaHomeStyles.cont, {width: '48%', marginBottom: rWidth(5)}]}
      onPress={() =>
        navigation.navigate('Pooja', {
          ceromonyName: item.ceremonyName,
          ceromonyId: item.ceremoniesId,
        })
      }>
      <View style={PoojaHomeStyles.innerContainer}>
        <FastImage
          source={{
            uri:
              `${apiConfig.base_Url}${apiConfig.upload}` +
              encodeURI(item.ceremonyImage),
          }}
          style={PoojaHomeStyles.image}
          resizeMode="contain"
          // onError={() => setImageUri(defaultImageUri)}
        />
        <Text style={PoojaHomeStyles.data}>{item.ceremonyName}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={PoojaHomeStyles.container}>
      <StatusBar
        barStyle="dark-content"
        hidden={false}
        backgroundColor="#F77C00"
        translucent={true}
      />
      <View style={PoojaHomeStyles.header}>
        <TouchableOpacity
          style={PoojaHomeStyles.profile}
          onPress={() =>
            navigation.navigate('UpdateProfile', {
              poojariDetails: poojariDetails,
            })
          }>
          <View style={PoojaHomeStyles.image_con}>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('UpdateProfile', {
                  poojariDetails: poojariDetails,
                })
              }>
              {poojariDetails.image ? (
                <FastImage
                  source={{
                    uri: poojariDetails.image.startsWith('Uploads')
                      ? `${apiConfig.base_Url}${apiConfig.upload}${encodeURI(
                          poojariDetails.image,
                        )}`
                      : poojariDetails.imageimage,
                  }}
                  style={PoojaHomeStyles.img}
                  resizeMode="contain"
                />
              ) : (
                <Avatar
                  source={require('../Assets/Subramanyam.png')}
                  style={PoojaHomeStyles.img}
                />
              )}
            </TouchableOpacity>
          </View>
          <View style={PoojaHomeStyles.profileText}>
            <Text style={PoojaHomeStyles.text2}>Welcome</Text>

            <Text style={PoojaHomeStyles.text1}>
              {poojariDetails.poojariName
                ? poojariDetails.poojariName
                : 'Guest'}
            </Text>
          </View>
        </TouchableOpacity>
        <SearchBar
          placeholder="Search Products"
          platform="android"
          onChangeText={text => setSearchText(text)}
          value={searchText}
          containerStyle={PoojaHomeStyles.search}
          inputStyle={[styles.searchInput]}
          placeholderTextColor="#607080"
          clearIcon={styles.searchBar_clearIcon}
          searchIcon={styles.searchIcon}
        />
      </View>

      {filteredProducts.length === 0 ? ( // If no products match, show "No Products Avaiable"
        <View
          style={{
            marginTop: rHeight(150),
            alignItems: 'center',
          }}>
          <Image
            source={require('../Assets/EmptyImage.png')}
            style={{
              height: rHeight(184),
              width: rWidth(294),
            }}
          />
          <Text style={styles.noProductsText}>No Categories Avaiable</Text>
        </View>
      ) : (
        <FlatList
          data={filteredProducts}
          contentContainerStyle={{paddingBottom: 215}}
          keyExtractor={item => item.ceremoniesId} // Ensure unique key
          renderItem={renderItem}
          numColumns={2}
        />
      )}
    </SafeAreaView>
  );
};

export default PoojaHome;
