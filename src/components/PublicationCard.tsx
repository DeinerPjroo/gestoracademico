import { Pressable, StyleSheet, Text, View } from 'react-native';
import { EstadoPublicacion, Publicacion } from '../types';
import { COLORS } from '../utils/colors';

interface Props {
  publicacion: Publicacion;
  nombreUsuario: string;
  onPress: () => void;
}

const badgeColors: Record<EstadoPublicacion, string> = {
  borrador: COLORS.textLight,
  publicado: COLORS.success,
  archivado: COLORS.secondary,
};

export const PublicationCard = ({ publicacion, nombreUsuario, onPress }: Props) => (
  <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
    <View style={styles.header}>
      <Text numberOfLines={2} style={styles.title}>
        {publicacion.titulo}
      </Text>
      <View style={[styles.badge, { backgroundColor: badgeColors[publicacion.estado] }]}>
        <Text style={styles.badgeText}>{publicacion.estado}</Text>
      </View>
    </View>
    <Text style={styles.author}>Autor: {nombreUsuario}</Text>
    <Text numberOfLines={2} style={styles.body}>
      {publicacion.contenido}
    </Text>
  </Pressable>
);

const styles = StyleSheet.create({
  author: {
    color: COLORS.textLight,
    fontSize: 14,
    marginTop: 8,
  },
  badge: {
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'capitalize',
  },
  body: {
    color: COLORS.text,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 8,
  },
  card: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 12,
    padding: 14,
  },
  header: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'space-between',
  },
  pressed: {
    opacity: 0.85,
  },
  title: {
    color: COLORS.primary,
    flex: 1,
    fontSize: 17,
    fontWeight: '800',
  },
});
