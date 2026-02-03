import axios, { AxiosInstance } from 'axios';
import { Platform } from 'react-native';

export const createClientHttpWithUrl = (baseURL: string): AxiosInstance => {
  const client = axios.create({
    baseURL,
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  client.interceptors.request.use(
    request => {
      return request;
    },
    error => Promise.reject(error)
  );

  client.interceptors.response.use(
    response => {
      return response;
    },
    error => {
      return Promise.reject(error);
    }
  );

  return client;
};

export const createClientHttp = (): AxiosInstance => {
  const baseURL = Platform.select({
    ios: process.env.EXPO_PUBLIC_API_BASE_URL,
    android: process.env.EXPO_PUBLIC_API_BASE_URL,
    default: process.env.EXPO_PUBLIC_API_BASE_URL
  });

  return createClientHttpWithUrl(baseURL!);
};
