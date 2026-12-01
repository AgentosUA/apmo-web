import type { Metadata } from 'next';

import { LegalDocument } from '@/widgets/legal-document';

export const metadata: Metadata = {
  title: 'Terms of Service | Arma Plan Maker Online',
  description: 'The rules for using Arma Plan Maker Online.',
};

export default function TermsPage() {
  return <LegalDocument kind="terms" />;
}
