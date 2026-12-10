// Connexion à « Mes demandes » : mot de passe vérifié par Supabase, puis cookie signé valable une journée de travail.
import { createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { supabase } from './supabase';

const COOKIE = 'ellipse-session';
const DURATION_S = 12 * 60 * 60;

/** Seules ces adresses accèdent aux demandes, même si un autre compte existe dans Supabase. */
const isAllowed = (email: string) =>
  (process.env.CRM_ALLOWED_EMAILS ?? '')
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .includes(email);

const sign = (payload: string) => createHmac('sha256', `session:${process.env.SUPABASE_SECRET_KEY}`).update(payload).digest('base64url');

export async function login(email: string, password: string): Promise<boolean> {
  const address = email.trim().toLowerCase();
  if (!isAllowed(address) || !password) return false;
  const response = await supabase('/auth/v1/token?grant_type=password', { method: 'POST', body: JSON.stringify({ email: address, password }) });
  if (!response.ok) return false;
  const payload = Buffer.from(JSON.stringify({ email: address, exp: Date.now() + DURATION_S * 1000 })).toString('base64url');
  (await cookies()).set(COOKIE, `${payload}.${sign(payload)}`, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/mes-demandes', maxAge: DURATION_S });
  return true;
}

export async function currentUser(): Promise<string | null> {
  if (!process.env.SUPABASE_SECRET_KEY) return null;
  const [payload, signature] = ((await cookies()).get(COOKIE)?.value ?? '').split('.');
  if (!payload || !signature) return null;
  const expected = Buffer.from(sign(payload));
  const received = Buffer.from(signature);
  if (expected.length !== received.length || !timingSafeEqual(expected, received)) return null;
  const { email, exp } = JSON.parse(Buffer.from(payload, 'base64url').toString()) as { email: string; exp: number };
  return exp > Date.now() && isAllowed(email) ? email : null;
}

export async function logout(): Promise<void> {
  (await cookies()).set(COOKIE, '', { path: '/mes-demandes', maxAge: 0 });
}
