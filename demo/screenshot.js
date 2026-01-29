const puppeteer = require('puppeteer-core');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const CHROME_PATH = path.join(__dirname, '.chromium', 'chrome-linux64', 'chrome');
const SCREENSHOTS_DIR = path.join(__dirname, '..', 'screenshots');
const PORT = 5199;

const pages = [
  { name: 'dashboard', path: '/', waitFor: '.MuiCard-root' },
  { name: 'teams', path: '/teams', waitFor: '.MuiCard-root' },
  { name: 'team-detail', path: '/teams/t1', waitFor: '.MuiTabs-root' },
];

async function waitForServer(url, timeout = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    try {
      const response = await fetch(url);
      if (response.ok) return true;
    } catch (e) {
      // Server not ready yet
    }
    await new Promise(r => setTimeout(r, 500));
  }
  throw new Error(`Server at ${url} did not start within ${timeout}ms`);
}

async function takeScreenshots() {
  // Ensure screenshots directory exists
  if (!fs.existsSync(SCREENSHOTS_DIR)) {
    fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
  }

  console.log('Starting Vite dev server...');
  const viteProcess = spawn('npm', ['run', 'start', '--', '--host', '0.0.0.0', '--port', String(PORT)], {
    cwd: __dirname,
    stdio: ['ignore', 'pipe', 'pipe'],
    env: { ...process.env, BROWSER: 'none' },
  });

  viteProcess.stdout.on('data', (data) => {
    console.log(`[vite] ${data}`);
  });

  viteProcess.stderr.on('data', (data) => {
    console.error(`[vite] ${data}`);
  });

  try {
    const baseUrl = `http://localhost:${PORT}`;
    console.log(`Waiting for server at ${baseUrl}...`);
    await waitForServer(baseUrl);
    console.log('Server is ready!');

    console.log(`Launching Chrome from ${CHROME_PATH}...`);
    const browser = await puppeteer.launch({
      executablePath: CHROME_PATH,
      headless: 'new',
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
        '--no-first-run',
        '--no-zygote',
        '--single-process',
        '--disable-extensions',
      ],
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });

    for (const pageConfig of pages) {
      const url = `${baseUrl}${pageConfig.path}`;
      console.log(`Navigating to ${url}...`);

      await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });

      // Wait for specific element to ensure page is loaded
      try {
        await page.waitForSelector(pageConfig.waitFor, { timeout: 10000 });
      } catch (e) {
        console.warn(`Warning: Could not find ${pageConfig.waitFor} on ${pageConfig.name}`);
      }

      // Additional wait for any animations
      await new Promise(r => setTimeout(r, 1000));

      const screenshotPath = path.join(SCREENSHOTS_DIR, `${pageConfig.name}.png`);
      await page.screenshot({ path: screenshotPath, fullPage: false });
      console.log(`Screenshot saved: ${screenshotPath}`);
    }

    await browser.close();
    console.log('All screenshots captured successfully!');
  } finally {
    console.log('Stopping Vite server...');
    viteProcess.kill('SIGTERM');
  }
}

takeScreenshots().catch((err) => {
  console.error('Error taking screenshots:', err);
  process.exit(1);
});
