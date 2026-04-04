import type { Contact } from '../types/index.js';

function escape(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/;/g, '\\;').replace(/\n/g, '\\n');
}

export function toVCard(contact: Contact): string {
  const lines: string[] = ['BEGIN:VCARD', 'VERSION:3.0'];

  const fn = [contact.first_name, contact.last_name].filter(Boolean).join(' ');
  lines.push(`FN:${escape(fn)}`);
  lines.push(`N:${escape(contact.last_name ?? '')};${escape(contact.first_name)};;;`);

  if (contact.title) lines.push(`TITLE:${escape(contact.title)}`);
  if (contact.email) lines.push(`EMAIL;TYPE=INTERNET:${escape(contact.email)}`);
  if (contact.phone) lines.push(`TEL;TYPE=VOICE:${escape(contact.phone)}`);
  if (contact.linkedin_url) lines.push(`URL:${escape(contact.linkedin_url)}`);
  if (contact.notes) lines.push(`NOTE:${escape(contact.notes)}`);

  lines.push(`REV:${new Date().toISOString()}`);
  lines.push('END:VCARD');

  return lines.join('\r\n') + '\r\n';
}
