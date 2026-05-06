import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { ArrowLeft, SearchStatus } from 'iconsax-react-native'; // Replace with your icon library
import { SearchBar } from '@rneui/themed';

import { rWidth, rHeight } from '../Themes/PixalSizes';
import colors from '../Themes/Colors';
import fonts from '../Themes/Fonts';
import { flexVaraiables } from '../Themes/FlexVariables';

const CustomSearchBar = ({
  title,
  showSearchbar,
  search,
  onSearchChange,
  onSearchToggle,
  placeholder,
  arrowClick,
  customContainerStyle,
}) => {
  return (
    <SearchBar
      placeholder={placeholder}
      platform="android"
      onChangeText={onSearchChange}
      value={search}
      containerStyle={[styles.searchBar_containerStyle, customContainerStyle]}
      // inputContainerStyle={styles.searchBar_inputContainerStyle}
      inputStyle={styles.searchBar_inputStyle}
      placeholderTextColor="#607080"
      clearIcon={styles.searchBar_clearIcon}
      searchIcon={styles.searchBar_Icon}
    />
  );
};

export default CustomSearchBar;
const styles = StyleSheet.create({
  searchBar_containerStyle: {
    backgroundColor: colors.WHITE,
    borderWidth: 1,
    borderColor: '#D3DDE7',
    height: rHeight(45),
    justifyContent: flexVaraiables.CENTER,
    alignSelf: flexVaraiables.CENTER,
    borderRadius: 10,
    marginRight: rWidth(16),
    marginLeft: rWidth(16),
  },
  searchBar_inputContainerStyle: {
    backgroundColor: '#ffff',
    marginRight: rWidth(16),
    marginLeft: rWidth(16),
  },
  searchBar_inputStyle: {
    color: colors.BLACK,
    fontSize: rWidth(14),
    fontFamily: fonts.Font_500,
  },
  searchBar_Icon: {
    size: rWidth(28),
    color: colors.BLACK,
  },
  searchBar_clearIcon: {
    color: colors.BLACK,
    size: rWidth(25),
  },
});
