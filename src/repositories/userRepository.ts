import { backend, getBackendError } from '../services/backendService';
import { Usuario } from '../types';

export const insertarOActualizarUsuario = async (_usuario: Omit<Usuario, 'id'>): Promise<void> => {
  throw new Error('Los usuarios se sincronizan desde el backend local.');
};

export const obtenerTodosLosUsuarios = async (): Promise<Usuario[]> => {
  try {
    const response = await backend.get<Usuario[]>('/usuarios');
    return response.data;
  } catch (error) {
    throw getBackendError(error, 'Error al acceder a los datos locales. Intenta de nuevo.');
  }
};

export const buscarUsuarios = async (termino: string): Promise<Usuario[]> => {
  try {
    const response = await backend.get<Usuario[]>('/usuarios', { params: { search: termino } });
    return response.data;
  } catch (error) {
    throw getBackendError(error, 'Error al acceder a los datos locales. Intenta de nuevo.');
  }
};

export const obtenerUsuarioPorIdApi = async (id_api: number): Promise<Usuario | null> => {
  try {
    const response = await backend.get<Usuario>(`/usuarios/${id_api}`);
    return response.data;
  } catch (error) {
    if (typeof error === 'object' && error !== null && 'response' in error) {
      const status = (error as { response?: { status?: number } }).response?.status;
      if (status === 404) return null;
    }
    throw getBackendError(error, 'Error al acceder a los datos locales. Intenta de nuevo.');
  }
};

export const contarPublicacionesPorUsuario = async (usuario_id_api: number): Promise<number> => {
  try {
    const response = await backend.get<{ total: number }>(`/usuarios/${usuario_id_api}/publicaciones/count`);
    return response.data.total;
  } catch (error) {
    throw getBackendError(error, 'Error al acceder a los datos locales. Intenta de nuevo.');
  }
};

export const contarUsuarios = async (): Promise<number> => {
  try {
    const response = await backend.get<{ usuarios: number }>('/stats');
    return response.data.usuarios;
  } catch (error) {
    throw getBackendError(error, 'Error al acceder a los datos locales. Intenta de nuevo.');
  }
};
