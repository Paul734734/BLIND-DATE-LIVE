import { spawn } from 'node:child_process';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { createServer } from 'node:net';

const baseUrl = process.env.BDL_VISUAL_BASE_URL ?? 'http://127.0.0.1:5180';
const chromeBin = process.env.BDL_CHROME_BIN ?? 'google-chrome';
const outputRoot = resolve(process.env.BDL_VISUAL_OUTPUT ?? 'artifacts/visual-regression/current');
const routes = [
  'accueil',
  'concept',
  'connexion',
  'inscription',
  'mot-de-passe-oublie',
  'reinitialisation',
  'dashboard',
  'matching',
  'profil',
  'messages',
  'couple',
  'defis',
  'evenements',
  'classement',
  'abonnement',
  'cadeaux',
  'notifications',
  'parametres',
  'composants',
  'chargement',
];
const viewports = [
  { name: 'desktop', width: 1440, height: 1000, scale: 1 },
  { name: 'tablet', width: 820, height: 1180, scale: 1 },
  { name: 'mobile', width: 390, height: 844, scale: 1 },
];

async function freePort() {
  const server = createServer();
  await new Promise((done, fail) => server.once('error', fail).listen(0, '127.0.0.1', done));
  const { port } = server.address();
  await new Promise((done, fail) => server.close((error) => (error ? fail(error) : done())));
  return port;
}

async function waitForJson(url, attempts = 60) {
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      const response = await fetch(url);
      if (response.ok) return response.json();
    } catch {}
    await new Promise((done) => setTimeout(done, 250));
  }
  throw new Error(`Chrome DevTools Protocol non disponible : ${url}`);
}

function connectCdp(url) {
  const socket = new WebSocket(url);
  const pending = new Map();
  let commandId = 0;
  socket.addEventListener('message', (event) => {
    const message = JSON.parse(event.data);
    if (!message.id) return;
    const waiter = pending.get(message.id);
    if (!waiter) return;
    pending.delete(message.id);
    if (message.error) waiter.reject(new Error(message.error.message));
    else waiter.resolve(message.result);
  });
  return new Promise((resolveSocket, reject) => {
    socket.addEventListener(
      'open',
      () =>
        resolveSocket({
          send(method, params = {}) {
            const id = ++commandId;
            return new Promise((resolveCommand, rejectCommand) => {
              pending.set(id, { resolve: resolveCommand, reject: rejectCommand });
              socket.send(JSON.stringify({ id, method, params }));
            });
          },
          close: () => socket.close(),
        }),
      { once: true },
    );
    socket.addEventListener('error', reject, { once: true });
  });
}

const baseResponse = await fetch(baseUrl);
if (!baseResponse.ok)
  throw new Error(`Application inaccessible sur ${baseUrl} (${baseResponse.status})`);

await mkdir(outputRoot, { recursive: true });
const profileDir = await mkdtemp(join(tmpdir(), 'bdl-chrome-'));
const port = await freePort();
const browser = spawn(
  chromeBin,
  [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--disable-crash-reporter',
    '--disable-breakpad',
    '--disable-dev-shm-usage',
    '--remote-allow-origins=*',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profileDir}`,
    'about:blank',
  ],
  { stdio: 'ignore' },
);

let cdp;
try {
  const browserInfo = await waitForJson(`http://127.0.0.1:${port}/json/version`);
  const targetResponse = await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, {
    method: 'PUT',
  });
  if (!targetResponse.ok) throw new Error('Impossible de créer une page Chrome.');
  const target = await targetResponse.json();
  cdp = await connectCdp(target.webSocketDebuggerUrl);
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');

  const results = [];
  for (const viewport of viewports) {
    await mkdir(join(outputRoot, viewport.name), { recursive: true });
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: viewport.scale,
      mobile: viewport.name === 'mobile',
    });
    for (const route of routes) {
      await cdp.send('Page.navigate', { url: `${baseUrl}/#${route}` });
      let inspection;
      for (let attempt = 0; attempt < 30; attempt += 1) {
        inspection = await cdp.send('Runtime.evaluate', {
          expression: `JSON.stringify({title: document.querySelector('h1')?.innerText ?? '', route: location.hash.slice(1), readyState: document.readyState, viewportWidth: innerWidth, documentWidth: document.documentElement.scrollWidth, missingImages: [...document.images].filter((image) => image.complete && image.naturalWidth === 0).map((image) => image.src)})`,
          returnByValue: true,
        });
        const pageState = JSON.parse(inspection.result.value);
        if (
          pageState.route === route &&
          pageState.readyState === 'complete' &&
          pageState.title.trim()
        )
          break;
        await new Promise((done) => setTimeout(done, 150));
      }
      const page = JSON.parse(inspection.result.value);
      const capture = await cdp.send('Page.captureScreenshot', {
        format: 'png',
        fromSurface: true,
        captureBeyondViewport: false,
      });
      await writeFile(
        join(outputRoot, viewport.name, `${route}.png`),
        Buffer.from(capture.data, 'base64'),
      );
      results.push({
        viewport: viewport.name,
        route,
        ...page,
        horizontalOverflow: page.documentWidth > page.viewportWidth,
        screenshot: `${viewport.name}/${route}.png`,
      });
    }
  }
  await writeFile(
    join(outputRoot, 'report.json'),
    `${JSON.stringify({ baseUrl, browser: browserInfo.Browser, results }, null, 2)}\n`,
  );
  const failures = results.filter(
    (result) => !result.title || result.horizontalOverflow || result.missingImages.length,
  );
  console.log(
    `Captures : ${results.length}. Écrans sans titre, débordements ou images manquantes : ${failures.length}.`,
  );
  if (failures.length) {
    console.error(JSON.stringify(failures, null, 2));
    process.exitCode = 1;
  }
} finally {
  cdp?.close();
  browser.kill('SIGTERM');
  await new Promise((done) => browser.once('close', done));
  await rm(profileDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}
