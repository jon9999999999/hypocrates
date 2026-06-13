import { redirect } from 'next/navigation';

export default function ComplianceCookiesRedirect() {
  redirect('/legal/cookie-policy');
}
