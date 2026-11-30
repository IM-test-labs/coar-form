/* Minimal service worker so browsers offer "Install". It does not cache anything:
   every page load goes to the network, so colleagues always get the latest version. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
