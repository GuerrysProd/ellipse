// E-mail au cabinet à chaque demande, par sa propre messagerie (SMTP). Côté serveur uniquement.
import nodemailer from 'nodemailer';
import type { LeadRequest } from '@/lib/leads';
import { absoluteUrl } from '@/lib/schema';
import { details, KINDS } from './describe';

export const isMailConfigured = () => Boolean(process.env.SMTP_HOST && process.env.LEAD_NOTIFY_TO);

export async function notifyCabinet(lead: Pick<LeadRequest, 'kind' | 'fields' | 'context' | 'source'>): Promise<void> {
  const port = Number(process.env.SMTP_PORT || 465);
  const user = process.env.SMTP_USER;
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: user ? { user, pass: process.env.SMTP_PASSWORD } : undefined,
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 8000,
  });
  const { fields } = lead;
  const lines: [string, string][] = [
    ['Nom', `${fields.prenom} ${fields.nom}`],
    ['Téléphone', fields.telephone],
    ...(fields.email ? [['E-mail', fields.email] as [string, string]] : []),
    ...details(fields, lead.context),
    ['Page', lead.source],
  ];
  await transport.sendMail({
    from: { name: 'Site Ellipse Solutions', address: user || process.env.LEAD_NOTIFY_TO! },
    to: process.env.LEAD_NOTIFY_TO,
    replyTo: fields.email || undefined,
    subject: `${KINDS[lead.kind]} : ${fields.prenom} ${fields.nom}`.replace(/[\r\n]+/g, ' '),
    text: `${lines.map(([label, value]) => `${label} : ${value}`).join('\n')}\n\nToutes les demandes : ${process.env.CRM_URL || absoluteUrl('/mes-demandes')}`,
  });
}
