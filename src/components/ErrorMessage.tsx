import { StyleSheet, Text, View } from 'react-native';
import { AppButton } from './AppButton';
import { COLORS } from '../utils/colors';

interface Props {
  message: string;
  onRetry?: () => void;
}

export const ErrorMessage = ({ message, onRetry }: Props) => (
  <View style={styles.container}>
    <Text style={styles.title}>Ocurrió un error</Text>
    <Text style={styles.message}>{message}</Text>
    {onRetry && <AppButton title="Reintentar" onPress={onRetry} />}
  </View>
);

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
    gap: 14,
    justifyContent: 'center',
    padding: 24,
  },
  message: {
    color: COLORS.text,
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
  },
  title: {
    color: COLORS.error,
    fontSize: 18,
    fontWeight: '800',
  },
});
