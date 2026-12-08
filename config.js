// Uchamiz sozlamalari
// API_URL bo'sh bo'lsa, ilova namunaviy (demo) ma'lumotlar bilan ishlaydi.
// Cloudflare Worker'ni joylagandan keyin uning manzilini shu yerga yozing, masalan:
//   API_URL: "https://uchamiz-api.ismingiz.workers.dev"
window.UCHAMIZ_CONFIG = {
  API_URL: "",
  USD_RATE: 12650 // 1 dollar necha so'm (narxlarni so'mga o'girish uchun)
};
