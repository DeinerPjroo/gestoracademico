import { Alert, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { useCallback } from 'react';
import { AppButton } from '../components/AppButton';
import { ErrorMessage } from '../components/ErrorMessage';
import { LoadingIndicator } from '../components/LoadingIndicator';
import { useSync } from '../hooks/useSync';
import { MainTabParamList } from '../types';
import { COLORS } from '../utils/colors';
import { formatearFecha } from '../utils/dateUtils';

type Navigation = BottomTabNavigationProp<MainTabParamList>;

export const HomeScreen = () => {
  const navigation = useNavigation<Navigation>();
  const { loading, error, lastSync, totalUsuarios, totalPublicaciones, cargarResumen, ejecutarSincronizacion } = useSync();

  useFocusEffect(
    useCallback(() => {
      cargarResumen();
    }, [cargarResumen]),
  );

  const sincronizar = async () => {
    try {
      const resultado = await ejecutarSincronizacion();
      Alert.alert('Sincronización exitosa', `${resultado.usuarios} usuarios, ${resultado.publicaciones} publicaciones`);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'No se pudo sincronizar.';
      Alert.alert('Error de sincronización', message, [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Reintentar', onPress: sincronizar },
      ]);
    }
  };

  if (loading && totalUsuarios === 0 && totalPublicaciones === 0) return <LoadingIndicator />;
  if (error && totalUsuarios === 0 && totalPublicaciones === 0) return <ErrorMessage message={error} onRetry={cargarResumen} />;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.brand}>
        <Image
          accessibilityLabel="Escudo de la Universidad de La Guajira"
          resizeMode="contain"
          source={require('../../assets/images/logo_uniguajira.png')}
          style={styles.logo}
        />
        <Text style={styles.title}>Gestor Académico de Publicaciones</Text>
        <Text style={styles.subtitle}>Universidad de La Guajira</Text>
      </View>

      <View style={styles.stats}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{totalUsuarios}</Text>
          <Text style={styles.statLabel}>Usuarios</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{totalPublicaciones}</Text>
          <Text style={styles.statLabel}>Publicaciones</Text>
        </View>
      </View>

      <View style={styles.syncBox}>
        <Text style={styles.syncLabel}>Última sincronización</Text>
        <Text style={styles.syncDate}>{lastSync ? formatearFecha(lastSync) : 'Aún no sincronizado'}</Text>
        {loading && <Text style={styles.syncing}>Sincronizando...</Text>}
        <AppButton title="Sincronizar API" onPress={sincronizar} loading={loading} />
      </View>

      <View style={styles.actions}>
        <AppButton title="Ir a Usuarios" variant="secondary" onPress={() => navigation.navigate('Usuarios')} />
        <AppButton title="Ir a Publicaciones" onPress={() => navigation.navigate('Publicaciones')} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  actions: {
    gap: 12,
    marginTop: 18,
  },
  brand: {
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 18,
    padding: 18,
  },
  container: {
    backgroundColor: COLORS.background,
    flexGrow: 1,
    padding: 18,
  },
  logo: {
    height: 150,
    marginBottom: 12,
    width: 150,
  },
  statBox: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    padding: 18,
  },
  statLabel: {
    color: COLORS.textLight,
    fontSize: 14,
    marginTop: 4,
  },
  statValue: {
    color: COLORS.primary,
    fontSize: 32,
    fontWeight: '900',
  },
  stats: {
    flexDirection: 'row',
    gap: 12,
    marginVertical: 18,
  },
  subtitle: {
    color: COLORS.textLight,
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
  },
  syncBox: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderRadius: 8,
    borderWidth: 1,
    gap: 10,
    padding: 16,
  },
  syncDate: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '800',
  },
  syncLabel: {
    color: COLORS.textLight,
    fontSize: 14,
  },
  syncing: {
    color: COLORS.secondary,
    fontWeight: '700',
  },
  title: {
    color: COLORS.primary,
    fontSize: 24,
    fontWeight: '900',
    lineHeight: 32,
    marginBottom: 8,
    textAlign: 'center',
  },
});
