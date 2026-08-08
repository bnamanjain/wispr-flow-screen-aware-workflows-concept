# Wispr Notetaker + Screen Context

An independent product review and interactive concept for linking meeting comments to the exact screen being discussed.

> This is an independent concept and is not affiliated with, endorsed by, or produced by Wispr Flow.

## Open the concept

- [Interactive product mock](https://bnamanjain.github.io/wispr-flow-screen-aware-workflows-concept/)
- [Plain-English product proposal](SCREEN_CONTEXT_PRODUCT_PROPOSAL.md)
- [Review and product argument](REVIEW.md)

The prototype and proposal above describe the recommended first version. These optional materials explore a broader, longer-term direction:

- [79-second narrated future concept](https://bnamanjain.github.io/wispr-flow-screen-aware-workflows-concept/video-output/wispr-flow-future-concept.mp4)
- [Full-resolution future storyboard](https://bnamanjain.github.io/wispr-flow-screen-aware-workflows-concept/video-output/storyboard-readable.html)
- [Long-term product vision](video-output/PRODUCT_VISION.md)

## The idea

Wispr Notetaker already captures meeting audio and produces transcripts, summaries, action items, speaker identification, and meeting insights. Its MCP connection makes meeting notes available to AI tools, but that connection is currently read-only.

This concept asks one simple question: when someone says “change this” while sharing a screen, can Wispr save the exact screen and component they meant?

**Today:** meeting audio → transcript, summary, and actions

**Proposed:** important comment + exact screen + pointer → clear visual action brief

The visual action brief is the proposed first version. A short recap and a reviewed agent package are shown only as possible later extensions.

## Run locally

No install or backend is required.

1. Open `index.html` in a modern browser.
2. Select **Start Notetaker** and follow the consent and screen-selection flow.

For the most consistent local-browser behavior, you can also serve the folder with any static file server, then open its local URL. For example:

```sh
python3 -m http.server 4173
```

Then visit `http://localhost:4173`.

## Suggested demo journey

1. Start **Booking Flow Reschedule Review** from Notetaker.
2. Review microphone, system-audio, and screen-context access.
3. Choose a capture source and confirm participant consent.
4. During the live meeting, pause/resume sources, select captured moments, or capture one manually.
5. End the meeting and review the visual action brief.
6. Optionally explore the short recap and agent package, which are clearly labelled as future extensions.

The mock is fully responsive and contains no third-party runtime dependencies.

## Official product references

- [Wispr Flow Notetaker definition and meeting outputs](https://wisprflow.ai/terms-of-service)
- [Wispr Flow MCP connection for meeting notes](https://docs.wisprflow.ai/articles/4759919286-how-to-connect-wispr-flow-to-claude-chatgpt-and-other-ai-tools-mcp)
- [Wispr Flow screen capture and system-audio requirements](https://docs.wisprflow.ai/articles/1036674442-supported-devices-and-system-requirements)
