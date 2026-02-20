/**
 * Company: Bonifade Technologies
 * Developer: Bowofade Oyerinde
 * Email: biz@bowofade.com
 * Date Created: 2026-02-20
 * Last Modified: 2026-02-20
 */

import type { ApiResponse, ApiErrorResponse, FormError } from "@/types/api";
import { mapApiErrorsToFormErrors } from "@/types/api";

interface UseApiRequestOptions {
  /** Base URL for the API. Defaults to empty string (relative). */
  baseUrl?: string;
  /** Default headers to include in every request. */
  headers?: Record<string, string>;
}

interface RequestOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  headers?: Record<string, string>;
}

/**
 * Composable to make typed API requests with automatic 422 validation error mapping.
 *
 * Usage:
 * ```ts
 * const api = useApiRequest({ baseUrl: 'http://localhost:3000/api' })
 * const form = useTemplateRef('form')
 *
 * async function onSubmit(event: FormSubmitEvent<Schema>) {
 *   const result = await api.execute<LoginResponse>('/auth/login', {
 *     method: 'POST',
 *     body: event.data,
 *   })
 *
 *   if (!result.success && result.errors) {
 *     // Auto-map 422 errors to form fields
 *     form.value?.setErrors(api.formErrors.value)
 *     return
 *   }
 *
 *   // Handle success
 *   console.log(result.data)
 * }
 * ```
 */
export function useApiRequest(options: UseApiRequestOptions = {}) {
  const { baseUrl = "", headers: defaultHeaders = {} } = options;

  const loading = ref(false);
  const error = ref<string | null>(null);
  const formErrors = ref<FormError[]>([]);
  const toast = useToast();

  async function execute<T = unknown>(
    endpoint: string,
    requestOptions: RequestOptions = {},
  ): Promise<ApiResponse<T>> {
    const { method = "GET", body, headers: reqHeaders = {} } = requestOptions;

    loading.value = true;
    error.value = null;
    formErrors.value = [];

    try {
      const response = await fetch(`${baseUrl}${endpoint}`, {
        method,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          ...defaultHeaders,
          ...reqHeaders,
        },
        ...(body ? { body: JSON.stringify(body) } : {}),
      });

      const result = (await response.json()) as ApiResponse<T>;

      if (!result.success) {
        const errorResult = result as ApiErrorResponse;
        error.value = errorResult.message;

        // Map 422 validation errors to form-compatible format
        if (response.status === 422 && errorResult.errors) {
          formErrors.value = mapApiErrorsToFormErrors(errorResult.errors);
        } else {
          // Non-422 errors: show toast notification
          toast.add({
            title: "Error",
            description: errorResult.message,
            color: "error",
          });
        }
      }

      return result;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "An unexpected error occurred";
      error.value = message;

      toast.add({
        title: "Network Error",
        description: message,
        color: "error",
      });

      return {
        success: false,
        message,
      } as ApiErrorResponse;
    } finally {
      loading.value = false;
    }
  }

  return {
    loading: readonly(loading),
    error: readonly(error),
    formErrors: readonly(formErrors),
    execute,
  };
}
