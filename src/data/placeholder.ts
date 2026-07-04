/**
 * Digital-Brutalism placeholder convention (spec §1b):
 * black background, neon-green text, matching the site's palette
 * instead of a generic gray/white default.
 */
export function placeholder(width: number, height: number, label: string): string {
  const text = encodeURIComponent(label);
  return `https://placehold.co/${width}x${height}/000000/39FF14?text=${text}`;
}
