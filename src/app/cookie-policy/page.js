import { redirect } from 'next/navigation';

export default function CookieRedirect() {
  redirect('/legal/cookie-policy');
}
