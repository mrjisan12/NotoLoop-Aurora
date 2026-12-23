export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, '') ||
  'http://127.0.0.1:8000/api/v1';

export const BACKEND_ORIGIN =
  process.env.NEXT_PUBLIC_BACKEND_ORIGIN?.replace(/\/+$/, '') ||
  API_BASE_URL.replace(/\/api\/v1$/, '');

export const API_TOKEN = process.env.NEXT_PUBLIC_API_TOKEN || '1234';

export function resolveMediaUrl(pathOrUrl: string | null | undefined): string | null {
  if (!pathOrUrl) return null;
  if (
    pathOrUrl.startsWith('http://') ||
    pathOrUrl.startsWith('https://') ||
    pathOrUrl.startsWith('data:') ||
    pathOrUrl.startsWith('blob:')
  ) {
    return pathOrUrl;
  }
  if (pathOrUrl.startsWith('/')) {
    return `${BACKEND_ORIGIN}${pathOrUrl}`;
  }
  return `${BACKEND_ORIGIN}/${pathOrUrl}`;
}

export function normalizeResourceStatus(
  status?: string | null
): 'Published' | 'Draft' | 'Unlisted' | 'In Review' | 'Rejected' {
  const raw = (status || '').trim().toLowerCase();
  if (raw === 'published') return 'Published';
  if (raw === 'in_review' || raw === 'in review') return 'In Review';
  if (raw === 'unlisted') return 'Unlisted';
  if (raw === 'rejected') return 'Rejected';
  return 'Draft';
}
