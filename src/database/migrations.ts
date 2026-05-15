import { Platform } from 'react-native';
import { getDatabase } from './connection';

export const runMigrations = async (): Promise<void> => {
  const db = await getDatabase();

  if (Platform.OS !== 'web') {
    await db.execAsync('PRAGMA journal_mode = WAL;');
  }

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS usuarios_api (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      id_api INTEGER UNIQUE NOT NULL,
      nombre TEXT NOT NULL,
      usuario TEXT NOT NULL,
      correo TEXT NOT NULL,
      telefono TEXT,
      ciudad TEXT,
      empresa TEXT,
      fecha_sincronizacion TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS publicaciones_api (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      id_api INTEGER,
      usuario_id_api INTEGER NOT NULL,
      titulo TEXT NOT NULL,
      contenido TEXT NOT NULL,
      estado TEXT NOT NULL DEFAULT 'borrador',
      fecha_creacion_local TEXT NOT NULL,
      fecha_actualizacion_local TEXT NOT NULL,
      FOREIGN KEY (usuario_id_api) REFERENCES usuarios_api(id_api)
    );
  `);
};
