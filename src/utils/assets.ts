/**
 * Helper to ensure assets load correctly both locally and on subpath deployments like GitHub Pages (/Titineris/)
 */
export const asset = (path: string): string => {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const clean = path.startsWith('/') ? path.slice(1) : path;
  const base: string = (import.meta as any).env?.BASE_URL || './';
  return base.endsWith('/') ? `${base}${clean}` : `${base}/${clean}`;
};

