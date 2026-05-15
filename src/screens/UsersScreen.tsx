import { FlatList, StyleSheet, View } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback } from 'react';
import { AppInput } from '../components/AppInput';
import { EmptyState } from '../components/EmptyState';
import { ErrorMessage } from '../components/ErrorMessage';
import { LoadingIndicator } from '../components/LoadingIndicator';
import { UserCard } from '../components/UserCard';
import { useUsers } from '../hooks/useUsers';
import { UsersStackParamList } from '../types';
import { COLORS } from '../utils/colors';

type Navigation = NativeStackNavigationProp<UsersStackParamList, 'UsersList'>;

export const UsersScreen = () => {
  const navigation = useNavigation<Navigation>();
  const { users, counts, loading, error, searchTerm, cargarUsuarios, buscar } = useUsers();

  useFocusEffect(
    useCallback(() => {
      cargarUsuarios();
    }, [cargarUsuarios]),
  );

  if (loading && users.length === 0) return <LoadingIndicator />;
  if (error) return <ErrorMessage message={error} onRetry={cargarUsuarios} />;

  return (
    <View style={styles.container}>
      <AppInput label="Buscar usuarios" value={searchTerm} onChangeText={buscar} placeholder="Nombre, correo o ciudad" />
      <FlatList
        contentContainerStyle={users.length ? styles.list : styles.emptyList}
        data={users}
        keyExtractor={(item) => String(item.id_api)}
        ListEmptyComponent={<EmptyState message="No hay datos disponibles" />}
        renderItem={({ item }) => (
          <UserCard
            cantidadPublicaciones={counts[item.id_api] ?? 0}
            onPress={() => navigation.navigate('UserDetail', { id_api: item.id_api })}
            usuario={item}
          />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    flex: 1,
    padding: 14,
  },
  emptyList: {
    flexGrow: 1,
  },
  list: {
    paddingBottom: 18,
  },
});
