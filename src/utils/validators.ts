export const validarTitulo = (titulo: string): string | null => {
  if (!titulo.trim()) return 'El título es obligatorio';
  if (titulo.trim().length < 5) return 'El título debe tener mínimo 5 caracteres';
  return null;
};

export const validarContenido = (contenido: string): string | null => {
  if (!contenido.trim()) return 'El contenido es obligatorio';
  if (contenido.trim().length < 20) return 'El contenido debe tener mínimo 20 caracteres';
  return null;
};

export const validarUsuario = (usuario_id_api: number | null): string | null => {
  if (!usuario_id_api) return 'Debes seleccionar un usuario';
  return null;
};

export const validarEstado = (estado: string): string | null => {
  const permitidos = ['borrador', 'publicado', 'archivado'];
  if (!permitidos.includes(estado)) return 'Estado no válido';
  return null;
};
