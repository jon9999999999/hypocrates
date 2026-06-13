import { redirect } from 'next/navigation';

export default function CompliancePrivacyRedirect() {
  redirect('/legal/privacy-policy');
}
