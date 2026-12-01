/**
 * Legal document content. Inline text supports `[label](url)` links and
 * `**bold**`; `{email}` is replaced with the contact email.
 */
type LegalBlock = string | { list: string[] };

type LegalSection = {
  /** Anchor id, the same in every language. */
  id: string;
  title: string;
  body: LegalBlock[];
};

type LegalDocumentContent = {
  intro: string[];
  sections: LegalSection[];
};

type LegalDocumentKind = 'privacy' | 'terms';

export type { LegalBlock, LegalDocumentContent, LegalDocumentKind, LegalSection };
