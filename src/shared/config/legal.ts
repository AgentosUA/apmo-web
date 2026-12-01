/** Shared values for the Privacy Policy and Terms of Service pages. */
const LEGAL = {
  /** Shown as "Last updated" on both documents. Bump it when the text changes. */
  updatedAt: '2026-12-01',
  /** Where users send privacy / account deletion requests. */
  contactEmail: 'agentoswork@gmail.com',
  siteUrl: 'https://arma-plan-maker.com',
  githubUrl: 'https://github.com/AgentosUA/apmo-web',
  githubIssuesUrl: 'https://github.com/AgentosUA/apmo-web/issues',
} as const;

export { LEGAL };
