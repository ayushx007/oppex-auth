import axios from 'axios';

const API_BASE_URL = 'http://15.206.93.10:8080/api/auth';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface AuthCredentials {
  email: string;
  password: string;
}

export const authService = {
  signup: async (credentials: AuthCredentials) => {
    const response = await api.post('/signup', credentials);
    return response;
  },

  login: async (credentials: AuthCredentials) => {
    const response = await api.post('/login', credentials);
    return response.data;
  },

  validateEmail: async (email: string) => {
    const response = await api.put('/validate', { email });
    return response;
  },
};
