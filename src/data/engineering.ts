// Engineering evidence for the backend world: stack, evals, guardrails, methods.
// Every number is a measured result from a public repo README, the platform's eval suites
// (first baseline 8 Dec 2026) or a local repo test run. Local-only work is labelled as such.

export interface StackLayer {
  layer: string;
  tools: string[];
}

export const STACK_LAYERS: StackLayer[] = [
  { layer: 'Agents & orchestration', tools: ['LangGraph', 'LangChain', 'CrewAI', 'Claude Agent SDK', 'Coordinator + subagents', 'MCP servers and clients', 'n8n'] },
  { layer: 'Models & routing', tools: ['Claude API', 'Claude Code', 'OpenRouter', 'Google Gemini', 'Groq', 'xAI', 'Ollama (local)', 'Tier routing with fallback', 'Prompt caching'] },
  { layer: 'Retrieval & memory', tools: ['pgvector', 'sqlite-vec', 'FTS5', 'Reciprocal rank fusion', 'PostgreSQL', 'SQLite', 'Per-vault scoping'] },
  { layer: 'Enterprise AI platforms', tools: ['Amazon Bedrock (Claude, Knowledge Bases, AgentCore)', 'Azure AI Foundry', 'Azure AI Search', 'Microsoft 365 Copilot declarative agents', 'Copilot Studio', 'Vertex AI ADK', 'Entra ID'] },
  { layer: 'Evaluation & observability', tools: ['promptfoo', 'DeepEval', 'pytest', 'Vitest', 'Playwright', 'Run tracing', 'LLM cost tracking', 'Power BI (PBIP, TMDL, DAX)'] },
  { layer: 'GTM & analytics', tools: ['HubSpot CRM API', 'GA4 (incl. server-side)', 'Google Tag Manager', 'Consent Mode v2', 'Meta Pixel', 'Google Ads'] },
  { layer: 'Application', tools: ['Python', 'TypeScript', 'FastAPI', 'Node.js', 'React 19', 'Pydantic', 'Zod', 'Server-sent events'] },
  { layer: 'Delivery & security', tools: ['Docker', 'Terraform (Azure, AWS)', 'GitHub Actions', 'Semgrep', 'Gitleaks', 'Dependabot', 'Vercel', 'JWT scopes', 'HMAC signing'] },
];

export interface EvalRow {
  suite: string;
  href?: string;
  checks: string;
  set: string;
  result: string;
  detail: string;
}

export const EVALS: EvalRow[] = [
  { suite: 'Platform red team', checks: 'Loop drift, cooldown bypass, turn ceiling, retry storm, vault-scope injection, isolated-model gating', set: '8 attacks · promptfoo', result: '8/8', detail: 'blocked; gate is 100%' },
  { suite: 'Platform routing', checks: 'Real router on a local model: complexity band, model choice, latency under 3 s', set: '10 cases · promptfoo', result: '10/10', detail: 'in band; gate is 100%' },
  { suite: 'Platform retrieval', checks: 'Recall@6, MRR and leakage between knowledge vaults', set: '50 queries', result: '0.82', detail: 'recall, 0 leaks; gate is 0.8' },
  { suite: 'Support Knowledge Assistant', href: 'https://github.com/Idris-Michael/support-knowledge-assistant', checks: 'Cited answers, refusals, role-based access in SQL', set: '64 questions fixed before the code', result: '46/50', detail: 'answered, 8/8 refused, 0 leaks in 576 searches' },
  { suite: 'Internal Systems MCP', href: 'https://github.com/Idris-Michael/internal-systems-mcp', checks: 'Forged and expired tokens, scope escalation, injection', set: '53 attacks', result: '53/53', detail: 'blocked' },
  { suite: 'Claim Guard', href: 'https://github.com/Idris-Michael/claim-guard', checks: 'Unverified results in AI-written sales copy', set: '100 held-out emails', result: '199/199', detail: 'fakes removed, 154/154 real claims kept' },
  { suite: 'Lead to Proposal', href: 'https://github.com/Idris-Michael/lead-to-proposal', checks: 'Resilience with 60% of HubSpot calls refused', set: '20 leads', result: '20/20', detail: 'completed, against 8/20 for the n8n version' },
  { suite: 'LLM Tier Router', href: 'https://github.com/Idris-Michael/llm-tier-router', checks: 'Cost against task success when routing to the cheapest capable model', set: '115 code-graded tasks', result: '91%', detail: 'cheaper, at 92% vs 100% success' },
  { suite: 'Tracking Audit', href: 'https://github.com/Idris-Michael/tracking-audit', checks: 'Tag verdicts against hand-read network captures', set: '8 audited sites', result: '8/8', detail: 'verdicts matched' },
  { suite: 'Claude on Bedrock mesh', href: 'https://github.com/Idris-Michael/enterprise-bedrock-claude-mesh', checks: 'Grounding, unknown questions, human approval (offline)', set: '21 checks', result: '21/21', detail: '12 grounded, 4 refused, 5 approvals' },
  { suite: 'Agent parity harness', href: 'https://github.com/Idris-Michael/enterprise-agent-parity', checks: 'Tool order, approval before any CRM write and grounded prices on LangGraph, CrewAI, Bedrock AgentCore and Azure Foundry (cloud engines offline)', set: '80 runs · DeepEval', result: '1.0', detail: 'on all three metrics' },
  { suite: 'GTM engine', href: 'https://github.com/Idris-Michael/severus-connects-gtm-engine', checks: 'Routing, zero spend on filtered leads, grounding, tampered drafts, injection, approval expiry', set: '15 sample leads · 2 engines', result: '6/6', detail: 'checks passed on both engines (offline)' },
  { suite: 'Contract review pipeline', href: 'https://github.com/Idris-Michael/contract-review-pipeline', checks: 'Clauses approved that a lawyer would stop, verbatim quotes, planted prompt injection, missing clause', set: '8 synthetic NDAs · 2 live runs', result: '0', detail: 'wrongly approved in both runs; release gate is 0' },
];

export interface Guardrail {
  control: string;
  how: string;
  evidence: string;
}

export const GUARDRAILS: Guardrail[] = [
  { control: 'Default-deny tool access', how: 'Every agent has its own tool allowlist and argument schema. Anything not listed is refused before it runs.', evidence: 'Agent Approval Gateway · 110 tests' },
  { control: 'A person approves what goes out', how: 'Outbound, paid or client-facing actions become HMAC-signed, single-use approval cards on a named person’s phone.', evidence: 'Platform approval gate · MCP writes gated' },
  { control: 'Exactly-once execution', how: 'Idempotency keys hold under retries and races, so an approved action never runs twice.', evidence: 'Agent Approval Gateway' },
  { control: 'Scoped retrieval', how: 'Access filters live inside the SQL query and each agent searches only the knowledge vaults its role allows.', evidence: '0 leaks in 576 searches · 0 cross-vault leaks' },
  { control: 'Grounding and claim checks', how: 'Citations are checked in code after generation, and any result that is not in the verified facts file is removed.', evidence: 'Claim Guard · 199/199 fakes removed' },
  { control: 'Loop and budget limits', how: 'Loop detection, turn ceilings, cooldowns and per-task token budgets stop runaway agents.', evidence: 'Red-team suite · 8/8 blocked' },
  { control: 'Risky capabilities isolated', how: 'Shell commands need approval unless read-only; an uncensored model runs in a separate worker that is off by default; the security skill pack belongs to one agent, enforced by a test.', evidence: 'Platform code + CI test' },
  { control: 'Token and injection hardening', how: 'JWT scopes, read-only by default, and a scanner for poisoned tool descriptions.', evidence: 'Internal Systems MCP · 53/53 blocked' },
  { control: 'Egress control', how: 'Browser automation goes through an egress proxy that refuses private addresses, including after redirects.', evidence: 'Tracking Audit' },
  { control: 'Audit trail and spend caps', how: 'Hash-chained audit log, full run traces, a spend summary that counts only measured costs and an alert at 80% of the monthly budget.', evidence: 'Agent Approval Gateway · platform FinOps' },
];

export interface Method {
  title: string;
  body: string;
}

export const METHODS: Method[] = [
  { title: 'Gold set first', body: 'I write the evaluation set before the code and keep a held-out split I never tune on, so the result means something.' },
  { title: 'Measure, then claim', body: 'No number goes into a README, a CV or a pitch until a run produced it. If it has not been measured, it says so.' },
  { title: 'Rules in code, not prompts', body: 'Anything safety-relevant, from approvals to spend caps to allowlists, is deterministic code with a test behind it.' },
  { title: 'Offline first', body: 'Mock adapters mean CI runs without cloud credentials. Live runs happen when the keys and the sign-off exist.' },
  { title: 'Decisions written down', body: 'Specs before builds, and architecture decision records that note the options I turned down and why.' },
  { title: 'Small commits, strict CI', body: 'Conventional commits with lint, types, Semgrep, Gitleaks, Dependabot and the eval suites as gates. 94–98% coverage on the public repos.' },
  { title: 'Cheapest model that passes', body: 'Route by complexity, fall back when a provider fails, and track what every call costs.' },
  { title: 'Built for the person using it', body: 'Accessible interfaces (WCAG 2.1 AA) and plain-English updates for clients who do not write code.' },
];
