const ORDER_TAG_PREFIX = "__order:";

export function isOrderTag(tag) {
  return typeof tag === "string" && tag.startsWith(ORDER_TAG_PREFIX);
}

/**
 * Mengambil daftar tech_stack yang bersih untuk ditampilkan ke pengguna
 * (menyembunyikan tag metadata internal `__order:N`).
 */
export function getVisibleTechStack(techStack) {
  if (!Array.isArray(techStack)) return [];
  return techStack.filter((tag) => !isOrderTag(tag));
}

/**
 * Menyisipkan/memperbarui tag urutan internal `__order:N` ke dalam array tech_stack.
 */
export function withOrderTag(techStack, order) {
  const clean = getVisibleTechStack(techStack);
  const num = Number(order);
  if (!Number.isFinite(num) || num < 1) return clean;
  return [...clean, `${ORDER_TAG_PREFIX}${Math.floor(num)}`];
}

/**
 * Membaca nomor urutan project:
 * 1. Prioritaskan field `project.order` jika backend sudah menyediakannya.
 * 2. Fallback ke tag internal `__order:N` di `project.tech_stack`.
 */
export function getProjectOrder(project) {
  if (typeof project?.order === "number" && project.order > 0) {
    return project.order;
  }
  if (Array.isArray(project?.tech_stack)) {
    const tag = project.tech_stack.find(isOrderTag);
    if (tag) {
      const parsed = Number(tag.slice(ORDER_TAG_PREFIX.length));
      if (Number.isFinite(parsed) && parsed > 0) {
        return parsed;
      }
    }
  }
  return null;
}

/**
 * Mengurutkan daftar project berdasarkan urutan (1, 2, 3, ...),
 * lalu fallback ke `id` (ascending) jika urutan sama atau belum diatur.
 */
export function sortProjects(list) {
  if (!Array.isArray(list)) return [];
  return [...list].sort((a, b) => {
    const aOrder = getProjectOrder(a) ?? Number.MAX_SAFE_INTEGER;
    const bOrder = getProjectOrder(b) ?? Number.MAX_SAFE_INTEGER;
    if (aOrder !== bOrder) return aOrder - bOrder;
    return (a?.id ?? 0) - (b?.id ?? 0);
  });
}
