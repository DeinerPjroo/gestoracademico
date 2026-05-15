import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { RouteProp, useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback, useMemo, useState } from 'react';
import { EmptyState } from '../components/EmptyState';
import { ErrorMessage } from '../components/ErrorMessage';
import { LoadingIndicator } from '../components/LoadingIndicator';
import { PublicationCard } from '../components/PublicationCard';
import { usePublications } from '../hooks/usePublications';
import { obtenerTodosLosUsuarios } from '../repositories/userRepository';
import { EstadoPublicacion, PublicationsStackParamList, Usuario } from '../types';
import { COLORS } from '../utils/colors';

type Navigation = NativeStackNavigationProp<PublicationsStackParamList, 'PublicationsList'>;
type Route = RouteProp<PublicationsStackParamList, 'PublicationsList'>;

type Filter = 'todos' | EstadoPublicacion;
const filtros: Filter[] = ['todos', 'borrador', 'publicado', 'archivado'];

export const PublicationsScreen = () => {
  const navigation = useNavigation<Navigation>();
  const route = useRoute<Route>();
  const usuarioIdApi = route.params?.usuario_id_api;
  const { publications, loading, error, cargarPublicaciones, filtrarPorUsuario } = usePublications();
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [filter, setFilter] = useState<Filter>('todos');

  const cargar = useCallback(async () => {
    const usuariosDb = await obtenerTodosLosUsuarios();
    setUsuarios(usuariosDb);
    if (usuarioIdApi) {
      await filtrarPorUsuario(usuarioIdApi);
    } else {
      await cargarPublicaciones();
    }
  }, [cargarPublicaciones, filtrarPorUsuario, usuarioIdApi]);

  useFocusEffect(
    useCallback(() => {
      cargar();
    }, [cargar]),
  );

  const nombres = useMemo(() => Object.fromEntries(usuarios.map((u) => [u.id_api, u.nombre])), [usuarios]);
  const data = filter === 'todos' ? publications : publications.filter((pub) => pub.estado === filter);

  if (loading && publications.length === 0) return <LoadingIndicator />;
  if (error) return <ErrorMessage message={error} onRetry={cargar} />;

  return (
    <View style={styles.container}>
      <FlatList
        contentContainerStyle={data.length ? styles.list : styles.emptyList}
        data={data}
        keyExtractor={(item) => String(item.id)}
        ListEmptyComponent={<EmptyState message="No hay datos disponibles" />}
        ListHeaderComponent={
          <View>
            {usuarioIdApi && <Text style={styles.context}>Mostrando publicaciones de {nombres[usuarioIdApi] ?? 'usuario'}</Text>}
            <View style={styles.filters}>
              {filtros.map((item) => (
                <Pressable
                  key={item}
                  onPress={() => setFilter(item)}
                  style={[styles.filterButton, filter === item && styles.filterActive]}
                >
                  <Text style={[styles.filterText, filter === item && styles.filterTextActive]}>{item}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <PublicationCard
            nombreUsuario={nombres[item.usuario_id_api] ?? 'Usuario no encontrado'}
            onPress={() => navigation.navigate('PublicationDetail', { id: item.id })}
            publicacion={item}
          />
        )}
      />
      <Pressable onPress={() => navigation.navigate('PublicationForm')} style={({ pressed }) => [styles.fab, pressed && styles.pressed]}>
        <Text style={styles.fabText}>+</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    flex: 1,
    padding: 14,
  },
  context: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 10,
  },
  emptyList: {
    flexGrow: 1,
  },
  fab: {
    alignItems: 'center',
    backgroundColor: COLORS.secondary,
    borderRadius: 8,
    bottom: 22,
    height: 58,
    justifyContent: 'center',
    position: 'absolute',
    right: 22,
    width: 58,
  },
  fabText: {
    color: COLORS.white,
    fontSize: 34,
    fontWeight: '600',
    lineHeight: 36,
  },
  filterActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterButton: {
    borderColor: COLORS.border,
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  filterText: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  filterTextActive: {
    color: COLORS.white,
  },
  filters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  list: {
    paddingBottom: 94,
  },
  pressed: {
    opacity: 0.85,
  },
});
