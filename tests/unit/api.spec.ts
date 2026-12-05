import { apiFetch, apiUrl } from '../../src/api';

describe('backend calls', () => {
  afterEach(() => jest.restoreAllMocks());

  it('builds every address from the configured backend', () => {
    expect(apiUrl('/health')).toMatch(/\/health$/);
    expect(apiUrl('health')).toBe(apiUrl('/health'));
  });

  it('returns JSON and reports a failed response with its status and message', async () => {
    jest.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(new Response(JSON.stringify({ status: 'ok' }), { status: 200 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ error: 'Email already used' }), { status: 409 }));
    await expect(apiFetch('/health')).resolves.toEqual({ status: 'ok' });
    await expect(apiFetch('/auth/signup', { method: 'POST', body: '{}' })).rejects.toMatchObject({ name: 'ApiError', status: 409, message: 'Email already used' });
  });
});
