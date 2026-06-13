import { redirect } from 'next/navigation';

export default function ComplianceHIPAARedirect() {
  redirect('/legal/hipaa-compliance');
}
