import React, {useState, useEffect} from 'react';
import {TextInput} from 'react-native-paper';
import colors from '../Themes/Colors';
import { rWidth,rHeight } from '../Themes/pixals';
import {StyleSheet} from 'react-native';
import fonts from '../Themes/Fonts';

const CustomTextInput = ({
  placeholder,
  defaultValue,
  onChangeText,
  label,
  inputContainerStyle,
  blueLineStyle,
  maxLength,
  keyboardType,
  ref,
}) => {
  const [phoneNumber, setPhoneNumber] = useState(defaultValue);

  useEffect(() => {
    setPhoneNumber(defaultValue);
  }, [defaultValue]);

  const handleTextChange = data => {
    setPhoneNumber(data);
    onChangeText(data);
  };

  return (
    <TextInput
      mode="flat"
      outlineColor={colors.BORDER_COLOR}
      label={label}
      ref={ref}
      theme={{roundness: 12}}
      underlineStyle={[styles.underLineStyle, blueLineStyle]}
      style={[styles.input, inputContainerStyle]}
      placeholder={placeholder}
      dense={true}
      keyboardType={keyboardType}
      value={phoneNumber} // Use value instead of defaultValue
      underlineColor={colors.WHITE}
      textColor="#000"
      cursorColor={colors.SKY_BLUE}
      activeUnderlineColor={colors.SKY_BLUE}
      placeholderTextColor="#94A3B3"
      onChangeText={handleTextChange}
      maxLength={maxLength}
    />
  );
};

export default CustomTextInput;

const styles = StyleSheet.create({
  input: {
    height: rHeight(56),
    marginHorizontal: rWidth(16),
    backgroundColor: colors.WHITE,
    borderWidth: 1,
    borderColor: colors.BORDER_COLOR,
    borderBottomEndRadius: 12,
    borderBottomStartRadius: 12,
    marginTop: rHeight(18),
    fontSize: rWidth(17),
    lineHeight: rHeight(22),
    fontFamily: fonts.Font_700,
  },
  underLineStyle: {
    width: 350,
    marginLeft: rWidth(5),
    borderBottomEndRadius: 99,
  },
});
