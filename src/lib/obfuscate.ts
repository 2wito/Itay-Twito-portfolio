/**
 * Light obfuscation for contact details so they never appear as plain text in
 * the source, the prerendered HTML or the client bundle. Values are stored as
 * base64 of the REVERSED string and decoded only in the browser.
 *
 * Encode a new value:
 *   node -e "console.log(Buffer.from([...process.argv[1]].reverse().join('')).toString('base64'))" "mailto:you@example.com"
 */
export function reveal(encoded: string): string {
  if (typeof window === "undefined") return "";
  return [...atob(encoded)].reverse().join("");
}
