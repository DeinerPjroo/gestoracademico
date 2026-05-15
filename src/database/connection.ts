import * as SQLite from 'expo-sqlite';
import { Platform } from 'react-native';
import { Publicacion, Usuario } from '../types';

let db: SQLite.SQLiteDatabase | null = null;

type Store = {
  usuarios: Usuario[];
  publicaciones: Publicacion[];
};

const STORAGE_KEY = 'gestor_academico_web_db';

const emptyStore = (): Store => ({ usuarios: [], publicaciones: [] });

const getWebStore = (): Store => {
  if (typeof localStorage === 'undefined') return emptyStore();

  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return emptyStore();

  try {
    return JSON.parse(raw) as Store;
  } catch {
    return emptyStore();
  }
};

const saveWebStore = (store: Store) => {
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  }
};

const nextId = (items: { id: number }[]) => items.reduce((max, item) => Math.max(max, item.id), 0) + 1;

const like = (value: string | null | undefined, term: string) => (value ?? '').toLowerCase().includes(term.toLowerCase());

const createWebDatabase = () => ({
  execAsync: async () => undefined,
  runAsync: async (sql: string, params: unknown[] = []) => {
    const store = getWebStore();
    const normalized = sql.toLowerCase();

    if (normalized.includes('insert or replace into usuarios_api')) {
      const [idApi, nombre, usuario, correo, telefono, ciudad, empresa, fecha] = params;
      const index = store.usuarios.findIndex((item) => item.id_api === Number(idApi));
      const currentId = index >= 0 ? store.usuarios[index].id : nextId(store.usuarios);
      const nextUsuario: Usuario = {
        id: currentId,
        id_api: Number(idApi),
        nombre: String(nombre),
        usuario: String(usuario),
        correo: String(correo),
        telefono: String(telefono ?? ''),
        ciudad: String(ciudad ?? ''),
        empresa: String(empresa ?? ''),
        fecha_sincronizacion: String(fecha),
      };

      if (index >= 0) store.usuarios[index] = nextUsuario;
      else store.usuarios.push(nextUsuario);
    }

    if (normalized.includes('insert into publicaciones_api')) {
      const [idApi, usuarioIdApi, titulo, contenido, estado, fechaCreacion, fechaActualizacion] = params;
      store.publicaciones.push({
        id: nextId(store.publicaciones),
        id_api: Number(idApi),
        usuario_id_api: Number(usuarioIdApi),
        titulo: String(titulo),
        contenido: String(contenido),
        estado: estado as Publicacion['estado'],
        fecha_creacion_local: String(fechaCreacion),
        fecha_actualizacion_local: String(fechaActualizacion),
      });
    }

    if (normalized.includes('update publicaciones_api')) {
      const [idApi, usuarioIdApi, titulo, contenido, estado, fechaCreacion, fechaActualizacion, id] = params;
      const index = store.publicaciones.findIndex((item) => item.id === Number(id));
      if (index >= 0) {
        store.publicaciones[index] = {
          id: Number(id),
          id_api: Number(idApi),
          usuario_id_api: Number(usuarioIdApi),
          titulo: String(titulo),
          contenido: String(contenido),
          estado: estado as Publicacion['estado'],
          fecha_creacion_local: String(fechaCreacion),
          fecha_actualizacion_local: String(fechaActualizacion),
        };
      }
    }

    if (normalized.includes('delete from publicaciones_api')) {
      const [id] = params;
      store.publicaciones = store.publicaciones.filter((item) => item.id !== Number(id));
    }

    saveWebStore(store);
    return { changes: 1, lastInsertRowId: 0 };
  },
  getAllAsync: async <T>(sql: string, params: unknown[] = []): Promise<T[]> => {
    const store = getWebStore();
    const normalized = sql.toLowerCase();

    if (normalized.includes('from usuarios_api')) {
      if (normalized.includes('where nombre like')) {
        const term = String(params[0] ?? '').replace(/%/g, '');
        return store.usuarios
          .filter((item) => like(item.nombre, term) || like(item.correo, term) || like(item.ciudad, term))
          .sort((a, b) => a.nombre.localeCompare(b.nombre)) as T[];
      }
      return [...store.usuarios].sort((a, b) => a.nombre.localeCompare(b.nombre)) as T[];
    }

    if (normalized.includes('from publicaciones_api')) {
      let data = [...store.publicaciones];
      if (normalized.includes('where usuario_id_api =')) {
        data = data.filter((item) => item.usuario_id_api === Number(params[0]));
      }
      if (normalized.includes('where estado =')) {
        data = data.filter((item) => item.estado === params[0]);
      }
      return data.sort((a, b) => b.fecha_actualizacion_local.localeCompare(a.fecha_actualizacion_local)) as T[];
    }

    return [];
  },
  getFirstAsync: async <T>(sql: string, params: unknown[] = []): Promise<T | null> => {
    const store = getWebStore();
    const normalized = sql.toLowerCase();

    if (normalized.includes('select id_api from usuarios_api')) {
      return (store.usuarios.find((item) => item.id_api === Number(params[0])) ?? null) as T | null;
    }

    if (normalized.includes('from usuarios_api where id_api')) {
      return (store.usuarios.find((item) => item.id_api === Number(params[0])) ?? null) as T | null;
    }

    if (normalized.includes('count(*) as total from publicaciones_api where usuario_id_api')) {
      return { total: store.publicaciones.filter((item) => item.usuario_id_api === Number(params[0])).length } as T;
    }

    if (normalized.includes('count(*) as total from publicaciones_api where id_api')) {
      return { total: store.publicaciones.filter((item) => item.id_api === Number(params[0])).length } as T;
    }

    if (normalized.includes('count(*) as total from publicaciones_api')) {
      return { total: store.publicaciones.length } as T;
    }

    if (normalized.includes('count(*) as total from usuarios_api')) {
      return { total: store.usuarios.length } as T;
    }

    if (normalized.includes('max(fecha_sincronizacion)')) {
      const fecha = store.usuarios
        .map((item) => item.fecha_sincronizacion)
        .sort((a, b) => b.localeCompare(a))[0];
      return { fecha: fecha ?? null } as T;
    }

    if (normalized.includes('from publicaciones_api where id_api')) {
      return (store.publicaciones.find((item) => item.id_api === Number(params[0])) ?? null) as T | null;
    }

    if (normalized.includes('from publicaciones_api where id')) {
      return (store.publicaciones.find((item) => item.id === Number(params[0])) ?? null) as T | null;
    }

    return null;
  },
});

export const getDatabase = async (): Promise<SQLite.SQLiteDatabase> => {
  if (Platform.OS === 'web') {
    return createWebDatabase() as unknown as SQLite.SQLiteDatabase;
  }

  if (!db) {
    db = await SQLite.openDatabaseAsync('gestor_academico.db');
  }
  return db;
};
