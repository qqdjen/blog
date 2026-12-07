export default {
  async fetch(request, env) {
    const { method } = request;
    if (method !== 'GET' && method !== 'HEAD') {
      return new Response(null, {
        status: 405,
        headers: { Allow: 'GET, HEAD' },
      });
    }

    let key;
    try {
      key = decodeURIComponent(new URL(request.url).pathname.slice(1));
    } catch {
      return new Response(null, { status: 400 });
    }

    if (!/^[^/\\]+\.(pdf|epub)$/i.test(key)) {
      return new Response(null, { status: 404 });
    }

    const object = method === 'HEAD' ? await env.EBOOKS.head(key) : await env.EBOOKS.get(key);
    if (!object) return new Response(null, { status: 404 });

    const contentType = key.toLowerCase().endsWith('.pdf') ? 'application/pdf' : 'application/epub+zip';

    return new Response(method === 'HEAD' ? null : object.body, {
      headers: {
        'Content-Type': contentType,
        'Content-Disposition': 'attachment',
      },
    });
  },
};
