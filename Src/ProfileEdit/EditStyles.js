import {StyleSheet} from 'react-native';
import colors from '../Themes/Colors';
import fonts from '../Themes/Fonts';
import {rWidth, rHeight} from '../Themes/pixals';
import {flexVaraiables} from '../Themes/FlexVariables';
const EditStyles = StyleSheet.create({
  container: {
    // marginBottom:
  },
  profileTxt: {
    fontFamily: fonts.Font_400,
    fontSize: rWidth(16),
    color: '#858585',
  },
  main: {
    backgroundColor: '#FFF',
    padding: 16,
  },
  form: {
    flexDirection: flexVaraiables.ROW,
    justifyContent: 'space-between',
  },
  input: {
    padding: 10,
    marginTop: 24,
    borderRadius: 10,
    borderColor: '#EBEBEB',
    borderWidth: 1,
    color: '#3E3734',
  },
  genderText: {
    marginTop: 20,
    fontFamily: fonts.Font_400,
    fontSize: rWidth(16),
    color: '#3E3734',
  },
  genderContainer: {
    flexDirection: 'row',
    marginTop: 10,
  },
  genderOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  genderLabel: {
    marginLeft: 5,
  },
  saveButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 30,
  },
  saveButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
  },
  genderText: {
    marginTop: 20,
    fontSize: rWidth(16),
    fontFamily: fonts.Font_400,
    color: '#3E3734',
  },
  genderContainer: {
    flexDirection: 'row',
    marginTop: 10,
  },
  genderOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  saveButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 30,
  },
  saveButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
  },
  gender: {
    flexDirection: flexVaraiables.ROW,
    alignItems: flexVaraiables.CENTER,
    marginLeft: rWidth(16),
  },
  genderName: {
    fontFamily: fonts.Font_400,
    fontSize: rWidth(17),
    lineHeight: rHeight(22),
    color: colors.BLACK,
  },
  profileImage: {
    width: rWidth(105),
    height: rHeight(120),
  },
  profileImageContainer: {
    alignItems: 'center',
    margin: rHeight(32),
  },
  editIcon: {
    position: 'absolute',
    bottom: 0,
    borderRadius: 20,
    right: rWidth(100),
  },
  icon: {
    width: rWidth(30),
    height: rHeight(35),
  },
  rate_btn: {
    backgroundColor: '#F77C00',
    padding: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  bottombtn_text: {
    color: '#FFF',
    fontSize: rWidth(16),
  },
  disabledButton: {
    backgroundColor: '#CCC',
  },
  disabledText: {
    color: '#999',
  },
  radioCircle: {
    height: 15,
    width: 15,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#0162DD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedRadioCircle: {
    backgroundColor: '#0162DD',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end', // Align the modal content to the bottom
    alignItems: 'center', // Center the modal content horizontally
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background
  },
  modalContent: {
    width: '100%',
    padding: 20,
    backgroundColor: 'white',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  modalTitle: {
    fontSize: rWidth(22),
    fontFamily: fonts.Font_700,
    marginBottom: rHeight(10),
    color: '#3E3734',
  },
  modalInput: {
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    marginBottom: 20,
  },
  modalButton: {
    backgroundColor: colors.PRIMARY,
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
  },
  modalButtonText: {
    color: 'white',
    fontSize: 16,
  },
  modalCloseButton: {
    marginTop: 10,
    padding: 15,
    alignItems: 'center',
  },
  modalCloseText: {
    fontSize: 16,
    color: colors.TEXT_GRAY,
  },
});

export default EditStyles;
