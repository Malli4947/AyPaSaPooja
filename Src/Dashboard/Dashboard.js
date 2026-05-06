import {
  View,
  Text,
  StatusBar,
  Image,
  Pressable,
  TouchableOpacity,
  FlatList,
  TextInput,
  SafeAreaView,
} from 'react-native';
import React, {useState, useEffect} from 'react';
// import DashboardStyles from '../Themes/DashboardStyles';
import DashboardStyles from './DashboardStyles';
// import Styles from './Styles'
import {rWidth, rHeight} from '../Themes/pixals';
import constStyles from '../Themes/ConstStyles';
import styles from '../../Src/Home/Styles';
import {useNavigation} from '@react-navigation/native';
import fonts from '../Themes/Fonts';
// import { ColorSwatch } from 'iconsax-react-native';
import colors from '../Themes/Colors';
import {flexVaraiables} from '../Themes/FlexVariables';
const Dashboard = ({item}) => {
  const navigation = useNavigation();
  const [expandedItemId, setExpandedItemId] = useState(null);
  const [iseActive, setIsSearchActive] = useState(false);
  const [searchText, setSearchText] = useState('');

  const handleSearchPress = () => {
    setIsSearchActive(!isSearchActive);
  };

  const toggleArrow = id => {
    setExpandedItemId(prevId => (prevId === id ? null : id));
  };

  const renderItem = ({item}) => {
    const isExpanded = expandedItemId === item.id;

    return (
      <TouchableOpacity
        onPress={() => toggleArrow(item.id)}
        style={[
          DashboardStyles.cont,
          isExpanded ? {backgroundColor: 'orange'} : {backgroundColor: 'white'},
        ]}>
        <View style={DashboardStyles.innerContainer}>
          <Text
            style={[
              DashboardStyles.data,
              isExpanded ? {color: 'white'} : {color: 'black'},
            ]}>
            {item.title}
          </Text>
          <Image
            source={
              isExpanded
                ? require('../Assets/downArrow.png')
                : require('../Assets/arrow-right.png')
            }
            style={DashboardStyles.icon}
          />
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={constStyles.main_container}>
      <StatusBar
        barStyle="dark-content"
        hidden={false}
        backgroundColor="#F77C00"
        translucent={true}
      />
      <View style={styles.Header}>
        <View style={{flexDirection: 'row', paddingVertical: rHeight(16)}}>
          <Image
            source={require('../Assets/Profile.png')}
            style={styles.image}
          />

          <View style={styles.headertext}>
            <Text
              style={{
                fontFamily: fonts.Font_500,
                fontSize: rWidth(12),
                color: colors.WHITE,
                paddingTop: rHeight(4),
              }}>
              Welcome
            </Text>
            <Text
              style={{
                fontFamily: fonts.Font_700,
                fontSize: rWidth(14),
                color: colors.WHITE,
                marginTop: 10,
              }}>
              Subramanya Sastry
            </Text>
          </View>
        </View>
        <View style={DashboardStyles.search}>
          <Image
            source={require('../Assets/search.png')}
            style={styles.searchIcon}
          />
          <TextInput
            placeholder="Search Products"
            placeholderTextColor="#858585"
            style={[styles.searchInput, {color: '#000'}]}
            value={searchText}
            onChangeText={text => setSearchText(text)}
          />
        </View>
      </View>
      <View>
        <FlatList
          data={data}
          keyExtractor={item => item.id}
          renderItem={renderItem}
        />
      </View>
    </SafeAreaView>
  );
};

export default Dashboard;
