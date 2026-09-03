# modules/investigations

Reserved for the core domain: taking a support engineer's question and
producing one of three outcomes — an evidence-backed answer with citations,
targeted clarifying questions, or an engineering-ready escalation summary.

Not implemented yet. This module will orchestrate `retrieval` and
`server/ai`, but must keep that orchestration bounded and inspectable (see
`docs/adr/0004-bounded-ai-orchestration.md`) rather than an open-ended agent
loop.
