# Wispr Flow — Screen-aware Workflows

## What the current mock demonstrates

The mock starts with a familiar meeting notetaker, then adds a screen-aware workflow layer:

1. The user starts the notetaker and explicitly chooses microphone, system audio, and screen-context permissions.
2. The user selects the exact screen or window Flow may observe and confirms that participants were informed.
3. During the meeting, Flow links transcript moments to the visible application, cursor position, UI state, and speaker.
4. Flow automatically captures decision-worthy visual moments, while the user can pause a source or capture a moment manually.
5. When the meeting ends, Flow converts the evidence into three connected outputs:
   - an implementation document with decisions, screenshots, owners, and source links;
   - a short visual recap with chapters, captions, and pointers;
   - an agent execution package with context, tasks, evidence, dependencies, and acceptance criteria.
6. The package can be copied, downloaded, opened in Codex, or turned into a reusable automation.

## The product thesis

A normal notetaker remembers what people said. This layer understands what they were looking at, what changed, why it changed, who owns it, and what “done” should mean.

The product is therefore not another meeting archive. It is a bridge from conversation to execution:

**conversation + screen state + pointer + decisions → grounded work package → agent execution**

## Future direction

The next layer should close the loop instead of stopping at task creation:

1. Recognize recurring meeting types and apply purpose-built workflow templates.
2. Build a persistent visual memory of the product, including screens, policies, prior decisions, and owners.
3. Draft work in the destination system: Codex, Linear, Jira, Docs, Slack, or an internal operations tool.
4. Ask for approval at the right boundary, then let an agent execute bounded changes.
5. Return with evidence: changed screens, test results, unresolved questions, and links back to the original meeting moment.
6. Learn from corrections so future meetings produce cleaner tasks and fewer clarification loops.

The long-term loop is:

**Observe → Understand → Package → Execute → Verify → Remember**

## Guardrails

- Screen capture is explicit, source-specific, visible, and pausable.
- Every generated instruction remains traceable to transcript and visual evidence.
- Execution is approval-gated and bounded by acceptance criteria.
- Sensitive areas can be excluded or redacted before evidence is stored or shared.
