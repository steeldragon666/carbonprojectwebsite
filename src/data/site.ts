/**
 * Single source of truth for company facts, navigation and offers.
 * Every factual claim used on the site is listed in docs/CLAIMS-REGISTER.md
 * with its source. Do not add a number here without adding it there.
 */

export const site = {
  name: 'Carbon Project',
  legalName: 'Carbon Project Australia Pty Ltd',
  abn: '26 638 618 943',
  shortName: 'Carbon Project',
  url: 'https://carbonproject.ai',
  tagline: 'From idea to product in one step.',
  description:
    'Carbon Project designs and makes advanced hardware. ACES Design computes the part from physics and signs it off with real solvers. ACES Make builds it, in Australia.',
  founded: '2020',
  email: 'aaron@carbonproject.com.au',
  phone: '0402 069 985',
  location: {
    street: '1510 Stumpy Gully Road',
    locality: 'Moorooduc',
    region: 'Mornington Peninsula',
    state: 'VIC',
    stateName: 'Victoria',
    postcode: '3933',
    country: 'Australia',
    countryCode: 'AU',
    note: 'Visits by appointment, about an hour from Melbourne.',
  },
  responseTime: 'We reply within one business day.',
  /** Where the enquiry form posts. Set PUBLIC_FORM_ENDPOINT at build time. */
  formEndpoint: import.meta.env.PUBLIC_FORM_ENDPOINT ?? '',
} as const;

/** ACES full name in one place, so it can be changed everywhere at once. */
export const aces = {
  name: 'ACES',
  fullName: 'Advanced Computational Engineering Systems',
} as const;

export const nav = [
  { label: 'ACES Design', href: '/aces-design/' },
  { label: 'ACES Make', href: '/aces-make/' },
  { label: 'Technology', href: '/technology/' },
  { label: 'Case study', href: '/case-studies/mp-x/' },
  { label: 'Investors', href: '/investors/' },
  { label: 'Company', href: '/company/' },
] as const;

export const cta = { label: 'Start a project', href: '/contact/' } as const;

export const domains = [
  'Propulsion',
  'Heat exchange',
  'Airframes and UAVs',
  'Electric motors',
  'Electronics and RF',
  'Energy systems',
  'Defence hardware',
] as const;

export const designSteps = [
  { title: 'Generate', body: 'Geometry grown from loads, heat and flow: lattices, conformal channels and integrated features.' },
  { title: 'Simulate', body: 'Multiphysics across structures, thermal, fluids and electronics, run on our own sovereign compute.' },
  { title: 'Sign off', body: 'Every requirement, run and margin recorded in an evidence ledger, ready for review and certification.' },
  { title: 'Ready to make', body: 'Designed for its manufacturing process from the first iteration, so there is no second redesign for production.' },
] as const;

export const processes = [
  { title: 'Laser metal printing', body: 'Engine parts, heat exchangers and flight hardware. ACES models melt pools, residual stress and distortion before the build starts.' },
  { title: 'Ceramic lithography printing', body: 'High-temperature, wear and electrical parts. ACES models curing, green-body shrinkage and sintering distortion.' },
  { title: 'Robotic large-format extrusion', body: 'Big structures, moulds and façades. ACES models polymer flow, layer bonding and cooling along multi-axis paths.' },
  { title: 'Automated fibre placement', body: 'Carbon fibre airframes, pressure vessels and panels. ACES plans layup paths and fibre steering, and checks for defects.' },
  { title: 'Robotic cells', body: 'Machining, welding and assembly on the same digital thread.' },
] as const;

export const enquiryTopics = [
  'ACES Design: an engineering project',
  'ACES Design: platform access',
  'ACES Make: manufactured parts',
  'Tezzelate: lattice façades',
  'Investing in ACES Make',
  'Something else',
] as const;
