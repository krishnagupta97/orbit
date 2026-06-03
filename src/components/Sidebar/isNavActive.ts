/** Active route check shared by desktop Sidebar and mobile nav drawer. */
export function isNavPathActive(pathname: string, path: string): boolean {
  if (path === "/") {
    return pathname === "/" || pathname === "/dashboard";
  }
  return pathname.startsWith(path);
}
