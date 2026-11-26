'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SESSION_COOKIE, SESSION_SECONDS, checkPassword, createSession } from '../../lib/adminAuth';

const cookieOptions = {
  httpOnly: true,
  sameSite: 'strict',
  secure: process.env.NODE_ENV === 'production',
  path: '/kirmada',
};

export async function login(formData) {
  if (!checkPassword(formData.get('password'))) {
    // Password guess karna thoda dheema karne ke liye
    await new Promise((resolve) => setTimeout(resolve, 1000));
    redirect('/kirmada?error=1');
  }
  (await cookies()).set(SESSION_COOKIE, createSession(), { ...cookieOptions, maxAge: SESSION_SECONDS });
  redirect('/kirmada');
}

export async function logout() {
  (await cookies()).set(SESSION_COOKIE, '', { ...cookieOptions, maxAge: 0 });
  redirect('/kirmada');
}
