<template>
  <div class="app-root">
    <NuxtLoadingIndicator color="#46BFB8" />
    <baseSplashScreen v-if="globalStore.splashScreenLoading" />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>


<script setup>
const { locale } = useI18n();
const { dir } = useLocaleDir();
const globalStore = useGlobalStore();
const router = useRouter();
const localeRoute = useLocaleRoute();
const { showErrorToast } = useToast();
import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";

// FCM notification variables
const notify_msg = ref(null);
const alerts = ref([]);
const notification_bell = ref(null);

// Request notification permissions
const requestNotificationPermission = async () => {
  if ('Notification' in window) {
    if (Notification.permission === 'default') {
      const permission = await Notification.requestPermission();
      console.log('Notification permission:', permission);
    } else if (Notification.permission === 'granted') {
      console.log('Notification permission already granted');
    } else {
      console.log('Notification permission denied');
    }
  }
};

useHead({
  htmlAttrs: {
    lang: locale.value,
    dir: dir.value
  }
});
onMounted(() => {
  // Request notification permissions
  requestNotificationPermission();

  // Initialize notification audio
  try {
    notification_bell.value = new Audio('/media/notification-sound.mp3');
    notification_bell.value.volume = 0.5;
    // Preload the audio to avoid autoplay restrictions
    notification_bell.value.load();
  } catch (error) {
    console.log("Could not load notification sound:", error);
    notification_bell.value = null;
  }

  // Only initialize Firebase on client-side
  if (process.client) {
    const firebaseConfig = {
      apiKey: "AIzaSyBYVEIUOeVhf5fnJ2BNJoIPMWEXDTCFPNU",
      authDomain: "thamnha-83192.firebaseapp.com",
      projectId: "thamnha-83192",
      storageBucket: "thamnha-83192.firebasestorage.app",
      messagingSenderId: "233568490840",
      appId: "1:233568490840:web:e6e08fad32f105aa24c12d",
      measurementId: "G-LE3NVGWDBM"
    };

    try {
      initializeApp(firebaseConfig);

      const messaging = getMessaging();
      onMessage(messaging, (payload) => {
        console.log('##########################')
        console.log("Received foreground message:", payload);

        notify_msg.value = payload.notification;
        console.log(notify_msg.value);
        console.log("payload", payload);

        // Show notification using browser's native notification API
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification(payload.notification.title, {
            body: payload.notification.body,
            icon: '/images/mainlogo.png',
            badge: '/images/mainlogo.png'
          });
        }

        setTimeout(() => {
          alerts.value.unshift(notify_msg.value);
          // Try to play sound, but don't fail if it doesn't work
          if (notification_bell.value) {
            notification_bell.value.play().catch(err => {
              console.log("Audio play failed (this is normal for autoplay restrictions):", err);
              // Fallback: try to play with user gesture
              document.addEventListener('click', () => {
                notification_bell.value?.play().catch(() => { });
              }, { once: true });
            });
          }
        }, 50);

        setTimeout(() => {
          alerts.value.splice(-1);
        }, 8000);

        globalStore.isNotified = true;

        if (payload.data?.type == 'block') {
          useCookie('authStore').value = '';
          useCookie('globalStore').value = '';
          setTimeout(() => {
            router.push(localeRoute('/'));
          }, 1000);
          showErrorToast(payload.notification.body);
        }
      });

      getToken(messaging, {
        vapidKey:
          "BF3Z9Ek2xoEfDRx_KUYaPb0TiEEvCJC6Wu5vbVsZ4I3te78pzzlWtidd-mNlGrZLI9mXvtCXphC5zu1iqu1J2w8",
      })
        .then((currentToken) => {
          if (currentToken) {
            console.log("currentToken", currentToken);
            globalStore.handleDeviceID(currentToken);
          } else {
            console.log(
              "No registration token available. Request permission to generate one."
            );
          }
        })
        .catch((err) => {
          console.log("An error occurred while retrieving token. ", err);
        });
    } catch (error) {
      console.error("Firebase initialization error:", error);
    }
  }
})


await globalStore.getCountries();

console.log('globalStore.countries ==> ', globalStore.countries)

</script>

<style>
.container {
  padding-inline: 5%;
}
</style>
