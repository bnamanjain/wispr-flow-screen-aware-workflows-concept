# Wispr Notetaker remembers the meeting. The missing layer is the screen.

## What happens today

Wispr Notetaker listens to a meeting and produces a transcript, summary, action items, speaker information, and meeting insights. This is useful when the meaning of the conversation is contained in the words.

The separate Wispr Flow bar, opened with the Fn key, helps a user dictate into applications. It is not the screen-context feature proposed here.

## What gets lost

In a product or operations review, someone often points at a shared screen and says something like:

> “Move this message below the status and make the clinic filter easier to find.”

The transcript saves the sentence, but not which message, status, filter, or screen the speaker meant. Someone still has to reconstruct the instruction after the meeting.

## The proposal

Add an optional **Screen Context** mode to Notetaker. With explicit consent, it connects an important meeting comment to:

- a screenshot of the selected window;
- the exact area or component being discussed;
- the speaker and timestamp; and
- the decision, owner, and requested change.

## What the first version should produce

The first output should be one simple **visual action brief**. Each action contains the instruction, relevant screenshot, highlighted area, owner, and a link back to the meeting moment.

This is the complete first proposal:

**meeting comment + exact screen + pointer → visual action brief**

## What can come later

After the visual brief proves useful and trustworthy, Wispr could add:

1. a short visual recap for people who missed the meeting; and
2. a reviewed package that an execution agent can use in Codex, Linear, Jira, Docs, or another work tool.

Those are future extensions, not requirements for the first version.

## Why it matters

Notetaker already preserves what people said. Screen Context would preserve what they meant when the meaning depends on a shared screen. The intended result is less clarification after meetings and faster movement from a spoken decision to a clear task.

## Safety boundary

- Screen Context is optional, source-specific, visible, and pausable.
- Participants are informed before visual context is captured.
- Sensitive areas can be excluded or redacted.
- Every generated action remains traceable to its transcript and screenshot.
- No external action is executed without review and approval.

## Scope note

This is an independent product proposal. It does not claim that Wispr currently offers Screen Context, visual action briefs, or agent execution.

## Sources

- [Wispr Flow Notetaker and meeting-output definition](https://wisprflow.ai/terms-of-service)
- [Wispr Flow MCP documentation](https://docs.wisprflow.ai/articles/4759919286-how-to-connect-wispr-flow-to-claude-chatgpt-and-other-ai-tools-mcp)
- [Wispr Flow system and screen-capture requirements](https://docs.wisprflow.ai/articles/1036674442-supported-devices-and-system-requirements)
- [Wispr Flow privacy policy and Context Awareness](https://wisprflow.ai/privacy-policy)
