// src/useWebPush.js
import { useEffect } from "react";
import axios from "axios";
import API_URL from "./api"; // Sahi path ensure karein (e.g., "./api" ya "../api")

function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - base64String.length % 4) % 4);
  const base64 = (base64String + padding).replace(/\-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

export default function useWebPush() {
  useEffect(() => {
    const registerPush = async () => {
      const userEmail = localStorage.getItem("userEmail");
      
      // Agar user login nahi hai, toh token generate nahi karenge
      if (!userEmail) {
        console.log("⚠️ No userEmail found in localStorage. Skipping Web Push registration.");
        return;
      }

      if ('serviceWorker' in navigator && 'PushManager' in window) {
        try {
          // 1. Service worker file register karo
          const registration = await navigator.serviceWorker.register('/sw.js');
          console.log("✅ Service Worker registered successfully.");
          
          // 2. Desktop notification ki permission mango
          const permission = await Notification.requestPermission();
          
          if (permission === 'granted') {
            // 3. Public VAPID Key
            const PUBLIC_VAPID_KEY = "BFPvV33eYXqMULaMcRCQp6CZpO_5ZP7PBaCkto-kfCKaQLeLFx3dD29EK2d0l5k5nJuH9OoGICBNnX-6LC7CIA8";
            
            const subscription = await registration.pushManager.subscribe({
              userVisibleOnly: true,
              applicationServerKey: urlBase64ToUint8Array(PUBLIC_VAPID_KEY)
            });

            // 🛠️ FLAT STRUCTURE CONVERSION FOR SPRING BOOT MONGODB
            const p256dh = btoa(String.fromCharCode.apply(null, new Uint8Array(subscription.getKey('p256dh'))));
            const auth = btoa(String.fromCharCode.apply(null, new Uint8Array(subscription.getKey('auth'))));

            // Spring Boot model class ke variables ke hisab se object banaya
            const payload = {
              email: userEmail.trim(),
              endpoint: subscription.endpoint,
              p256dh: p256dh,
              auth: auth
            };

            console.log("🚀 Sending token payload to backend:", payload);

            // 4. Axios POST Request
            const response = await axios.post(`${API_URL}/api/notifications/save-token`, payload);
            
            console.log("⭐ Web Push Setup Status:", response.data);
          } else {
            console.warn("❌ Permission for notifications was denied by user.");
          }
        } catch (err) {
          console.error("❌ Service worker enrollment failed:", err);
        }
      }
    };

    registerPush();
  }, []);
}