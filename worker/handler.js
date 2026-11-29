export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === '/' && request.method === 'GET') {
      return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    }
    const id = '[a-f0-9-]{36}';
    const match = pathname.match(new RegExp('^/api/clicks/(' + id + ')(?:/(' + id + '))?$'));
    if (!match) return new Response(null, { status: 404 });
    const [, profile, link] = match;
    try {
      if (request.method === 'POST' && link) {
        await env.DB.prepare(
          'INSERT INTO link_clicks (profile_id, link_id, clicks) VALUES (?, ?, 1) ON CONFLICT (profile_id, link_id) DO UPDATE SET clicks = clicks + 1'
        ).bind(profile, link).run();
        return new Response(null, { status: 204 });
      }
      if (request.method === 'GET' && !link) {
        const { results } = await env.DB.prepare(
          'SELECT link_id, clicks FROM link_clicks WHERE profile_id = ?'
        ).bind(profile).all();
        return Response.json(Object.fromEntries(results.map(row => [row.link_id, row.clicks])), {
          headers: { 'Cache-Control': 'no-store' }
        });
      }
      return new Response(null, { status: 405 });
    } catch {
      return new Response('Analytics temporarily unavailable', { status: 503 });
    }
  }
};
