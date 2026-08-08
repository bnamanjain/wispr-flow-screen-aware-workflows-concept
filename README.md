# Wispr Flow — Screen-aware Workflows concept

An independent product review and interactive concept exploring the layer Wispr Flow could build above its recently launched Notetaker.

> This is an independent concept and is not affiliated with, endorsed by, or produced by Wispr Flow.

## Open the concept

- [Interactive product mock](https://bnamanjain.github.io/wispr-flow-screen-aware-workflows-concept/)
- [79-second narrated future concept](https://bnamanjain.github.io/wispr-flow-screen-aware-workflows-concept/video-output/wispr-flow-future-concept.mp4)
- [Full-resolution readable storyboard](https://bnamanjain.github.io/wispr-flow-screen-aware-workflows-concept/video-output/storyboard-readable.html)
- [Product vision](video-output/PRODUCT_VISION.md)
- [The 1/5 review and product argument](REVIEW.md)

## The idea

Wispr Notetaker already captures meeting audio and produces transcripts, summaries, action items, speaker identification, and meeting insights. Its MCP connection makes meeting notes available to AI tools, but that connection is currently read-only.

This concept asks what comes next: what if Flow could understand not only what was said, but what was shown, what changed, who owns it, and what an execution agent needs to finish the work?

**Conversation + screen state + pointer + decisions → grounded work package → agent execution → verification**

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
5. End the meeting and watch Flow assemble the outputs.
6. Open the workflow and explore the implementation document, annotated visual recap, and agent package.
7. In the agent package, copy the prompt, download it, open it in Codex, or draft an automation.

The mock is fully responsive and contains no third-party runtime dependencies.

## Official product references

- [Wispr Flow Notetaker definition and meeting outputs](https://wisprflow.ai/terms-of-service)
- [Wispr Flow MCP connection for meeting notes](https://docs.wisprflow.ai/articles/4759919286-how-to-connect-wispr-flow-to-claude-chatgpt-and-other-ai-tools-mcp)
- [Wispr Flow screen capture and system-audio requirements](https://docs.wisprflow.ai/articles/1036674442-supported-devices-and-system-requirements)
