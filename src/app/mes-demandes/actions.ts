'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { currentUser, login, logout } from '@/lib/server/session';
import { STAGES, updateStage, type Stage } from '@/lib/server/supabase';

export async function signIn(form: FormData) {
  const accepted = await login(String(form.get('email') ?? ''), String(form.get('password') ?? ''));
  redirect(accepted ? '/mes-demandes' : '/mes-demandes?erreur=1');
}

export async function signOut() {
  await logout();
  redirect('/mes-demandes');
}

export async function changeStage(form: FormData) {
  // Une action serveur est appelable directement : la session est revérifiée ici.
  if (!(await currentUser())) redirect('/mes-demandes');
  const stage = String(form.get('stage'));
  if (stage in STAGES) await updateStage(String(form.get('id')), stage as Stage);
  revalidatePath('/mes-demandes');
}
