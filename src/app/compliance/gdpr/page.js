import { redirect } from 'next/navigation';

export default function ComplianceGDPRRedirect() {
  redirect('/legal/gdpr-compliance');
}
