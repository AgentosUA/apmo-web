import type { Metadata } from 'next';

import { LegalDocument } from '@/widgets/legal-document';

export const metadata: Metadata = {
  title: 'Privacy Policy | Arma Plan Maker Online',
  description: 'How Arma Plan Maker Online collects, uses and protects your data.',
};

export default function PrivacyPage() {
  return <LegalDocument kind="privacy" />;
}
