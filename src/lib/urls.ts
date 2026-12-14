/** Local paths follow Astro's base. Absolute external URLs are left untouched. */
export function withBase(path: string) {
  const base = import.meta.env?.BASE_URL ?? '/';
  return path.startsWith('/') && !path.startsWith('//')
    ? `${base.replace(/\/$/, '')}${path}` : path;
}
