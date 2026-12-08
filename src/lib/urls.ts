/**
 * Returns true when an optional URL string is non-empty and safe to render as a link.
 */
export function hasValidUrl(url?: string | null): url is string {
  return Boolean(url && url.trim().length > 0);
}

/**
 * Converts a Google Drive `/view` share URL into a direct download link,
 * or returns local/other URLs unchanged.
 */
export function getResumeDownloadUrl(rawUrl: string): string {
  const driveMatch = rawUrl.match(/drive\.google\.com\/file\/d\/([^/]+)/i);
  if (driveMatch && driveMatch[1]) {
    return `https://drive.google.com/uc?export=download&id=${driveMatch[1]}`;
  }
  return rawUrl;
}
