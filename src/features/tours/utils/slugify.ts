export function generateSlug(id: number, name: string): string {
  const slug = name
    .trim()
    .replace(/[^\p{L}\p{N}\s_-]/gu, "") // Strip punctuation before collapsing separators
    .replace(/[\s_-]+/g, "-") // Collapse spaces, underscores, and hyphens into single hyphens
    .replace(/^-+|-+$/g, "") // Trim leading/trailing hyphens
    .toLowerCase();

  return `${id}-${slug}`;
}

export const generateTripSlug = generateSlug;

export function extractIdFromSlug(slug?: string): number | null {
  if (!slug) return null;
  const match = slug.match(/^(\d+)(?:-|$)/);
  return match ? parseInt(match[1], 10) : null;
}
