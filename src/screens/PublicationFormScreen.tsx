import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { RouteProp, useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Toast from 'react-native-toast-message';
import { useCallback, useState } from 'react';
import { AppButton } from '../components/AppButton';
import { AppInput } from '../components/AppInput';
import { EmptyState } from '../components/EmptyState';
import { ErrorMessage } from '../components/ErrorMessage';
import { LoadingIndicator } from '../components/LoadingIndicator';
import { usePublications } from '../hooks/usePublications';
import { obtenerPublicacionPorId } from '../repositories/publicationRepository';
import { obtenerTodosLosUsuarios } from '../repositories/userRepository';
import { EstadoPublicacion, PublicationsStackParamList, Usuario } from '../types';
import { COLORS } from '../utils/colors';
import { validarContenido, validarEstado, validarTitulo, validarUsuario } from '../utils/validators';

type Navigation = NativeStackNavigationProp<PublicationsStackParamList, 'PublicationForm'>;
type Route = RouteProp<PublicationsStackParamList, 'PublicationForm'>;

const estados: EstadoPublicacion[] = ['borrador', 'publicado', 'archivado'];

export const PublicationFormScreen = () => {
  const navigation = useNavigation<Navigation>();
  const route = useRoute<Route>();
  const editId = route.params?.id;
  const { crear, editar, eliminar } = usePublications();

  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [usuarioIdApi, setUsuarioIdApi] = useState<number | null>(null);
  const [titulo, setTitulo] = useState('');
  const [contenido, setContenido] = useState('');
  const [estado, setEstado] = useState<EstadoPublicacion>('borrador');
  const [errors, setErrors] = useState<Record<string, string | null>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const cargar = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const usuariosDb = await obtenerTodosLosUsuarios();
      setUsuarios(usuariosDb);

      if (editId) {
        const pub = await obtenerPublicacionPorId(editId);
        if (!pub) {
          setError('No se encontró la publicación seleccionada.');
          return;
        }
        setUsuarioIdApi(pub.usuario_id_api);
        setTitulo(pub.titulo);
        setContenido(pub.contenido);
        setEstado(pub.estado);
      } else {
        setUsuarioIdApi(usuariosDb[0]?.id_api ?? null);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al acceder a los datos locales. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  }, [editId]);

  useFocusEffect(
    useCallback(() => {
      cargar();
    }, [cargar]),
  );

  const validarFormulario = () => {
    const nextErrors = {
      usuario: validarUsuario(usuarioIdApi),
      titulo: validarTitulo(titulo),
      contenido: validarContenido(contenido),
      estado: validarEstado(estado),
    };
    setErrors(nextErrors);
    return Object.values(nextErrors).every((value) => value === null);
  };

  const guardar = async () => {
    if (!validarFormulario() || !usuarioIdApi) return;

    try {
      setSaving(true);
      if (editId) {
        await editar(editId, { usuario_id_api: usuarioIdApi, titulo, contenido, estado });
      } else {
        await crear({ usuario_id_api: usuarioIdApi, titulo, contenido, estado });
      }
      Toast.show({ type: 'success', text1: 'Publicación guardada correctamente' });
      navigation.goBack();
    } catch (err) {
      Alert.alert('Error', err instanceof Error ? err.message : 'No se pudo guardar la publicación.');
    } finally {
      setSaving(false);
    }
  };

  const confirmarEliminacion = () => {
    if (!editId) return;
    Alert.alert('Eliminar publicación', '¿Estás seguro de eliminar esta publicación?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: async () => {
          try {
            await eliminar(editId);
            Toast.show({ type: 'success', text1: 'Publicación eliminada correctamente' });
            navigation.goBack();
          } catch (err) {
            Alert.alert('Error', err instanceof Error ? err.message : 'No se pudo eliminar la publicación.');
          }
        },
      },
    ]);
  };

  if (loading) return <LoadingIndicator />;
  if (error) return <ErrorMessage message={error} onRetry={cargar} />;
  if (usuarios.length === 0) return <EmptyState message="No hay datos disponibles" />;

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>{editId ? 'Editar publicación' : 'Crear publicación'}</Text>

      <Text style={styles.label}>Usuario</Text>
      <View style={styles.userList}>
        {usuarios.map((usuario) => (
          <Pressable
            key={usuario.id_api}
            onPress={() => setUsuarioIdApi(usuario.id_api)}
            style={[styles.choice, usuarioIdApi === usuario.id_api && styles.choiceActive]}
          >
            <Text style={[styles.choiceText, usuarioIdApi === usuario.id_api && styles.choiceTextActive]} numberOfLines={1}>
              {usuario.nombre}
            </Text>
          </Pressable>
        ))}
      </View>
      {!!errors.usuario && <Text style={styles.error}>{errors.usuario}</Text>}

      <AppInput error={errors.titulo} label="Título" onChangeText={setTitulo} placeholder="Título de la publicación" value={titulo} />
      <AppInput
        error={errors.contenido}
        label="Contenido"
        multiline
        numberOfLines={6}
        onChangeText={setContenido}
        placeholder="Contenido de la publicación"
        value={contenido}
      />

      <Text style={styles.label}>Estado</Text>
      <View style={styles.states}>
        {estados.map((item) => (
          <Pressable key={item} onPress={() => setEstado(item)} style={[styles.stateButton, estado === item && styles.stateActive]}>
            <Text style={[styles.stateText, estado === item && styles.stateTextActive]}>{item}</Text>
          </Pressable>
        ))}
      </View>
      {!!errors.estado && <Text style={styles.error}>{errors.estado}</Text>}

      <View style={styles.actions}>
        <AppButton title="Guardar" onPress={guardar} loading={saving} />
        {editId && <AppButton title="Eliminar" onPress={confirmarEliminacion} variant="danger" />}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  actions: {
    gap: 12,
    marginTop: 10,
  },
  choice: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderRadius: 8,
    borderWidth: 1,
    maxWidth: '100%',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  choiceActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  choiceText: {
    color: COLORS.text,
    fontWeight: '700',
  },
  choiceTextActive: {
    color: COLORS.white,
  },
  container: {
    backgroundColor: COLORS.background,
    flexGrow: 1,
    padding: 14,
  },
  error: {
    color: COLORS.error,
    fontSize: 13,
    marginBottom: 12,
  },
  label: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 8,
  },
  stateActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  stateButton: {
    borderColor: COLORS.border,
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  stateText: {
    color: COLORS.text,
    fontWeight: '800',
    textTransform: 'capitalize',
  },
  stateTextActive: {
    color: COLORS.white,
  },
  states: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  title: {
    color: COLORS.primary,
    fontSize: 24,
    fontWeight: '900',
    marginBottom: 16,
  },
  userList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 8,
  },
});
