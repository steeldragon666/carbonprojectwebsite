import type { APIRoute } from 'astro';
import { site, aces, nav, domains, processes } from '../data/site';

/** Plain-text summary for language models and agents, built from the same data as the pages. */
export const GET: APIRoute = () => {
  const body = `# ${site.name}

> ${site.tagline} ${site.description}

${site.legalName}, ABN ${site.abn}. ${site.location.locality}, ${site.location.stateName}, ${site.location.country}.
Contact: ${site.email}. ${site.responseTime}

## ${aces.name}: ${aces.fullName}

- ACES Design: computational engineering platform. Generates geometry from physics, simulates it and signs results off with validated solvers. Domains: ${domains.join(', ')}.
- ACES Make: advanced manufacturing. ${processes.map((p) => p.title).join(', ')}. First product line: Tezzelate printed lattice façades.

## Pages

${nav.map((n) => `- [${n.label}](${site.url}${n.href})`).join('\n')}
- [Contact](${site.url}/contact/)
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
