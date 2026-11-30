/** Protocol-specific prefixes and versions are appended after the configured gateway root. */
export function gatewayBaseRoot(baseUrl: string): string {
  return (baseUrl.trim() || window.location.origin).replace(/\/+$/, '').replace(/\/v1(?:beta)?$/i, '')
}
