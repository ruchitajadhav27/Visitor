// src/useWebPush.js
import { useEffect, useRef } from "react"; // 🌟 Added useRef
import axios from "axios";
import API_URL from "./api";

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
  const isRunning = useRef(false); // 🌟 Lock to prevent concurrent execution

  useEffect(() => {
    const registerPush = async () => {
      // Return early if already in progress
      if (isRunning.current) return;
      isRunning.current = true;

      const userEmail = localStorage.getItem("userEmail");
      if (!userEmail) {
        console.log("⚠️ No userEmail found in localStorage. Skipping Web Push registration.");
        isRunning.current = false;
        return;
      }

      if ('serviceWorker' in navigator && 'PushManager' in window) {
        try {
          const registration = await navigator.serviceWorker.register('/sw.js');

              await navigator.serviceWorker.ready;
              console.log("✅ Service Worker ready");
          
          const permission = await Notification.requestPermission();
          
          if (permission === 'granted') {
            const PUBLIC_VAPID_KEY = "BFPvV33eYXqMULaMcRCQp6CZpO_5ZP7PBaCkto-kfCKaQLeLFx3dD29EK2d0l5k5nJuH9OoGICBNnX-6LC7CIA8";
            
            let subscription = await registration.pushManager.getSubscription();

              if (!subscription) {
                subscription = await registration.pushManager.subscribe({
                  userVisibleOnly: true,
                  applicationServerKey: urlBase64ToUint8Array(PUBLIC_VAPID_KEY)
                });
              }

              console.log("📩 Browser subscription:", subscription);

            const p256dh = btoa(
              String.fromCharCode(
                ...new Uint8Array(subscription.getKey("p256dh"))
              )
            );

            const auth = btoa(
              String.fromCharCode(
                ...new Uint8Array(subscription.getKey("auth"))
              )
            );

            const payload = {
              email: userEmail.trim(),
              endpoint: subscription.endpoint,
              p256dh: p256dh,
              auth: auth
            };

            console.log("🚀 Sending token payload to backend:", payload);
            const response = await axios.post(`${API_URL}/api/notifications/save-token`, payload);
            console.log("⭐ Web Push Setup Status:", response.data);
          } else {
            console.warn("❌ Permission for notifications was denied by user.");
          }
        } catch (err) {
          console.error("❌ Service worker enrollment failed:", err);
        } finally {
          isRunning.current = false; // Reset lock state when fully done
        }
      }
    };

    registerPush();
  }, []);
}