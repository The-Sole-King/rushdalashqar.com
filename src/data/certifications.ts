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
  },
  {
    name: 'IBM Z Xplore — Advanced',
    issuer: 'IBM',
    year: '2026',
    description: 'Advanced IBM Z mainframe challenges.',
  },
];
