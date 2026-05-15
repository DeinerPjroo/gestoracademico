import { useCallback, useEffect, useState } from 'react';
import { contarPublicaciones, obtenerFechaUltimaSincronizacion } from '../repositories/publicationRepository';
import { contarUsuarios } from '../repositories/userRepository';
import { sincronizarDatos } from '../services/syncService';

export const useSync = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [lastSync, setLastSync] = useState<string | null>(null);
  const [totalUsuarios, setTotalUsuarios] = useState(0);
  const [totalPublicaciones, setTotalPublicaciones] = useState(0);

  const cargarResumen = useCallback(async () => {
    try {
      setError(null);
      const [usuarios, publicaciones, fecha] = await Promise.all([
        contarUsuarios(),
        contarPublicaciones(),
        obtenerFechaUltimaSincronizacion(),
      ]);
      setTotalUsuarios(usuarios);
      setTotalPublicaciones(publicaciones);
      setLastSync(fecha);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al acceder a los datos locales. Intenta de nuevo.');
    }
  }, []);

  const ejecutarSincronizacion = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      setSuccess(false);
      const resultado = await sincronizarDatos();
      setSuccess(true);
      await cargarResumen();
      return resultado;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'No se pudo completar la sincronización.';
      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  }, [cargarResumen]);

  useEffect(() => {
    cargarResumen();
  }, [cargarResumen]);

  return {
    loading,
    error,
    success,
    lastSync,
    totalUsuarios,
    totalPublicaciones,
    cargarResumen,
    ejecutarSincronizacion,
  };
};
