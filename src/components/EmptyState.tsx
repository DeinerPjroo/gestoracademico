import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../utils/colors';

interface Props {
  message: string;
  icon?: string;
}

export const EmptyState = ({ message, icon = 'Sin datos' }: Props) => (
  <View style={styles.container}>
    <Text style={styles.icon}>{icon}</Text>
    <Text style={styles.message}>{message}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  icon: {
    color: COLORS.textLight,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
  },
  message: {
    color: COLORS.textLight,
    fontSize: 16,
    textAlign: 'center',
  },
});
