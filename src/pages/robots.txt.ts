import {path} from '../lib';
export function GET({site}){return new Response('User-agent: *\nAllow: /\nSitemap: '+new URL(path('sitemap-index.xml'),site).href+'\n')}
