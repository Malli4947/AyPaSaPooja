import React, {useState, useEffect, useRef, useCallback} from 'react';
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
  ScrollView,
  BackHandler,
} from 'react-native';
import {Avatar} from '@rneui/themed';
import fonts from '../Themes/Fonts';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {rWidth, rHeight} from '../Themes/pixals';
import Icon1 from 'react-native-vector-icons/FontAwesome';
import Favoritestyles from '../Favourites/Favoritestyles';
import {flexVaraiables} from '../Themes/FlexVariables';
import colors from '../Themes/Colors';
import apiConfig from '../Api/ApiConfig';
import {getRequest} from '../Api/ApiCall';
import FastImage from 'react-native-fast-image';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Styles from '../Home/Styles';
import {SearchBar} from '@rneui/themed';
import SearchIcon from '../Assets/Search.svg'
import CloseIcon from '../Assets/Close.svg';
const Explore = () => {
  const navigation = useNavigation();
  const [selectedSubCategoryId, setSelectedSubCategoryId] = useState(null);
  const [category, setCategory] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState([]);
  const [searchText, setSearchText] = useState(''); // Search text state
  const [filteredCategory, setFilteredCategory] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedSubCategories, setSelectedSubCategories] = useState([]);
  console.log('selectedSubCategories',selectedSubCategories);
  useEffect(() => {
    fetchCategory();
  }, []);
  const fetchCategory = async () => {
    try {
      const categoryData = await getRequest(
        `${apiConfig.base_Url}SubCategories/allcategories`,
      );
      if (categoryData && categoryData.length > 0) {
        setCategory(categoryData);
        setFilteredCategory(categoryData); // Initialize filteredCategory
      }
    } catch (e) {
      console.log(e, 'Error fetching categories');
    }
  };
  useEffect(() => {
    // Filter categories based on search text
    const filteredData = category.filter(item =>
      item.productCategoryName.toLowerCase().includes(searchText.toLowerCase()),
    );
    setFilteredCategory(filteredData);
  }, [searchText, category]);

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
  const handleItemPress = subCategoryId => {
    setSelectedSubCategoryId(
      subCategoryId === selectedSubCategoryId ? null : subCategoryId,
    );
    setIsModalVisible(false);
  };
  return (
    <View style={Favoritestyles.container}>
      <View style={Favoritestyles.Header}>
      <SearchBar
  placeholder="Search Categories"
  platform="default"
  onChangeText={text => setSearchText(text)}
  value={searchText}
  placeholderTextColor="#607080"
  containerStyle={{
   backgroundColor: colors.WHITE,
    borderRadius: rWidth(12),
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: rHeight(30),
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


      </View>
      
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
              Sub Categories
            </Text>
            <FlatList
              data={selectedSubCategories}
              keyExtractor={item => item.subCategoryId.toString()}
              renderItem={({item}) => {
                // Determine the border color based on selection

                return (
                  <TouchableOpacity
                  onPress={() => {
                    console.log("Product:", selectedCategory);
                    console.log("Selected SubCategory ID:", item.subCategoryId);
                
                    handleItemPress(item.subCategoryId); // Update UI if needed
                
                    navigation.navigate('Categories', {
                      product: {
                        ...selectedCategory,
                        productCategoryId: item.productCategoryId,
                        productCategoryName: selectedCategory?.productCategoryName || '',
                        ean: selectedCategory?.ean || '',
                      },
                      productCategory: selectedSubCategories,
                      subCategoryId: item.subCategoryId,
                    });
                  }}
                    style={{
                      borderWidth: 1,
                      borderColor: colors.BORDER_COLOR,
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
      <ScrollView style={{marginBottom: rHeight(20)}}>
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            width: '100%',
            paddingHorizontal: rWidth(10),
          }}>
          {filteredCategory.length === 0 ? ( // If no products match, show "No Products Avaiable"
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
              <Text style={Styles.noProductsText}>No Categories Avaiable</Text>
            </View>
          ) : (
            <>
              {filteredCategory.map(category => (
                <TouchableOpacity
                  key={category.productCategoryId}
                  onPress={() => {
                    if (
                      category.subCategories &&
                      category.subCategories.length > 0
                    ) {
                      setSelectedCategory(category);
                      setIsModalVisible(true); // Correctly set the modal visible
                      setSelectedSubCategories(category.subCategories); // Set the subcategories for the modal
                    } else {
                      // Navigate to the Categories screen if no subcategories exist
                      navigation.navigate('Categories', {product: category});
                    }
                  }}
                  style={[styles.categoryItem, {width: '30%'}]}>
                  <FastImage
                    source={{
                      uri:
                        `${apiConfig.base_Url}` +
                        `${apiConfig.upload}` +
                        encodeURI(category.productImage),
                    }}
                    style={[styles.categoryImage]}
                    resizeMode="contain"
                  />

                  <Text style={styles.categoryLabel}>
                    {category.productCategoryName}
                  </Text>
                </TouchableOpacity>
              ))}
            </>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#fff',
  },
  noProductsText: {
    fontSize: 20,
    color: colors.Red,
    margin: 100,
  },
  title: {
    fontSize: rWidth(22),
    fontFamily: fonts.Font_600,
    marginVertical: rWidth(10),
  },
  listContent: {
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: '#fff',
    margin: 10,
    borderRadius: 10,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
    width: '45%',
  },
  productImage: {
    width: '100%',
    height: rHeight(150),
    resizeMode: 'contain',
  },
  productTitle: {
    fontSize: rWidth(14),
    fontFamily: fonts.Font_700,
    marginTop: rHeight(8),
    color: '#1D2028',
    width: rWidth(160),
  },
  productDetails: {
    fontSize: rWidth(12),
    color: '#444B5F',
    fontFamily: fonts.Font_400,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: rWidth(5),
  },
  currentPrice: {
    fontSize: rWidth(12),
    fontFamily: fonts.Font_700,
    color: '#1D2028',
  },
  originalPrice: {
    fontSize: rWidth(14),
    textDecorationLine: 'line-through',
    marginLeft: rWidth(5),
    color: '#888',
  },
  discount: {
    fontSize: rWidth(12),
    color: '#0073F7',
    marginLeft: rWidth(5),
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  removeButton: {
    // backgroundColor: '#ff4d4d',
    padding: 10,
    borderRadius: 5,
    borderColor: '#F77C00',
    borderWidth: 1,
  },
  cartButton: {
    backgroundColor: '#ff9900',
    padding: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: '#F77C00',
    fontFamily: fonts.Font_700,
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
    paddingBottom: rHeight(40),
  },
  modalImage: {
    width: rWidth(200),
    height: rWidth(200),
    resizeMode: 'contain',
  },
  modalTitle: {
    fontSize: rWidth(20),
    fontFamily: fonts.Font_600,
    marginVertical: rWidth(10),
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
  buttonContainer: {
    flexDirection: 'row',
    marginTop: rHeight(10),
    justifyContent: 'space-between',
  },
  addToCartButton: {
    borderWidth: 1,
    borderColor: colors.BUTTON_COLOR,
    borderRadius: 10,
  },
  addToCartText: {
    fontSize: rWidth(12),
    padding: 8,
    color: colors.BUTTON_COLOR,
    fontFamily: fonts.Font_500,
    justifyContent: 'center',
  },
  buyNowText: {
    fontSize: rWidth(12),
    color: '#fff',
    fontFamily: fonts.Font_400,
    justifyContent: 'center',
    paddingVertical: rHeight(6),
    paddingHorizontal: rWidth(4),
  },
  search: {
    backgroundColor: colors.WHITE,
    borderRadius: rWidth(12),
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: rHeight(30),
    height: rHeight(45),
  },
  searchInput: {
    fontSize: rWidth(16),
    color: colors.BUTTON_COLOR,
    fontFamily: fonts.Font_400,
  },
  searchBar_clearIcon: {
    color: colors.BLACK,
    size: rWidth(25),
  },
  searchIcon: {
    height: rHeight(20),
    width: rWidth(20),
    color: colors.BLACK,
  },
  notification: {
    height: rHeight(50),
    width: rWidth(50),
  },
  categoryContainer: {
    flexDirection: 'row',
  },
  categoryItem: {
    alignItems: 'center',
    marginRight: rWidth(10),
    width: rWidth(90),
    marginTop: rHeight(20),
  },
  categoryImage: {
    width: rWidth(70),
    height: rHeight(70),
    borderRadius: 60, // if you want the images to be circular
    borderWidth:2,
    borderColor: '#FFA500',
  },
  categoryLabel: {
    marginTop: rHeight(8),
    fontSize: rHeight(13),
    color: '#000',
    textAlign: 'center',
    width: rWidth(110),
    fontFamily: fonts.Font_400,
  },
});

export default Explore;
