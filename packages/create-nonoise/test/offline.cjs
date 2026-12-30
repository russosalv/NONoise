// Also usable with NODE_OPTIONS=--require=<absolute path> for child Node processes.
const originalFetch = globalThis.fetch;
globalThis.fetch = async (input, options) => {
  const url = new URL(typeof input === 'string' || input instanceof URL ? input : input.url);
  if (url.protocol !== 'http:' || url.hostname !== '127.0.0.1') {
    throw new Error(`Offline test blocked fetch: ${url.origin}`);
  }
  // Manual redirects prevent a loopback fixture from redirecting to a live route.
  return originalFetch(input, { ...options, redirect: 'error' });
};
