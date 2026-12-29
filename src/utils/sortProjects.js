/**
 * Mengurutkan daftar project berdasarkan field `order` (ascending),
 * lalu fallback ke `id` (ascending) jika `order` sama atau belum tersedia.
 */
export function sortProjects(list) {
  if (!Array.isArray(list)) return [];
  return [...list].sort((a, b) => {
    const aOrder =
      typeof a?.order === "number" ? a.order : Number.MAX_SAFE_INTEGER;
    const bOrder =
      typeof b?.order === "number" ? b.order : Number.MAX_SAFE_INTEGER;
    if (aOrder !== bOrder) return aOrder - bOrder;
    return (a?.id ?? 0) - (b?.id ?? 0);
  });
}
