/**
 * Company: Bonifade Technologies
 * Developer: Bowofade Oyerinde
 * Email: biz@bowofade.com
 * Date Created: 2026-02-20
 * Last Modified: 2026-02-20
 */

/**
 * User model — shared across stores, pages, and API calls.
 */
export interface User {
  id: number;
  name: string;
  email: string;
  role: "user" | "admin";
}

/**
 * Auth response payload from login/register endpoints.
 */
export interface AuthPayload {
  user: User;
  token: string;
}
