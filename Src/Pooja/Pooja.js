import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  TextInput,
  Modal,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Alert,
  BackHandler,
  RefreshControl,
} from 'react-native';
import React, {useState, useEffect, useCallback} from 'react';
import PoojaStyles from './PoojaStyles';
import {
  useNavigation,
  useFocusEffect,
  getFocusedRouteNameFromRoute,
} from '@react-navigation/native';
import {rWidth, rHeight} from '../Themes/pixals';
import Icon from 'react-native-vector-icons/AntDesign';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getRequest, postRequest} from '../Api/ApiCall';
import fonts from '../Themes/Fonts';
import apiConfig from '../Api/ApiConfig';
import {Checkbox} from 'react-native-paper';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {SearchBar} from '@rneui/themed';
import colors from '../Themes/Colors';

const Pooja = ({route}) => {
  const {ceromonyName} = route.params || {ceromonyName: 'N/A'};

  const [refreshing, setRefreshing] = useState(false);
  const {ceromonyId} = route.params || [];

  const navigation = useNavigation();
  const [selectedWeights, setSelectedWeights] = useState({});

  const [checkedItems, setCheckedItems] = useState({});

  const [quantities, setQuantities] = useState({});

  const [isModalVisible, setModalVisible] = useState(false);
  const [ceremonies, setCeremonies] = useState([]);
  const [selectedCount, setSelectedCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [poojariDetails, setPoojariDetails] = useState({});
  const [searchText, setSearchText] = useState('');
  const [poojaItemsName, setPoojaItemsName] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);

  const [filteredProducts, setFilteredProducts] = useState([]);

  useFocusEffect(
    useCallback(() => {
      getPoojariData();
      fetchCeremonies();
    }, []),
  );
  const onRefresh = async () => {
    setRefreshing(true);
    fetchCeremonies();
    setRefreshing(false);
  };
  useEffect(() => {
    if (ceremonies?.poojaItemsVM?.length > 0) {
      const initialCheckedItems = ceremonies.poojaItemsVM.reduce(
        (acc, item, index) => {
          acc[index] = true; // Set all items to true (selected)
          return acc;
        },
        {},
      );
      setCheckedItems(initialCheckedItems);

      // Set initial quantities to 1 for all selected items
      const initialQuantities = ceremonies.poojaItemsVM.reduce(
        (acc, item, index) => {
          acc[index] = 1; // Set all quantities to 1 for selected items
          return acc;
        },
        {},
      );
      setQuantities(initialQuantities);
    }
  }, [ceremonies?.poojaItemsVM]);

  const handleCheckBox = productId => {
    const newCheckedItems = {
      ...checkedItems,
      [productId]: !checkedItems[productId],
    };
    setCheckedItems(newCheckedItems);

    const newQuantities = {...quantities};
    const newSelectedWeights = {...selectedWeights};

    if (newCheckedItems[productId]) {
      newQuantities[productId] = 1;
      const product = ceremonies?.poojaItemsVM.find(
        item => item.id === productId,
      );
      if (product && product.weights.length > 0) {
        newSelectedWeights[productId] = product.weights[0];
      }
    } else {
      newQuantities[productId] = 0;
      newSelectedWeights[productId] = null;
    }

    setQuantities(newQuantities);
    setSelectedWeights(newSelectedWeights);
  };

  const handleWeightChange = (productId, weight) => {
    setSelectedWeights(prev => ({...prev, [productId]: weight}));
  };
  const isAnyItemSelected = Object.values(checkedItems).some(
    isChecked => isChecked,
  );
  const incrementQuantity = index => {
    // Check if the item is selected (checked)
    if (checkedItems[index]) {
      setQuantities(prev => ({
        ...prev,
        [index]: (prev[index] || 0) + 1,
      }));
    }
  };

  const decrementQuantity = index => {
    // Check if the item is selected (checked)
    if (checkedItems[index]) {
      setQuantities(prev => ({
        ...prev,
        [index]: Math.max((prev[index] || 0) - 1, 0),
      }));
    }
  };

  const handleDelete = async item => {
    console.log(item.poojaItemsId, 'poojaItemsId');

    Alert.alert(
      'Confirm Delete',
      'Are you sure you want to delete this item?',
      [
        {
          text: 'No',
          onPress: () => console.log('Delete Cancelled'),
          style: 'cancel',
        },
        {
          text: 'Yes',
          onPress: async () => {
            try {
              await postRequest(
                `${apiConfig.base_Url}PoojaItems/${item.poojaItemsId}/delete`,
                null,
              );
              // Remove the item locally from the list to update the UI immediately
              setCeremonies(prev => ({
                ...prev,
                poojaItemsVM: prev.poojaItemsVM.filter(
                  i => i.poojaItemsId !== item.poojaItemsId,
                ),
              }));
            } catch (error) {
              console.error('Error deleting item:', error);
            }
          },
        },
      ],
      {cancelable: false},
    );
  };

  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  useEffect(() => {
    getPoojariData();
    fetchCeremonies();
  }, []);

  const AddProducts = async () => {
    try {
      const ceremoniesId = ceremonies?.ceremoniesId;

      // Check if the item name is empty
      if (!poojaItemsName.trim()) {
        Alert.alert('Validation Error', 'Please enter the item name');
        return;
      }

      // Check if the item already exists in the list
      const isDuplicate = ceremonies?.poojaItemsVM?.some(
        item =>
          item.poojaItemsName.toLowerCase() ===
          poojaItemsName.trim().toLowerCase(),
      );

      if (isDuplicate) {
        Alert.alert('This item already exists');
        return;
      }

      const payload = {
        ceremoniesId,
        poojaItemsName: poojaItemsName.trim(),
      };

      // Make the API call
      await postRequest(`${apiConfig.base_Url}PoojaItems`, payload);

      // Clear input and modal
      setPoojaItemsName('');
      setSearchText('');
      setModalVisible(false);

      // Refresh the list
      fetchCeremonies();
    } catch (error) {
      Alert.alert('Error', 'Failed to add the item.');
    }
  };

  const getPoojariData = async () => {
    try {
      const poojari = await getRequest(`${apiConfig.base_Url}PoojaItems`);
      if (poojari) {
        setPoojariDetails({
          poojariName: poojari.poojariName,
          poojariImage: poojari.profileImage,
        });
      }
    } catch (error) {
      console.error('Error fetching poojari data:', error);
    }
  };

  const fetchCeremonies = async () => {
    try {
      const productsData = await getRequest(
        `${apiConfig.base_Url}Ceremonies/${ceromonyId}`,
      );
      setCeremonies(productsData);
      setLoading(false);
    } catch (error) {
      console.log('Error fetching ceremonies data:', error);

      setLoading(false);
    }
  };

  const handleGenerateClick = () => {
    const updatedItems = [...selectedItems];

    for (var x in ceremonies?.poojaItemsVM) {
      if (checkedItems[x]) {
        var data = {
          ...ceremonies?.poojaItemsVM[x],
          quantity: quantities[x],
          weight: selectedWeights[x], // Add the selected weight
        };

        var exist = false;
        for (var y in updatedItems) {
          if (updatedItems[y].poojaItemsId == data.poojaItemsId) {
            updatedItems[y] = data; // Update existing item
            exist = true;
            break;
          }
        }

        if (!exist) {
          updatedItems.push(data);
        }
      }
    }

    if (updatedItems.length < 1) {
      Alert.alert('Please select/Add items here');
      return;
    }

    setSelectedItems(updatedItems);
    navigation.navigate('GenerateList', {selectedItems: updatedItems});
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

  return (
    <SafeAreaView style={{height: '100%'}}>
      <StatusBar
        barStyle="dark-content"
        hidden={false}
        backgroundColor="#F77C00"
        translucent={true}
      />
      <View style={[PoojaStyles.header, {marginTop: rHeight(33)}]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image
            source={require('../Assets/leftarrow.png')}
            style={PoojaStyles.img}
          />
        </TouchableOpacity>
        <Text style={PoojaStyles.headerTxt}>{ceromonyName}</Text>
      </View>
      {/* </View> */}

      {/* Modal to Add Items */}
      <Modal
        transparent={true}
        visible={isModalVisible}
        animationType="slide"
        onRequestClose={toggleModal}>
        <View style={PoojaStyles.modalBackground}>
          <TouchableOpacity
            style={{
              backgroundColor: '#000',
              alignSelf: 'center',
              borderRadius: 16,
              padding: 5,
              marginBottom: rHeight(8),
              color: '#000',
            }}
            onPress={toggleModal}>
            <Image
              source={require('../Assets/Close.png')}
              style={{width: rWidth(25), height: rHeight(25)}}
            />
          </TouchableOpacity>

          <View style={PoojaStyles.modalContainer}>
            <View
              style={{borderWidth: 1, borderColor: '#EBEBEB', borderRadius: 8}}>
              <TextInput
                value={poojaItemsName}
                onChangeText={text => {
                  setPoojaItemsName(text);
                }}
                placeholder="Enter the Item"
                placeholderTextColor="#888" // Optional: Set a placeholder color
                style={{color: 'black'}}
              />
            </View>
            <TouchableOpacity
              onPress={AddProducts}
              style={PoojaStyles.closeButton}>
              <Text style={PoojaStyles.closeButtonText}>Add Items</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* ADD ITEMS */}
      <View style={PoojaStyles.container}>
        <View style={{justifyContent: 'space-between', flexDirection: 'row'}}>
          <Text style={PoojaStyles.txt}>
            List of Pooja Items (
            {Object.values(checkedItems).filter(Boolean).length})
          </Text>
          <TouchableOpacity
            onPress={toggleModal}
            style={{
              backgroundColor: '#F77C00',
              paddingVertical: rHeight(4),
              paddingHorizontal: rWidth(8),
              borderRadius: 8,
              // color:'#000'
            }}>
            <Text style={{color: '#fff'}}>Add Items</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={PoojaStyles.container2}>
        <Text style={PoojaStyles.mainTxt}>Item Name</Text>
        <Text style={PoojaStyles.mainTxt}>Quantity</Text>
      </View>
      <FlatList
        data={ceremonies?.poojaItemsVM}
        keyExtractor={item => item.poojaItemsId.toString()}
        contentContainerStyle={{paddingBottom: 70}}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={() => (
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
            <Text
              style={{
                fontSize: 20,
                color: colors.Red,
              }}>
              No Items Available
            </Text>
          </View>
        )}
        renderItem={({item, index}) => (
          <View
            style={{
              padding: 10,
              borderBottomWidth: 1,
              borderColor: '#ddd',
              backgroundColor: '#fff',
            }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Checkbox
                  status={checkedItems[index] ? 'checked' : 'unchecked'}
                  onPress={() => handleCheckBox(index)}
                  color="orange"
                />
                <Text
                  style={{
                    fontSize: rHeight(16),
                    fontFamily: fonts.Font_400,
                    color: '#000',
                  }}>
                  {item.poojaItemsName}
                </Text>
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  color: '#000',
                }}>
                {quantities[index] === 1 ? (
                  <TouchableOpacity
                    onPress={() => handleDelete(item)}
                    style={{padding: 10}}>
                    <AntDesign name="delete" size={rHeight(20)} color="#000" />
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity
                    onPress={() => decrementQuantity(index)}
                    style={{padding: 10}}>
                    <Text style={{fontSize: rHeight(20), color: '#000'}}>
                      -
                    </Text>
                  </TouchableOpacity>
                )}
                <Text
                  style={{
                    fontSize: rHeight(16),
                    marginHorizontal: rWidth(10),
                    color: '#000',
                  }}>
                  {quantities[index] || 0}
                </Text>

                <TouchableOpacity
                  onPress={() => incrementQuantity(index)}
                  style={{padding: 10}}>
                  <Text style={{fontSize: rHeight(20), color: '#000'}}>+</Text>
                </TouchableOpacity>
              </View>
            </View>

            {checkedItems[index] && (
              <View
                style={{
                  flexDirection: 'row',
                  flexWrap: 'wrap',
                  marginTop: 10,
                }}>
                {item.poojaVariants?.split(',').map(weight => (
                  <TouchableOpacity
                    key={weight}
                    style={{
                      padding: 8,
                      borderWidth: 1,
                      borderColor: '#ddd',
                      borderRadius: 12,
                      marginRight: 10,
                      marginBottom: 10,
                      backgroundColor:
                        selectedWeights[index] === weight
                          ? 'orange'
                          : 'transparent',
                    }}
                    onPress={() => handleWeightChange(index, weight)}>
                    <Text
                      style={{
                        color:
                          selectedWeights[index] === weight ? '#fff' : '#000',
                      }}>
                      {weight}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        )}
      />

      <TouchableOpacity
        style={[
          PoojaStyles.btn,
          !isAnyItemSelected && {backgroundColor: '#d3d3d3'},
        ]}
        disabled={!isAnyItemSelected}
        onPress={handleGenerateClick}>
        <Image
          source={require('../Assets/refresh.png')}
          style={PoojaStyles.img1}
        />
        <Text style={PoojaStyles.btnTxt}>Generate Items List as PDF</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default Pooja;
