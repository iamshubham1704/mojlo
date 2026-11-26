// /kirmada ka sirf-password login. Sirf server par.
// Login ke baad cookie mein password nahi, ek signed aur expire hone wala session rehta hai.
import { createHash, createHmac, timingSafeEqual } from 'crypto';

export const SESSION_COOKIE = 'admin_session';
export const SESSION_SECONDS = 7 * 24 * 60 * 60;

const hash = (value) => createHash('sha256').update(value).digest();
const same = (a, b) => timingSafeEqual(hash(a), hash(b));

// Password badalte hi purane saare session band ho jaate hain
const sign = (expires) =>
  createHmac('sha256', process.env.ADMIN_PASSWORD).update(`admin:${expires}`).digest('hex');

export function checkPassword(given) {
  const password = process.env.ADMIN_PASSWORD;
  // Password set nahi hai to kisi ko andar nahi aane dena
  return Boolean(password) && typeof given === 'string' && same(given, password);
}

export function createSession() {
  const expires = Date.now() + SESSION_SECONDS * 1000;
  return `${expires}.${sign(expires)}`;
}

export function isValidSession(value) {
  if (!process.env.ADMIN_PASSWORD || !value) return false;
  const [expires, signature] = value.split('.');
  return Boolean(signature) && Number(expires) > Date.now() && same(signature, sign(expires));
}
