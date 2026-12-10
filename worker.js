const SAFE_SLUG_RE = /^[a-z0-9-]+$/i;

/**
 * @param {Request} request
 * @param {{ ASSETS: { fetch: (input: Request | string) => Promise<Response> } }} env
 * @returns {Promise<Response>}
 */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (
      (request.method === 'GET' || request.method === 'HEAD') &&
      (url.pathname === '/' || url.pathname === '/index.html')
    ) {
      const vacancy = url.searchParams.get('vacancy')?.trim();
      if (vacancy && SAFE_SLUG_RE.test(vacancy)) {
        return Response.redirect(
          `${url.origin}/${encodeURIComponent(vacancy)}/`,
          301
        );
      }

      const page = url.searchParams.get('page')?.trim();
      if (page && SAFE_SLUG_RE.test(page)) {
        return Response.redirect(
          `${url.origin}/${encodeURIComponent(page)}/`,
          301
        );
      }
    }

    return env.ASSETS.fetch(request);
  },
};
