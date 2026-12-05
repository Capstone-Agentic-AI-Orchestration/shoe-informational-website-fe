/**
 * The backend this website talks to. Call it through apiFetch or apiUrl, never with a bare
 * fetch('/path'): the backend runs on its own address (VITE_API_URL in .env), on your
 * computer, in Alpha's preview and when hosted.
 */
declare const __API_URL__: string | undefined;

const configured = typeof __API_URL__ === 'string' ? __API_URL__ : '';
export const API_URL = configured.replace(/\/+$/, '');

/** The full address of a backend path, such as apiUrl('/auth/login'). */
export function apiUrl(path: string): string {
  return API_URL + (path.startsWith('/') ? path : '/' + path);
}

/** A backend response that was not successful, with its status and message. */
export class ApiError extends Error {
  constructor(readonly status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

/** Calls the backend and returns its JSON reply. A failed response throws an ApiError. */
export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body !== undefined && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
  const response = await fetch(apiUrl(path), { ...init, headers });
  const text = await response.text();
  let body: unknown = text;
  try {
    body = text ? JSON.parse(text) : undefined;
  } catch {
    // Not JSON: keep the text.
  }
  if (!response.ok) {
    const message = body && typeof body === 'object' && 'error' in body ? String((body as { error: unknown }).error) : response.statusText;
    throw new ApiError(response.status, message || 'Request failed');
  }
  return body as T;
}
