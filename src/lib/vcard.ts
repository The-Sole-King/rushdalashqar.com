import { profile } from '../data/profile';

/** Escape text per vCard 3.0 (RFC 2426). */
const esc = (value: string) => value.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');

/**
 * Builds a vCard 3.0 file from profile.ts.
 * 3.0 is used (not 4.0) because it imports cleanly on both iPhone and Android.
 */
export function buildVCard(): string {
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${esc(profile.lastName)};${esc(profile.firstName)};;;`,
    `FN:${esc(profile.fullName)}`,
    `TITLE:${esc(profile.title)}`,
    `ORG:${esc(profile.organization)}`,
    `TEL;TYPE=CELL:${profile.phone}`,
    `EMAIL;TYPE=INTERNET:${profile.email}`,
    `URL:${profile.siteUrl}`,
    `X-SOCIALPROFILE;TYPE=linkedin:${profile.links.linkedin}`,
    `X-SOCIALPROFILE;TYPE=github:${profile.links.github}`,
    `NOTE:${esc(`Portfolio: ${profile.siteUrl} · LinkedIn: ${profile.links.linkedin} · GitHub: ${profile.links.github}`)}`,
    'END:VCARD',
  ];
  return lines.join('\r\n') + '\r\n';
}
