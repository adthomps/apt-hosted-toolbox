// Main Worker entry: routes requests to handler functions for each endpoint
// Import handler functions from each file
import { handleRequest as handleReceiptGet } from './receipt-get.js';
import { handleRequest as handleReceiptPost } from './receipt-post.js';
import { handleRequest as handleRelay } from './relay.js';
import { handleRequest as handleSilent } from './silent.js';

addEventListener('fetch', event => {
  event.respondWith(router(event.request));
});

async function router(request) {
  const url = new URL(request.url);
  const { pathname } = url;

  // Route based on path and method
  if (pathname === '/api/receipt-get' && request.method === 'GET') {
    return handleReceiptGet(request);
  }
  if (pathname === '/api/receipt-post' && request.method === 'POST') {
    return handleReceiptPost(request);
  }
  if (pathname === '/api/relay' && request.method === 'POST') {
    return handleRelay(request);
  }
  if (pathname === '/api/silent-post' && request.method === 'POST') {
    return handleSilent(request);
  }
  return new Response('Not Found', { status: 404 });
}
