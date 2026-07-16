export const PDF_VIRTUALIZATION_THRESHOLD = 50;

export function resolvePdfRenderWindow(input: {
  totalPages: number;
  currentPage: number;
  radius?: number;
}) {
  const totalPages = Math.max(0, Math.floor(input.totalPages));
  const currentPage = Math.max(1, Math.min(Math.floor(input.currentPage), Math.max(1, totalPages)));
  const radius = Math.max(1, Math.floor(input.radius ?? 3));
  const virtualized = totalPages > PDF_VIRTUALIZATION_THRESHOLD;

  if (!virtualized) {
    return { virtualized, startPage: 1, endPage: totalPages };
  }

  return {
    virtualized,
    startPage: Math.max(1, currentPage - radius),
    endPage: Math.min(totalPages, currentPage + radius),
  };
}
