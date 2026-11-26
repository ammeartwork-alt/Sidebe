export function asset(path: string): string {
  if (!path) return "";
  return path.startsWith("/") ? path : `/${path}`;
}
