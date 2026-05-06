// api.js
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const getDefaultHeaders = async () => {
  try {
    const accessToken = await AsyncStorage.getItem('Access_Token');
    const defaultHeaders = {
      Authorization: `Bearer ${JSON.parse(accessToken)}`,
    };
    return defaultHeaders;
  } catch (error) {
    throw error;
  }
};

// ---GetApi call:--
export const getRequest = async (endpoint, customHeaders = {}) => {
  try {
    const defaultHeaders = await getDefaultHeaders();
    const headers = {...defaultHeaders, ...customHeaders};
    const response = await axios.get(endpoint, {headers});
    return response.data;
  } catch (error) {
    throw error;
  }
};
// --post api call:--
export const postRequest = async (endpoint, data, customHeaders = {}) => {
  try {
    const defaultHeaders = await getDefaultHeaders();
    const headers = {...defaultHeaders, ...customHeaders};
    const response = await axios.post(endpoint, data, {headers});
    return response.data;
  } catch (error) {
    throw error;
  }
};

// ---put api call

export const putRequest = async (endpoint, data, customHeaders = {}) => {
  try {
    const defaultHeaders = await getDefaultHeaders();
    const headers = {...defaultHeaders, ...customHeaders};
    const response = await axios.put(endpoint, data, {headers});
    return response.data;
  } catch (error) {
    throw error;
  }
};
