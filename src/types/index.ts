import type { NavigatorScreenParams } from '@react-navigation/native';

export interface Usuario {
  id: number;
  id_api: number;
  nombre: string;
  usuario: string;
  correo: string;
  telefono: string;
  ciudad: string;
  empresa: string;
  fecha_sincronizacion: string;
}

export interface Publicacion {
  id: number;
  id_api: number;
  usuario_id_api: number;
  titulo: string;
  contenido: string;
  estado: EstadoPublicacion;
  fecha_creacion_local: string;
  fecha_actualizacion_local: string;
}

export type EstadoPublicacion = 'borrador' | 'publicado' | 'archivado';

export interface ApiUsuario {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  address: { city: string };
  company: { name: string };
}

export interface ApiPost {
  id: number;
  userId: number;
  title: string;
  body: string;
}

export type RootStackParamList = {
  MainTabs: undefined;
};

export type UsersStackParamList = {
  UsersList: undefined;
  UserDetail: { id_api: number };
};

export type PublicationsStackParamList = {
  PublicationsList: { usuario_id_api?: number } | undefined;
  PublicationDetail: { id: number };
  PublicationForm: { id?: number } | undefined;
};

export type MainTabParamList = {
  Inicio: undefined;
  Usuarios: NavigatorScreenParams<UsersStackParamList> | undefined;
  Publicaciones: NavigatorScreenParams<PublicationsStackParamList> | undefined;
};
