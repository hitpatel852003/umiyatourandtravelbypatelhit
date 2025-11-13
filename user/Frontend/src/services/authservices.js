// src/services/authservices.js
import axios from 'axios';

axios.defaults.withCredentials = true;

export const login = (data) =>
  axios.post('http://localhost:3007/api/auth/login', data);

export const register = (data) =>
  axios.post('http://localhost:3007/api/auth/register', data);

export const getProfile = () =>
  axios.get('http://localhost:3007/api/auth/profile');

export const logout = () =>
  axios.post('http://localhost:3007/api/auth/logout');
