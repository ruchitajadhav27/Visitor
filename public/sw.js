self.addEventListener("install", (event) => {
  console.log("✅ SW Installed");
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  console.log("✅ SW Activated");
  event.waitUntil(clients.claim());
});

self.addEventListener("message", (event) => {
  console.log("📨 Message received in SW");

  self.registration.showNotification(
    event.data.title,
    {
      body: event.data.body,
      requireInteraction: true,
      silent: false,
      vibrate: [200, 100, 200],
      icon: "/favicon.svg"
    }
  );
});

self.addEventListener("push", (event) => {
  console.log("📩 Push received!");

  let title = "🚀 PUSH RECEIVED";
  let body = "Default push body";

  try {
    if (event.data) {
      const text = event.data.text();
      console.log("📦 RAW PUSH:", text);

      const parsed = JSON.parse(text);

      title = parsed.title || title;
      body = parsed.body || body;
    }
  } catch (err) {
    console.error("❌ Push parse failed:", err);
  }

  event.waitUntil(
    self.registration.showNotification(title, {
      body,
      requireInteraction: true,
      silent: false,
      vibrate: [200, 100, 200],
      icon: "/favicon.svg",
      badge: "/favicon.svg"
    })
  );
});