export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/alert' && request.method === 'POST') {
      const text = (await request.text()).slice(0, 200);
      const r = await fetch('https://ntfy.sh/gongbu-633bde5a96f89190', { method: 'POST', body: text });
      return new Response(r.ok ? 'ok' : 'fail', { status: r.status });
    }
    return env.ASSETS.fetch(request);
  }
};
