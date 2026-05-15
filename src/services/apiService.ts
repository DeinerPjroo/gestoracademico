import { create, isAxiosError } from 'axios';
import { ApiPost, ApiUsuario } from '../types';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

const api = create({
  baseURL: BASE_URL,
  timeout: 10000,
});

const describirErrorApi = (error: unknown): Error => {
  if (isAxiosError(error)) {
    if (error.code === 'ECONNABORTED') {
      return new Error('La solicitud tardó demasiado. Intenta de nuevo.');
    }

    if (error.response) {
      return new Error(`La API respondió con un error (${error.response.status}). Intenta más tarde.`);
    }

    return new Error('Sin conexión a internet. Los datos locales están disponibles.');
  }

  return new Error('Ocurrió un error inesperado al consultar la API.');
};

export const fetchUsuarios = async (): Promise<ApiUsuario[]> => {
  try {
    const response = await api.get<ApiUsuario[]>('/users');
    return response.data;
  } catch (error) {
    throw describirErrorApi(error);
  }
};

export const fetchPublicaciones = async (): Promise<ApiPost[]> => {
  try {
    const response = await api.get<ApiPost[]>('/posts');
    return response.data;
  } catch (error) {
    throw describirErrorApi(error);
  }
};
