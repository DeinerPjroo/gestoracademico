import { Platform } from 'react-native';
import { create, isAxiosError } from 'axios';

const getBaseUrl = () => {
  if (Platform.OS === 'web') return 'http://localhost:3001';
  return 'http://localhost:3001';
};

export const backend = create({
  baseURL: getBaseUrl(),
  timeout: 10000,
});

export const getBackendError = (error: unknown, fallback: string): Error => {
  if (isAxiosError(error)) {
    const apiMessage = error.response?.data?.error;
    if (typeof apiMessage === 'string') return new Error(apiMessage);
    if (error.code === 'ECONNABORTED') return new Error('La solicitud tardó demasiado. Intenta de nuevo.');
    if (!error.response) return new Error('No se pudo conectar con el backend local. Verifica que esté ejecutándose.');
  }

  return new Error(fallback);
};
