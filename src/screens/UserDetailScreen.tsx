import { FlatList, StyleSheet, Text, View } from 'react-native';
import { RouteProp, useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback, useState } from 'react';
import { AppButton } from '../components/AppButton';
import { EmptyState } from '../components/EmptyState';
import { ErrorMessage } from '../components/ErrorMessage';
import { LoadingIndicator } from '../components/LoadingIndicator';
import { PublicationCard } from '../components/PublicationCard';
import { obtenerPublicacionesPorUsuario } from '../repositories/publicationRepository';
import { obtenerUsuarioPorIdApi } from '../repositories/userRepository';
import { Publicacion, Usuario, UsersStackParamList } from '../types';
import { COLORS } from '../utils/colors';
import { formatearFecha } from '../utils/dateUtils';

type Route = RouteProp<UsersStackParamList, 'UserDetail'>;
type UsersNavigation = NativeStackNavigationProp<UsersStackParamList, 'UserDetail'>;

export const UserDetailScreen = () => {
  const route = useRoute<Route>();
  const navigation = useNavigation<UsersNavigation>();
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [publicaciones, setPublicaciones] = useState<Publicacion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const cargar = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [user, pubs] = await Promise.all([
        obtenerUsuarioPorIdApi(route.params.id_api),
        obtenerPublicacionesPorUsuario(route.params.id_api),
      ]);
      setUsuario(user);
      setPublicaciones(pubs);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al acceder a los datos locales. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  }, [route.params.id_api]);

  useFocusEffect(
    useCallback(() => {
      cargar();
    }, [cargar]),
  );

  if (loading) return <LoadingIndicator />;
  if (error) return <ErrorMessage message={error} onRetry={cargar} />;
  if (!usuario) return <EmptyState message="No hay datos disponibles" />;

  return (
    <FlatList
      contentContainerStyle={styles.container}
      data={publicaciones}
      keyExtractor={(item) => String(item.id)}
      ListEmptyComponent={<EmptyState message="No hay datos disponibles" />}
      ListHeaderComponent={
        <View>
          <View style={styles.panel}>
            <Text style={styles.name}>{usuario.nombre}</Text>
            <Text style={styles.text}>Usuario: {usuario.usuario}</Text>
            <Text style={styles.text}>Correo: {usuario.correo}</Text>
            <Text style={styles.text}>Teléfono: {usuario.telefono || 'No registrado'}</Text>
            <Text style={styles.text}>Ciudad: {usuario.ciudad || 'No registrada'}</Text>
            <Text style={styles.text}>Empresa: {usuario.empresa || 'No registrada'}</Text>
            <Text style={styles.date}>Sincronizado: {formatearFecha(usuario.fecha_sincronizacion)}</Text>
          </View>
          <AppButton
            title="Ver todas las publicaciones"
            onPress={() =>
              (navigation.getParent() as any)?.navigate('Publicaciones', {
                screen: 'PublicationsList',
                params: { usuario_id_api: usuario.id_api },
              })
            }
          />
          <Text style={styles.sectionTitle}>Publicaciones del usuario</Text>
        </View>
      }
      renderItem={({ item }) => (
        <PublicationCard
          nombreUsuario={usuario.nombre}
          onPress={() =>
            (navigation.getParent() as any)?.navigate('Publicaciones', {
              screen: 'PublicationDetail',
              params: { id: item.id },
            })
          }
          publicacion={item}
        />
      )}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    flexGrow: 1,
    padding: 14,
  },
  date: {
    color: COLORS.textLight,
    fontSize: 13,
    marginTop: 10,
  },
  name: {
    color: COLORS.primary,
    fontSize: 24,
    fontWeight: '900',
    marginBottom: 8,
  },
  panel: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 14,
    padding: 16,
  },
  sectionTitle: {
    color: COLORS.primary,
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 10,
    marginTop: 18,
  },
  text: {
    color: COLORS.text,
    fontSize: 15,
    lineHeight: 23,
  },
});
