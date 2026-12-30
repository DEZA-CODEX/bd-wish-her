/**
 * Keep-alive script that pings the configured server URL every 20 minutes.
 *
 * Usage:
 *   APP_URL="https://your-app.example.com" npm run keep-alive
 *   node scripts/keep-alive.mjs https://your-app.example.com
 *
 * Optional:
 *   KEEP_ALIVE_INTERVAL_MINUTES=20 node scripts/keep-alive.mjs https://your-app.example.com
 */

const rawUrl = process.argv[2] || process.env.APP_URL;

if (!rawUrl || rawUrl === 'MY_APP_URL') {
  console.error(
    'Please provide a server URL via CLI argument or APP_URL environment variable.\n' +
      'Example: node scripts/keep-alive.mjs https://your-app.example.com'
  );
  process.exit(1);
}

let targetUrl;
try {
  targetUrl = new URL(rawUrl);
  if (targetUrl.protocol !== 'http:' && targetUrl.protocol !== 'https:') {
    throw new Error('Only http and https URLs are supported.');
  }
} catch (err) {
  console.error(`Invalid URL "${rawUrl}": ${err.message}`);
  process.exit(1);
}

const intervalMinutes = Number(process.env.KEEP_ALIVE_INTERVAL_MINUTES) || 20;
const intervalMs = Math.max(1, intervalMinutes) * 60 * 1000;
const timeoutMs = 15_000;

async function ping() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  const timestamp = new Date().toISOString();

  try {
    const res = await fetch(targetUrl, {
      method: 'GET',
      signal: controller.signal,
      headers: { 'User-Agent': 'keep-alive-pinger/1.0' },
    });
    console.log(`[${timestamp}] ${targetUrl.href} -> ${res.status} ${res.statusText}`);
  } catch (err) {
    console.error(`[${timestamp}] ${targetUrl.href} -> ERROR: ${err.message}`);
  } finally {
    clearTimeout(timeout);
  }
}

console.log(`Keep-alive started for ${targetUrl.href} (every ${intervalMinutes} min)`);
await ping();

const timer = setInterval(ping, intervalMs);

const shutdown = () => {
  clearInterval(timer);
  console.log('Keep-alive stopped.');
  process.exit(0);
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
