const robotsContent = `User-agent: *
Allow: /

Sitemap: https://www.utshob.xyz/sitemap.xml
`;

export async function loader({ request }) {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
        return new Response('Method Not Allowed', {
            status: 405,
            headers: {
                Allow: 'GET, HEAD',
            },
        });
    }

    return new Response(
        request.method === 'HEAD' ? null : robotsContent,
        {
            status: 200,
            headers: {
                'Content-Type': 'text/plain; charset=utf-8',
                'Cache-Control': 'public, max-age=3600',
                'X-Content-Type-Options': 'nosniff',
            },
        }
    );
}