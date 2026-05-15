export const ahora = (): string => new Date().toISOString();

export const formatearFecha = (isoString: string): string => {
  if (!isoString) return 'Sin fecha';

  const fecha = new Date(isoString);
  if (Number.isNaN(fecha.getTime())) return 'Fecha no válida';

  return new Intl.DateTimeFormat('es-CO', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(fecha);
};
