import { useCallback, useEffect, useState } from 'react';
import { buscarUsuarios, contarPublicacionesPorUsuario, obtenerTodosLosUsuarios } from '../repositories/userRepository';
import { Usuario } from '../types';

export const useUsers = () => {
  const [users, setUsers] = useState<Usuario[]>([]);
  const [counts, setCounts] = useState<Record<number, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const cargarConteos = async (usuarios: Usuario[]) => {
    const entries = await Promise.all(
      usuarios.map(async (usuario) => [usuario.id_api, await contarPublicacionesPorUsuario(usuario.id_api)] as const),
    );
    setCounts(Object.fromEntries(entries));
  };

  const cargarUsuarios = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await obtenerTodosLosUsuarios();
      setUsers(data);
      await cargarConteos(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al acceder a los datos locales. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  }, []);

  const buscar = useCallback(async (termino: string) => {
    try {
      setSearchTerm(termino);
      setLoading(true);
      setError(null);
      const data = termino.trim() ? await buscarUsuarios(termino) : await obtenerTodosLosUsuarios();
      setUsers(data);
      await cargarConteos(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al acceder a los datos locales. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    cargarUsuarios();
  }, [cargarUsuarios]);

  return { users, counts, loading, error, searchTerm, cargarUsuarios, buscar };
};
