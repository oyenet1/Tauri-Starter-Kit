/**
 * Company: Bonifade Technologies
 * Developer: Bowofade Oyerinde
 * Email: biz@bowofade.com
 * Date Created: 2026-02-20
 * Last Modified: 2026-02-20
 */

import { defineStore } from "pinia";
import type { User } from "@/types/auth";

// Re-export for backward compatibility
export type { User } from "@/types/auth";

/**
 * Auth store using Pinia Setup Store pattern.
 * Stubbed actions — ready to wire to a real API.
 */
export const useAuthStore = defineStore("auth", () => {
  const user = ref<User | null>(null);
  const token = ref<string | null>(null);

  const isAuthenticated = computed(() => !!token.value);
  const isAdmin = computed(() => user.value?.role === "admin");

  function setAuth(userData: User, authToken: string) {
    user.value = userData;
    token.value = authToken;
  }

  function clearAuth() {
    user.value = null;
    token.value = null;
  }

  /**
   * Stub: Login action.
   * Wire this to your API endpoint.
   */
  async function login(_email: string, _password: string) {
    // TODO: Call your backend API
    // const api = useApiRequest({ baseUrl: 'http://localhost:3000/api' })
    // const result = await api.execute<{ user: User, token: string }>('/auth/login', {
    //   method: 'POST',
    //   body: { email, password }
    // })
    // if (result.success) setAuth(result.data.user, result.data.token)
    // return result
  }

  /**
   * Stub: Register action.
   */
  async function register(
    _name: string,
    _email: string,
    _password: string,
    _password_confirmation: string,
  ) {
    // TODO: Wire to API
  }

  /**
   * Stub: Forgot password — send OTP.
   */
  async function forgotPassword(_email: string) {
    // TODO: Wire to API
  }

  /**
   * Stub: Reset password with OTP/token.
   */
  async function resetPassword(
    _token: string,
    _password: string,
    _password_confirmation: string,
  ) {
    // TODO: Wire to API
  }

  /**
   * Logout: clear auth state.
   */
  function logout() {
    clearAuth();
  }

  return {
    user,
    token,
    isAuthenticated,
    isAdmin,
    setAuth,
    clearAuth,
    login,
    register,
    forgotPassword,
    resetPassword,
    logout,
  };
});
