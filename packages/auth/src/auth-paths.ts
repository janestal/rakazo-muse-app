export function isBlockedAuthPath(path: string): boolean {
  return (
    path.startsWith("/organization") || path.startsWith("/api-key") || path === "/oauth2/consent"
  );
}
