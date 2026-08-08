# Wispr Notetaker + Screen Context — long-term vision

This document and the accompanying video explore where the concept could go after the first version. They are not a description of current Wispr functionality or the proposed V1 scope.

## The foundation

**Today:** Wispr Notetaker turns meeting audio into a transcript, summary, and action items.

**Missing context:** when a person says “change this” while presenting, the notes do not preserve the exact screen or component they meant.

**Proposed V1:** an optional Screen Context mode links the comment to a screenshot and pointer, then creates a visual action brief.

## V1 output: visual action brief

The first version should create one clear output containing:

- the requested change in plain language;
- the relevant screenshot and highlighted component;
- the speaker, timestamp, and source evidence; and
- the owner and acceptance criteria, when mentioned.

The core flow is:

**meeting comment + exact screen + pointer → visual action brief**

## Later extensions shown in the video

Once that first workflow is accurate and trusted, two additional outputs could be explored:

1. **Visual recap:** a short, chaptered summary for people who missed the meeting.
2. **Reviewed agent package:** approved context, tasks, evidence, and acceptance criteria prepared for Codex, Linear, Jira, Docs, or another work tool.

An agent could eventually execute a bounded, approved task and return changed screens, tests, and unresolved questions. This is the long-term direction, not the initial product recommendation.

## Long-term loop

**Observe → Understand → Package → Review → Execute → Verify**

## Guardrails

- Screen capture is explicit, source-specific, visible, and pausable.
- Every instruction is traceable to transcript and visual evidence.
- Sensitive areas can be excluded or redacted.
- Execution is always reviewed, approved, and bounded.
