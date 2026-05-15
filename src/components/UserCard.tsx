import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Usuario } from '../types';
import { COLORS } from '../utils/colors';

interface Props {
  usuario: Usuario;
  cantidadPublicaciones: number;
  onPress: () => void;
}

export const UserCard = ({ usuario, cantidadPublicaciones, onPress }: Props) => (
  <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
    <View style={styles.row}>
      <Text numberOfLines={1} style={styles.name}>
        {usuario.nombre}
      </Text>
      <Text style={styles.count}>{cantidadPublicaciones}</Text>
    </View>
    <Text style={styles.text}>{usuario.correo}</Text>
    <Text style={styles.text}>{usuario.ciudad}</Text>
    <Text style={styles.company}>{usuario.empresa}</Text>
    <Text style={styles.helper}>Publicaciones</Text>
  </Pressable>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 12,
    padding: 14,
  },
  company: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '700',
    marginTop: 4,
  },
  count: {
    backgroundColor: COLORS.secondary,
    borderRadius: 8,
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '800',
    minWidth: 34,
    overflow: 'hidden',
    paddingHorizontal: 8,
    paddingVertical: 4,
    textAlign: 'center',
  },
  helper: {
    alignSelf: 'flex-end',
    color: COLORS.textLight,
    fontSize: 12,
    marginTop: 4,
  },
  name: {
    color: COLORS.primary,
    flex: 1,
    fontSize: 18,
    fontWeight: '800',
  },
  pressed: {
    opacity: 0.85,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
  },
  text: {
    color: COLORS.text,
    fontSize: 14,
    marginTop: 4,
  },
});
