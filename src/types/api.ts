/**
 * Company: Bonifade Technologies
 * Developer: Bowofade Oyerinde
 * Email: biz@bowofade.com
 * Date Created: 2026-02-20
 * Last Modified: 2026-02-20
 */

/**
 * Standardized API response types matching the backend format.
 *
 * Success: { success: true, message: string, data: T }
 * Error:   { success: false, message: string, errors?: Record<string, string> }
 */

export interface ApiSuccessResponse<T = unknown> {
  success: true;
  message: string;
  data: T;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  /** Present on 422 validation errors: { field_name: "error message" } */
  errors?: Record<string, string>;
}

export type ApiResponse<T = unknown> = ApiSuccessResponse<T> | ApiErrorResponse;

/**
 * FormError compatible with Nuxt UI's UForm.setErrors()
 */
export interface FormError {
  name: string;
  message: string;
}

/**
 * Converts backend 422 validation errors to Nuxt UI FormError[] format.
 *
 * Input:  { password: "invalid password", phone: "phone must be unique" }
 * Output: [{ name: "password", message: "invalid password" }, { name: "phone", message: "phone must be unique" }]
 */
export function mapApiErrorsToFormErrors(
  errors: Record<string, string>,
): FormError[] {
  return Object.entries(errors).map(([name, message]) => ({
    name,
    message,
  }));
}
