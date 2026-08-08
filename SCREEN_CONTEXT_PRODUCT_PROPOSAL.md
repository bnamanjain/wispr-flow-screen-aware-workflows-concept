# Wispr Notetaker + Screen Context

## The proposal in one sentence

Wispr Notetaker already captures what people say. Add an optional way to link important comments to the exact screen and interface element being discussed.

## What Wispr does today

Wispr Notetaker listens to a meeting and prepares:

- a transcript;
- speaker identification;
- a summary;
- decisions;
- action items.

The Fn Flow bar is a separate feature. It dictates into the text field that is currently active. This proposal does not change the Fn Flow bar.

## What is missing

During product, design, engineering, and operations reviews, people often point at a screen and say things such as:

> “Make this background light yellow, bold the timer, and keep the same 20-minute rule.”

The transcript keeps the words, but it cannot reliably tell:

- which screen was open;
- which banner “this” referred to;
- where the presenter was pointing;
- what the component looked like at that moment;
- what exact visual result was approved.

Someone must later find the screen, take a screenshot, and rewrite the decision for a designer, engineer, or agent.

## What we are proposing

Add **Screen Context** as an optional Notetaker feature for meetings where the screen matters.

1. Normal Notetaker starts as it does today.
2. The presenter can choose to share one screen, window, or browser tab with Wispr.
3. When an important decision is made, Wispr saves the relevant screen and pointer position.
4. Wispr links that screenshot to the source quote, owner, and requested change.
5. After the meeting, the user reviews a visual action brief before sharing it.

The simple change is:

> **Today:** Who said what?  
> **Proposed:** Who said what, about which exact thing on screen?

## The first output

Version one should produce one main output: a **visual action brief**.

Each action should include:

- a screenshot of the exact screen state;
- the relevant component highlighted;
- the decision written in plain language;
- the owner and expected result;
- a link to the original transcript moment.

Example:

> Change the highlighted grace-period banner to light yellow, bold “20 minutes,” and keep the backend timer unchanged. Owner: Suryansh.

## What should come later

After the visual brief is reliable, Wispr could add:

- a short recap containing only important screen moments;
- a reviewed package that can be sent to Codex, Claude, or another agent.

These are later extensions. They should not complicate the first version.

## Safety requirements

- Ask for permission for every meeting.
- Use only one source selected by the user.
- Show a persistent indicator of what is visible.
- Allow Screen Context to pause without stopping transcription.
- Hide notifications and sensitive fields.
- Allow individual screenshots to be removed.
- Never send work to an agent without human review.

## Initial scope

The first version should support:

1. one selected screen, window, or tab;
2. screenshots captured only around important decisions;
3. pointer or highlighted-component context;
4. source quotes linked to screenshots;
5. one human-reviewed visual action brief.

It should not attempt continuous surveillance, automatic implementation, or access to another participant’s device.

## How to measure whether it works

- How often users keep the suggested screenshots.
- How often the highlighted component is correct.
- How often the action is accepted without rewriting.
- Time saved creating tickets or implementation briefs.
- Reduction in clarification messages after meetings.
- How often users pause, delete, or correct captured context.

## Recommendation

Keep Notetaker exactly as users know it and add one optional capability:

> Help the note answer, “What exact thing on screen were they talking about?”
