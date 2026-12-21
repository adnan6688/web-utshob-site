
import { allSitemapRoutes } from './config/routeDefinitions';

const SITE_URL = 'https://utshob.xyz';

const EXCLUDED_ROUTES = [];

function escapeXml(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
}

function normalizePath(path) {
    const cleanedPath = String(path)
        .trim()
        .replace(/^\/+|\/+$/g, '');

    return cleanedPath ? `/${cleanedPath}` : '/';
}

function generateSitemap() {
    const uniqueRoutes = [
        ...new Set(allSitemapRoutes.map(normalizePath)),
    ];

    const urls = uniqueRoutes
        .filter((path) => !EXCLUDED_ROUTES.includes(path))
        .map((path) => {
            const loc = `${SITE_URL}${path}`;

            return `    <url>
        <loc>${escapeXml(loc)}</loc>
    </url>`;
        })
        .join('\n');

    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
}

export async function loader({ request }) {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
        return new Response('Method Not Allowed', {
            status: 405,
            headers: {
                Allow: 'GET, HEAD',
            },
        });
    }

    const sitemap = generateSitemap();

    return new Response(
        request.method === 'HEAD' ? null : sitemap,
        {
            status: 200,
            headers: {
                'Content-Type': 'application/xml; charset=utf-8',
                'Cache-Control': 'public, max-age=300, s-maxage=300',
                'X-Content-Type-Options': 'nosniff',
            },
        }
    );
}
