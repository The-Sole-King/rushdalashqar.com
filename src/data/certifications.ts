/** Certifications & badges. Add `url` with your Credly/verification link when you have it. */
export interface Certification {
  name: string;
  issuer: string;
  year: string;
  description?: string;
  url?: string;
}

export const certifications: Certification[] = [
  {
    name: 'IBM Z Xplore — Concepts',
    issuer: 'IBM',
    year: '2026',
    description: 'Hands-on IBM Z mainframe fundamentals.',
    url: 'https://www.credly.com/badges/d49f48ac-df8f-4121-ae9b-6b53d7c04685/public_url',
  },
  {
    name: 'IBM Z Xplore — Advanced',
    issuer: 'IBM',
    year: '2026',
    description: 'Advanced IBM Z mainframe challenges.',
    url: 'https://www.credly.com/badges/c2ac791c-52bd-43a0-b807-06f1580869ef/public_url',
  },
];
