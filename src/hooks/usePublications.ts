import { useCallback, useEffect, useState } from 'react';
import {
  actualizarPublicacion,
  eliminarPublicacion,
  insertarPublicacion,
  obtenerPublicacionesPorEstado,
  obtenerPublicacionesPorUsuario,
  obtenerTodasLasPublicaciones,
} from '../repositories/publicationRepository';
import { EstadoPublicacion, Publicacion } from '../types';
import { ahora } from '../utils/dateUtils';

export const usePublications = () => {
  const [publications, setPublications] = useState<Publicacion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const run = async (action: () => Promise<void>, shouldLoad = true) => {
    try {
      if (shouldLoad) setLoading(true);
      setError(null);
      await action();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al acceder a los datos locales. Intenta de nuevo.');
    } finally {
      if (shouldLoad) setLoading(false);
    }
  };

  const cargarPublicaciones = useCallback(async () => {
    await run(async () => {
      const data = await obtenerTodasLasPublicaciones();
      setPublications(data);
    });
  }, []);

  const filtrarPorUsuario = useCallback(async (usuario_id_api: number) => {
    await run(async () => {
      const data = await obtenerPublicacionesPorUsuario(usuario_id_api);
      setPublications(data);
    });
  }, []);

  const filtrarPorEstado = useCallback(async (estado: EstadoPublicacion) => {
    await run(async () => {
      const data = await obtenerPublicacionesPorEstado(estado);
      setPublications(data);
    });
  }, []);

  const crear = useCallback(async (datos: Pick<Publicacion, 'usuario_id_api' | 'titulo' | 'contenido' | 'estado'>) => {
    const fecha = ahora();
    await insertarPublicacion({
      id_api: 0,
      usuario_id_api: datos.usuario_id_api,
      titulo: datos.titulo.trim(),
      contenido: datos.contenido.trim(),
      estado: datos.estado,
      fecha_creacion_local: fecha,
      fecha_actualizacion_local: fecha,
    });
  }, []);

  const editar = useCallback(async (id: number, datos: Partial<Publicacion>) => {
    await actualizarPublicacion(id, {
      ...datos,
      titulo: datos.titulo?.trim(),
      contenido: datos.contenido?.trim(),
    });
  }, []);

  const eliminar = useCallback(async (id: number) => {
    await eliminarPublicacion(id);
  }, []);

  useEffect(() => {
    cargarPublicaciones();
  }, [cargarPublicaciones]);

  return {
    publications,
    loading,
    error,
    cargarPublicaciones,
    filtrarPorUsuario,
    filtrarPorEstado,
    crear,
    editar,
    eliminar,
  };
};
