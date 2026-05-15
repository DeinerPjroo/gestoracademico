import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { COLORS } from '../utils/colors';

interface Props extends Pick<TextInputProps, 'placeholder' | 'multiline' | 'numberOfLines' | 'keyboardType'> {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  error?: string | null;
}

export const AppInput = ({ label, value, onChangeText, error, placeholder, multiline, numberOfLines, keyboardType }: Props) => (
  <View style={styles.container}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      keyboardType={keyboardType}
      multiline={multiline}
      numberOfLines={numberOfLines}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={COLORS.textLight}
      style={[styles.input, multiline && styles.multiline, error && styles.inputError]}
      textAlignVertical={multiline ? 'top' : 'center'}
      value={value}
    />
    {!!error && <Text style={styles.error}>{error}</Text>}
  </View>
);

const styles = StyleSheet.create({
  container: {
    gap: 6,
    marginBottom: 14,
  },
  error: {
    color: COLORS.error,
    fontSize: 13,
  },
  input: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderRadius: 8,
    borderWidth: 1,
    color: COLORS.text,
    fontSize: 16,
    minHeight: 48,
    paddingHorizontal: 14,
  },
  inputError: {
    borderColor: COLORS.error,
  },
  label: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '700',
  },
  multiline: {
    minHeight: 130,
    paddingTop: 12,
  },
});
