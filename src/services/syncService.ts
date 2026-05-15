import { backend, getBackendError } from './backendService';

export const sincronizarDatos = async (): Promise<{ usuarios: number; publicaciones: number }> => {
  try {
    const response = await backend.post<{ usuarios: number; publicaciones: number }>('/sync');
    return response.data;
  } catch (error) {
    throw getBackendError(error, 'Sin conexión a internet. Los datos locales están disponibles.');
  }
};
