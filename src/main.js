import { createApp } from "vue";
import App from "./App.vue";
import "./style.css";
import { initAnalytics } from "./analytics.js";

createApp(App).mount("#app");

initAnalytics();
