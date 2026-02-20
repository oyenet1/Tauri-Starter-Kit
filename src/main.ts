/**
 * Company: Bonifade Technologies
 * Developer: Bowofade Oyerinde
 * Email: biz@bowofade.com
 * Date Created: 2026-02-20
 * Last Modified: 2026-02-20
 */

import "./assets/main.css";

import { createApp } from "vue";
import { createPinia } from "pinia";
import { createRouter, createWebHistory } from "vue-router";
import { routes } from "vue-router/auto-routes";
import { MotionPlugin } from "@vueuse/motion";
import ui from "@nuxt/ui/vue-plugin";
import App from "./App.vue";

// Middleware imports
import { authMiddleware } from "@/middleware/auth";
import { guestMiddleware } from "@/middleware/guest";
import { adminMiddleware } from "@/middleware/admin";

const app = createApp(App);

// ─── Pinia ───
const pinia = createPinia();
app.use(pinia);

// ─── Router (file-based via unplugin-vue-router) ───
const router = createRouter({
  history: createWebHistory(),
  routes,
});

// ─── Navigation Guards (middleware system) ───
const middlewareMap: Record<
  string,
  (
    to: import("vue-router").RouteLocationNormalized,
    from: import("vue-router").RouteLocationNormalized,
    next: import("vue-router").NavigationGuardNext,
  ) => void
> = {
  auth: authMiddleware,
  guest: guestMiddleware,
  admin: adminMiddleware,
};

router.beforeEach((to, from, next) => {
  const middleware = to.meta.middleware as string | string[] | undefined;

  if (!middleware) {
    next();
    return;
  }

  const middlewares = Array.isArray(middleware) ? middleware : [middleware];

  // Execute middleware chain
  let index = 0;

  function runNext() {
    if (index >= middlewares.length) {
      next();
      return;
    }

    const current = middlewareMap[middlewares[index]!];
    index++;

    if (current) {
      current(to, from, (arg?: unknown) => {
        if (arg === undefined || arg === true) {
          runNext();
        } else {
          // Middleware redirected or aborted
          next(arg as Parameters<typeof next>[0]);
        }
      });
    } else {
      runNext();
    }
  }

  runNext();
});

app.use(router);

// ─── Nuxt UI ───
// Always start with system color mode detection (follows OS preference).
// VueUse stores the preference in localStorage under 'vueuse-color-scheme'.
// Setting it to 'auto' makes it follow the system light/dark setting.
if (typeof window !== "undefined") {
  localStorage.setItem("vueuse-color-scheme", "auto");
}
app.use(ui);

// ─── @vueuse/motion ───
app.use(MotionPlugin);

app.mount("#app");
