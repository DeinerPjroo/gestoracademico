import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../utils/colors';

export const LoadingIndicator = () => (
  <View style={styles.container}>
    <ActivityIndicator color={COLORS.primary} size="large" />
    <Text style={styles.text}>Cargando...</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  text: {
    color: COLORS.textLight,
    marginTop: 12,
  },
});
