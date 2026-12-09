import type { APIRoute } from 'astro';
import { buildVCard } from '../lib/vcard';

/** Generated at build time from profile.ts → /rushd-alashqar.vcf */
export const GET: APIRoute = () =>
  new Response(buildVCard(), { headers: { 'Content-Type': 'text/vcard; charset=utf-8' } });
