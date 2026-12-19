import axios from 'axios';

const urlBase64ToUint8Array = (base64String) => {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  return Uint8Array.from([...rawData].map((char) => char.charCodeAt(0)));
};

const getServiceWorkerRegistration = async () => {
  let registration = await navigator.serviceWorker.getRegistration();
  if (!registration) {
    registration = await navigator.serviceWorker.register('/sw.js');
  }

  // Timeout after 8 seconds so the button never hangs on "Enabling..." forever
  const readyPromise = navigator.serviceWorker.ready;
  const timeoutPromise = new Promise((_, reject) =>
    setTimeout(
      () => reject(new Error('Service worker took too long to activate. Try refreshing the page.')),
      8000
    )
  );

  return Promise.race([readyPromise, timeoutPromise]);
};

export const subscribeToPush = async (backendUrl) => {
  if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
    throw new Error('Push notifications are not supported on this browser.');
  }

  const vapidPublicKey = import.meta.env.VITE_VAPID_PUBLIC_KEY;
  if (!vapidPublicKey) {
    throw new Error('Missing VITE_VAPID_PUBLIC_KEY in frontend .env');
  }

  const permission = await Notification.requestPermission();
  if (permission !== 'granted') {
    throw new Error('Notification permission was denied.');
  }

  const registration = await getServiceWorkerRegistration();

  let subscription = await registration.pushManager.getSubscription();
  if (!subscription) {
    subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(vapidPublicKey),
    });
  }

  axios.defaults.withCredentials = true;
  const { data } = await axios.post(`${backendUrl}/api/notifications/subscribe`, {
    subscription,
  });

  return data;
};
