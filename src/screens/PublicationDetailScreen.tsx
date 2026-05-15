import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { RouteProp, useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback, useState } from 'react';
import { AppButton } from '../components/AppButton';
import { EmptyState } from '../components/EmptyState';
import { ErrorMessage } from '../components/ErrorMessage';
import { LoadingIndicator } from '../components/LoadingIndicator';
import { obtenerPublicacionPorId } from '../repositories/publicationRepository';
import { obtenerUsuarioPorIdApi } from '../repositories/userRepository';
import { PublicationsStackParamList, Publicacion, Usuario } from '../types';
import { COLORS } from '../utils/colors';
import { formatearFecha } from '../utils/dateUtils';

type Navigation = NativeStackNavigationProp<PublicationsStackParamList, 'PublicationDetail'>;
type Route = RouteProp<PublicationsStackParamList, 'PublicationDetail'>;

export const PublicationDetailScreen = () => {
  const navigation = useNavigation<Navigation>();
  const route = useRoute<Route>();
  const [publicacion, setPublicacion] = useState<Publicacion | null>(null);
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const cargar = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const pub = await obtenerPublicacionPorId(route.params.id);
      setPublicacion(pub);
      setUsuario(pub ? await obtenerUsuarioPorIdApi(pub.usuario_id_api) : null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al acceder a los datos locales. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  }, [route.params.id]);

  useFocusEffect(
    useCallback(() => {
      cargar();
    }, [cargar]),
  );

  if (loading) return <LoadingIndicator />;
  if (error) return <ErrorMessage message={error} onRetry={cargar} />;
  if (!publicacion) return <EmptyState message="No hay datos disponibles" />;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.panel}>
        <View style={styles.header}>
          <Text style={styles.title}>{publicacion.titulo}</Text>
          <Text style={styles.badge}>{publicacion.estado}</Text>
        </View>
        <Text style={styles.content}>{publicacion.contenido}</Text>
        <Text style={styles.date}>Creación: {formatearFecha(publicacion.fecha_creacion_local)}</Text>
        <Text style={styles.date}>Actualización: {formatearFecha(publicacion.fecha_actualizacion_local)}</Text>
      </View>

      <View style={styles.panel}>
        <Text style={styles.sectionTitle}>Autor</Text>
        {usuario ? (
          <>
            <Text style={styles.text}>{usuario.nombre}</Text>
            <Text style={styles.text}>{usuario.correo}</Text>
            <Text style={styles.text}>{usuario.ciudad}</Text>
            <Text style={styles.text}>{usuario.empresa}</Text>
          </>
        ) : (
          <Text style={styles.text}>Usuario no encontrado</Text>
        )}
      </View>

      <AppButton title="Editar" onPress={() => navigation.navigate('PublicationForm', { id: publicacion.id })} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.success,
    borderRadius: 8,
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '800',
    overflow: 'hidden',
    paddingHorizontal: 10,
    paddingVertical: 6,
    textTransform: 'capitalize',
  },
  container: {
    backgroundColor: COLORS.background,
    flexGrow: 1,
    gap: 14,
    padding: 14,
  },
  content: {
    color: COLORS.text,
    fontSize: 16,
    lineHeight: 24,
    marginTop: 14,
  },
  date: {
    color: COLORS.textLight,
    fontSize: 13,
    marginTop: 10,
  },
  header: {
    gap: 10,
  },
  panel: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderRadius: 8,
    borderWidth: 1,
    padding: 16,
  },
  sectionTitle: {
    color: COLORS.primary,
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 8,
  },
  text: {
    color: COLORS.text,
    fontSize: 15,
    lineHeight: 23,
  },
  title: {
    color: COLORS.primary,
    fontSize: 24,
    fontWeight: '900',
    lineHeight: 30,
  },
});
