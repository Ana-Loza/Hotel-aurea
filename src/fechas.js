// Convierte 'yyyy-mm-dd' a 'dd/mm/yyyy'.
export function formatearFecha(iso) {
  if (!iso) return '';
  const [año, mes, dia] = iso.split('-');
  return dia + '/' + mes + '/' + año;
}
