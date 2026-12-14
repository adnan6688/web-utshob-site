import { index, layout, route } from '@react-router/dev/routes';

import {
    appLayout,
    homeRoutes,
} from './config/routeDefinitions';

const createRoutes = (routes) =>
    routes.map(({ path, file, id }) =>
        path === null
            ? index(file, { id })
            : route(path, file, { id })
    );

export default [
    route('sitemap.xml', './sitemap.js'),
    route('robots.txt', './robots.js'),

    layout(appLayout, [
        ...createRoutes(homeRoutes),
    ]),

    route('*', './Components/Error/NotFound.jsx'),
];