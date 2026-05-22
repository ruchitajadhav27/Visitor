// public/sw.js

// Background me jab Spring Boot se push signal aayega, toh yeh trigger hoga
self.addEventListener('push', function(event) {
  // Default values agar kuch bhi data na mile
  let title = '⏰ TIME IS UP!';
  let body = 'Meeting has concluded.';

  if (event.data) {
    try {
      // Pehle try karenge pure JSON parse karne ka
      const rawData = event.data.text();
      console.log("📥 Raw push data received in Service Worker:", rawData);
      
      const parsedData = JSON.parse(rawData);
      
      // Java backend se bhej rahe hain title aur body
      if (parsedData.title) title = parsedData.title;
      if (parsedData.body) body = parsedData.body;
      
    } catch (e) {
      // Agar JSON nahi hai (jaise DevTools ka manual string), toh pure text ko body bana do
      console.log("Fallback to text parsing due to:", e);
      body = event.data.text();
    }
  }

  const options = {
    body: body,
    icon: '/favicon.svg', // Aapki app ka logo ya icon
    badge: '/favicon.svg',
    vibrate: [300, 100, 300], // Mobile/Device vibration pattern
    data: { dateOfArrival: Date.now() },
    actions: [
      { action: 'open', title: 'Open Dashboard' },
      { action: 'close', title: 'Dismiss' }
    ]
  };

  // Device par notification show karo
  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

// Jab user notification box par click karega tab dashboard kholne ke liye
self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  if (event.action !== 'close') {
    event.waitUntil(
      clients.openWindow('/') // Yeh user ko aapke website ke main page par le jayega
    );
  }
});