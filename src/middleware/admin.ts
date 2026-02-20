/**
 * Company: Bonifade Technologies
 * Developer: Bowofade Oyerinde
 * Email: biz@bowofade.com
 * Date Created: 2026-02-20
 * Last Modified: 2026-02-20
 */

import type { RouteLocationNormalized, NavigationGuardNext } from "vue-router";
import { useAuthStore } from "@/stores/auth";

/**
 * Admin middleware: Restricts access to admin-only routes.
 * Redirects non-admin users to /dashboard.
 */
export function adminMiddleware(
  _to: RouteLocationNormalized,
  _from: RouteLocationNormalized,
  next: NavigationGuardNext,
) {
  const authStore = useAuthStore();

  if (!authStore.isAuthenticated) {
    next({ path: "/auth/login" });
  } else if (!authStore.isAdmin) {
    next({ path: "/dashboard" });
  } else {
    next();
  }
}
