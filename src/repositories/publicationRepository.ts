import { backend, getBackendError } from '../services/backendService';
import { EstadoPublicacion, Publicacion } from '../types';

export const insertarPublicacion = async (pub: Omit<Publicacion, 'id'>): Promise<void> => {
  try {
    await backend.post('/publicaciones', pub);
  } catch (error) {
    throw getBackendError(error, 'Error al acceder a los datos locales. Intenta de nuevo.');
  }
};

export const obtenerTodasLasPublicaciones = async (): Promise<Publicacion[]> => {
  try {
    const response = await backend.get<Publicacion[]>('/publicaciones');
    return response.data;
  } catch (error) {
    throw getBackendError(error, 'Error al acceder a los datos locales. Intenta de nuevo.');
  }
};

export const obtenerPublicacionesPorUsuario = async (usuario_id_api: number): Promise<Publicacion[]> => {
  try {
    const response = await backend.get<Publicacion[]>('/publicaciones', { params: { usuario_id_api } });
    return response.data;
  } catch (error) {
    throw getBackendError(error, 'Error al acceder a los datos locales. Intenta de nuevo.');
  }
};

export const obtenerPublicacionesPorEstado = async (estado: EstadoPublicacion): Promise<Publicacion[]> => {
  try {
    const response = await backend.get<Publicacion[]>('/publicaciones', { params: { estado } });
    return response.data;
  } catch (error) {
    throw getBackendError(error, 'Error al acceder a los datos locales. Intenta de nuevo.');
  }
};

export const obtenerPublicacionPorId = async (id: number): Promise<Publicacion | null> => {
  try {
    const response = await backend.get<Publicacion>(`/publicaciones/${id}`);
    return response.data;
  } catch (error) {
    if (typeof error === 'object' && error !== null && 'response' in error) {
      const status = (error as { response?: { status?: number } }).response?.status;
      if (status === 404) return null;
    }
    throw getBackendError(error, 'Error al acceder a los datos locales. Intenta de nuevo.');
  }
};

export const obtenerPublicacionPorIdApi = async (id_api: number): Promise<Publicacion | null> => {
  try {
    const response = await backend.get<Publicacion[]>('/publicaciones');
    return response.data.find((item) => item.id_api === id_api) ?? null;
  } catch (error) {
    throw getBackendError(error, 'Error al acceder a los datos locales. Intenta de nuevo.');
  }
};

export const actualizarPublicacion = async (id: number, datos: Partial<Publicacion>): Promise<void> => {
  try {
    await backend.put(`/publicaciones/${id}`, datos);
  } catch (error) {
    throw getBackendError(error, 'Error al acceder a los datos locales. Intenta de nuevo.');
  }
};

export const eliminarPublicacion = async (id: number): Promise<void> => {
  try {
    await backend.delete(`/publicaciones/${id}`);
  } catch (error) {
    throw getBackendError(error, 'Error al acceder a los datos locales. Intenta de nuevo.');
  }
};

export const existePublicacionConIdApi = async (id_api: number): Promise<boolean> => {
  const publicacion = await obtenerPublicacionPorIdApi(id_api);
  return publicacion !== null;
};

export const contarPublicaciones = async (): Promise<number> => {
  try {
    const response = await backend.get<{ publicaciones: number }>('/stats');
    return response.data.publicaciones;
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

export const obtenerFechaUltimaSincronizacion = async (): Promise<string | null> => {
  try {
    const response = await backend.get<{ ultimaSincronizacion: string | null }>('/stats');
    return response.data.ultimaSincronizacion;
  } catch (error) {
    throw getBackendError(error, 'Error al acceder a los datos locales. Intenta de nuevo.');
  }
};
