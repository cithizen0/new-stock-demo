import fs from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { chromium } from 'playwright';

const DEFAULT_CONFIG = {
  userDataDir: '.shopee-profile',
  outputDir: 'exports/ads-export',
  startUrl: 'https://seller.shopee.co.th/',
  reportUrl: '',
  waitForManualLogin: true,
  selectors: {
    dateRangeButton: '',
    dayPresetOption: '',
    applyButton: '',
    exportButton: ''
  }
};

function parseArgs(argv) {
  const args = { configPath: 'scripts/ads-export.config.json', headed: true };
  for (let i = 0; i < argv.length; i += 1) {
    const value = argv[i];
    if (value === '--config' && argv[i + 1]) {
      args.configPath = argv[i + 1];
      i += 1;
      continue;
    }
    if (value === '--headless') {
      args.headed = false;
      continue;
    }
    if (value === '--headed') {
      args.headed = true;
      continue;
    }
    if (value === '--no-manual-login') {
      args.manualLogin = false;
    }
  }
  return args;
}

async function readJsonIfExists(filePath) {
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    return JSON.parse(raw);
  } catch (error) {
    if (error?.code === 'ENOENT') {
      return null;
    }
    throw error;
  }
}

function mergeConfig(baseConfig, overrideConfig) {
  return {
    ...baseConfig,
    ...overrideConfig,
    selectors: {
      ...baseConfig.selectors,
      ...(overrideConfig?.selectors ?? {})
    }
  };
}

function timestampForFileName(date = new Date()) {
  return date.toISOString().replace(/[:.]/g, '-');
}

async function ensureDir(dirPath) {
  await fs.mkdir(dirPath, { recursive: true });
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const projectRoot = process.cwd();
  const configPath = path.resolve(projectRoot, args.configPath);
  const fileConfig = (await readJsonIfExists(configPath)) ?? {};
  const config = mergeConfig(DEFAULT_CONFIG, fileConfig);
  const headed = args.headed;
  const manualLogin = args.manualLogin ?? config.waitForManualLogin;

  const userDataDir = path.resolve(projectRoot, config.userDataDir);
  const outputDir = path.resolve(projectRoot, config.outputDir);
  await ensureDir(userDataDir);
  await ensureDir(outputDir);

  const context = await chromium.launchPersistentContext(userDataDir, {
    headless: !headed,
    acceptDownloads: true
  });

  try {
    const page = context.pages()[0] ?? (await context.newPage());
    await page.goto(config.startUrl, { waitUntil: 'domcontentloaded' });

    if (manualLogin) {
      console.log('Login to Shopee in the opened browser, then press Enter here to continue.');
      await new Promise((resolve) => {
        process.stdin.resume();
        process.stdin.setEncoding('utf8');
        process.stdin.once('data', () => resolve());
      });
    }

    if (config.reportUrl) {
      await page.goto(config.reportUrl, { waitUntil: 'domcontentloaded' });
    }

    if (config.selectors.dateRangeButton) {
      await page.locator(config.selectors.dateRangeButton).click();
    }
    if (config.selectors.dayPresetOption) {
      await page.locator(config.selectors.dayPresetOption).click();
    }
    if (config.selectors.applyButton) {
      await page.locator(config.selectors.applyButton).click();
    }

    if (!config.selectors.exportButton) {
      throw new Error('Missing selectors.exportButton in scripts/ads-export.config.json');
    }

    const exportPathPromise = page.waitForEvent('download');
    await page.locator(config.selectors.exportButton).click();
    const download = await exportPathPromise;

    const fileName = download.suggestedFilename() || `shopee-ads-${timestampForFileName()}.xlsx`;
    const finalPath = path.join(outputDir, fileName);
    await download.saveAs(finalPath);

    console.log(JSON.stringify({ ok: true, file: finalPath }, null, 2));
  } finally {
    await context.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
