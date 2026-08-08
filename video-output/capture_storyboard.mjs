import fs from "node:fs/promises";

const debugPort = process.env.CHROME_DEBUG_PORT || "9228";
const outputDirectory = new URL("./frames/", import.meta.url);

const sleep = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

async function connect() {
  const pages = await fetch(`http://127.0.0.1:${debugPort}/json/list`).then((response) => response.json());
  const page = pages.find((entry) => entry.type === "page");
  if (!page) throw new Error("No Chrome page target is available.");

  const socket = new WebSocket(page.webSocketDebuggerUrl);
  let sequence = 0;
  const pending = new Map();

  socket.onmessage = (event) => {
    const message = JSON.parse(event.data);
    const request = pending.get(message.id);
    if (!request) return;
    pending.delete(message.id);
    if (message.error) request.reject(new Error(message.error.message));
    else request.resolve(message.result);
  };

  await new Promise((resolve, reject) => {
    socket.onopen = resolve;
    socket.onerror = reject;
  });

  const call = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++sequence;
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });

  return { socket, call };
}

async function main() {
  await fs.mkdir(outputDirectory, { recursive: true });
  const { socket, call } = await connect();

  const evaluate = async (expression) => {
    const result = await call("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.text || "Browser evaluation failed");
    return result.result?.value;
  };

  const click = async (selector) => {
    const found = await evaluate(`(() => {
      const element = document.querySelector(${JSON.stringify(selector)});
      if (!element) return false;
      element.click();
      return true;
    })()`);
    if (!found) throw new Error(`Element not found: ${selector}`);
    await sleep(500);
  };

  const capture = async (filename, caption) => {
    await evaluate(`(() => {
      let overlay = document.querySelector('[data-video-overlay]');
      if (!overlay) {
        overlay = document.createElement('div');
        overlay.dataset.videoOverlay = 'true';
        overlay.style.cssText = 'position:fixed;z-index:99999;left:0;right:0;bottom:0;height:110px;background:rgba(17,17,15,.92);color:#f3f0e8;padding:18px 70px;box-sizing:border-box;font-family:Arial,sans-serif;pointer-events:none;box-shadow:0 -12px 40px rgba(0,0,0,.24)';
        overlay.innerHTML = '<div style="color:#bba1ff;font-size:13px;font-weight:700;letter-spacing:.12em;margin-bottom:8px">WISPR FLOW · SCREEN-AWARE WORKFLOWS</div><div data-video-caption style="font-size:27px;font-weight:700;line-height:1.15"></div>';
        document.body.appendChild(overlay);
      }
      overlay.querySelector('[data-video-caption]').textContent = ${JSON.stringify(caption)};
    })()`);
    await evaluate("window.scrollTo(0, 0)");
    await sleep(350);
    const screenshot = await call("Page.captureScreenshot", {
      format: "png",
      fromSurface: true,
      captureBeyondViewport: false,
    });
    await fs.writeFile(new URL(filename, outputDirectory), Buffer.from(screenshot.data, "base64"));
  };

  await call("Page.enable");
  await call("Runtime.enable");
  await call("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await call("Page.navigate", {
    url: `http://127.0.0.1:4173/?capture=${Date.now()}#notetaker`,
  });
  await sleep(1200);

  await capture("01-notetaker.png", "FROM MEETING MEMORY TO EXECUTABLE WORK");
  await click("[data-start]");
  await capture("02-context-permission.png", "Explicit control over conversation, screen and pointer context");
  await click("[data-next-permission]");
  await capture("03-screen-source.png", "Capture only the source the user chooses");
  await click("[data-consent]");
  await click("[data-begin]");
  await sleep(3200);
  await capture("04-live-context.png", "Link what was said to what was visible");
  await click("[data-end]");
  await sleep(2200);
  await capture("05-work-ready.png", "The meeting ends. The workflow starts.");
  await click("[data-open-workflow]");
  await capture("06-implementation-doc.png", "Decisions become a grounded implementation brief");
  await click('[data-output-tab="video"]');
  await capture("07-visual-recap.png", "Visual recaps preserve context without replaying the call");
  await click('[data-output-tab="agent"]');
  await evaluate(`(() => {
    const drawer = document.querySelector('[data-drawer]');
    drawer?.classList.remove('is-open');
    drawer?.setAttribute('aria-hidden', 'true');
  })()`);
  await capture("08-agent-package.png", "Evidence becomes a bounded, agent-ready execution package");
  await click("[data-automation]");
  await capture("09-automation-layer.png", "FUTURE: OBSERVE → UNDERSTAND → EXECUTE → VERIFY → REMEMBER");

  socket.close();
  console.log("Captured nine storyboard screens.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
