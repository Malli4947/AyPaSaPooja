import React from 'react';
import {
  View,
  Text,
  TextInput,
  Platform,
  StyleSheet,
  Pressable,
  TouchableHighlight,
} from 'react-native';

import { rWidth,rHeight } from '../Themes/pixals';
import colors from '../Themes/Colors';
import {flexVaraiables} from '../Themes/FlexVariables';
import fonts from '../Themes/Fonts';

const CustomInput = ({
  label,
  placeholder,
  onChangeText,
  value,
  icon: IconComponent,
  containerStyle,
  autoFocus = false,
  onFocus,
  onBlur,
  keyboardType,
  labelStyle,
  returnKeyType,
  inputRef,
  onSubmitEditing,
  defaultValue,
  editable = true,
  showLable = false,
  onIconPres,
  righIcon: RightIconComponent,
  showIcon = true,
  maxLength,
  secureTextEntry = false,
}) => {
  return (
    <View style={[styles.con_1, containerStyle]}>
      {showLable && (
        <Text style={[styles.inputHeader, labelStyle]}>{label}</Text>
      )}
      {showIcon === true && IconComponent && <IconComponent />}

      <TextInput
        placeholder={placeholder}
        placeholderTextColor={colors.GREY_SHADE}
        style={[styles.textInput]}
        selectionColor={colors.Default}
        onChangeText={onChangeText}
        defaultValue={defaultValue}
        autoFocus={autoFocus}
        onFocus={onFocus}
        onBlur={onBlur}
        keyboardType={keyboardType}
        returnKeyType={returnKeyType}
        ref={inputRef}
        onSubmitEditing={onSubmitEditing}
        editable={editable}
        maxLength={maxLength}
        secureTextEntry={secureTextEntry}
      />
      {RightIconComponent && (
        <TouchableHighlight
          underlayColor={colors.primaryLight}
          onPress={onIconPres}
          style={{position: 'absolute', right: 30, borderRadius: 99}}>
          <>
            <RightIconComponent />
          </>
        </TouchableHighlight>
      )}
    </View>
  );
};

export default CustomInput;
const styles = StyleSheet.create({
  con_1: {
    height: rHeight(56),
    borderWidth: rWidth(1),
    marginTop: rHeight(28),
    borderRadius: 16,
    borderColor: '#E1E6EF',
    shadowOpacity: Platform.OS === 'ios' ? 0.05 : 0.8,
    shadowRadius: 2,
    elevation: 1.5,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    backgroundColor: colors.WHITE,
    flexDirection: flexVaraiables.ROW,
    alignItems: flexVaraiables.CENTER,
    paddingLeft: rWidth(16),
  },
  inputHeader: {
    position: flexVaraiables.ABSOLUTE,
    top: -13,
    left: rWidth(12.5),
    backgroundColor: '#F7F7F7',
    color: colors.TEXT_COLOR,
    fontFamily: fonts.Font_400,
    fontSize: rWidth(12),
    borderRadius:16
  },
  textInput: {
    color: colors.TEXT_COLOR,
    fontFamily: fonts.Font_400,
    fontSize: rWidth(17),
    textAlignVertical: flexVaraiables.CENTER,
    width: 340,
    marginLeft: rWidth(5),
    //backgroundColor: 'pink',
    width: '90%',
    marginTop:rHeight(5)
  },
});
