import axios from 'axios';
import type { AxiosInstance, AxiosResponse } from 'axios';

const api: AxiosInstance = axios.create({
 
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' }
});


api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error) => {
    
    if (axios.isAxiosError(error)) {
      console.error(`API Error (${error.response?.status}):`, error.response?.data?.message || error.message);
    } else {
      console.error('Unexpected non-Axios error:', error);
    }
    return Promise.reject(error);
  }
);

export default api;
