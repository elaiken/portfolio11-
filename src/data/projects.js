export const projectPayloads = [
  {
    id: 'ai-concierge',
    title: 'AI Concierge for Broadband Support',
    category: 'Conversational AI',
    problem:
      'Customers needed a faster way to troubleshoot broadband issues without sitting in support queues.',
    approach:
      'Designed Dialogflow CX flows with intent clustering, slot filling, escalation rules, and clear handoff paths for unresolved cases.',
    stack: ['Dialogflow CX', 'Google Cloud', 'Node.js', 'BigQuery'],
    impact: 'Structured to reduce support effort and shorten average resolution time.',
    status: 'System Design',
  },
  {
    id: 'voice-qa',
    title: 'Voice QA Analytics Dashboard',
    category: 'AI Analytics',
    problem:
      'Operations teams lacked visibility into call drivers, failure points, and where conversations were being abandoned.',
    approach:
      'Built a reporting pipeline to score intents, flag sentiment changes, and highlight defects by journey stage.',
    stack: ['Python', 'GCP', 'Looker Studio', 'Cloud Storage'],
    impact: 'Made support quality issues easier to spot and prioritize with less manual review.',
    status: 'Analytics Concept',
  },
  {
    id: 'knowledge-agent',
    title: 'Knowledge Agent for Internal Ops',
    category: 'AI Automation',
    problem:
      'New hires needed consistent answers across fragmented documentation and rapidly changing internal processes.',
    approach:
      'Implemented retrieval and summarization patterns with confidence thresholds, fallback guidance, and escalation logic.',
    stack: ['Python', 'Embeddings', 'GCP', 'Postman'],
    impact: 'Reduced answer-friction by centralizing trusted guidance into one searchable interface.',
    status: 'Prototype',
  },
];
