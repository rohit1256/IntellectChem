/**
 * Auth.ts
 * This Auth Component is used for user session management.
 */

import Utils from ".";
import { StoreUtil } from "./store";

// Define constants for access and refresh token keys
const VITE_PUBLIC_ACCESS_TOKEN_KEY =
  import.meta.env.VITE_PUBLIC_ACCESS_TOKEN_KEY || "";
const VITE_PUBLIC_REFRESH_TOKEN_KEY =
  import.meta.env.VITE_PUBLIC_REFRESH_TOKEN_KEY || "";

// Check if the code is running in the browser before using window.location
if (typeof window !== "undefined") {
  // Get the base URL of the site
  const VITE_PUBLIC_SITE_BASEURL = window.location.origin || "/";
}

class AuthUtil {
  /**
   * Fetch and set the details of the logged-in user.
   * @returns Promise with the logged-in user details.
   */
  static async setLoggedUserDetail() {
    return await AuthUtil.getLoggedUserDetail();
  }

  /**
   * Get the details of the logged-in user.
   * @returns Promise with the logged-in user details or undefined if not logged in.
   */
  static async getLoggedUserDetail<TUser>(): Promise<TUser | undefined> {
    return undefined;
  }

  /**
   * Fetch user preferences.
   * @returns Promise with user preferences or null if not available.
   */
  static async fetchPreferences<TPreference>(): Promise<TPreference | null> {
    return null;
  }

  /**
   * Logout the user.
   * @param locally - If true, perform local logout without server interaction.
   * @param navigate - Navigation function to redirect after logout.
   * @returns Promise with a boolean indicating the success of the logout.
   */
  static async logout(
    locally = false,
    navigate?: (path: string) => void
  ): Promise<Boolean> {
    try {
      if (!locally) {
        // Perform server logout actions if needed
        // You can add API call here when backend is ready
        // await fetch('/api/logout', { method: 'POST', headers: AuthUtil.getToken() });
        console.log('Performing server logout...');
      }
    } catch (e) {
      console.error('Error during server logout:', e);
      // Continue with local logout even if server logout fails
    } finally {
      // Remove access and refresh tokens and all cookies
      console.log("Clearing authentication tokens...");
      StoreUtil.removeCookie(VITE_PUBLIC_ACCESS_TOKEN_KEY);
      StoreUtil.removeCookie(VITE_PUBLIC_REFRESH_TOKEN_KEY);
      StoreUtil.removeAllCookies();

      // Clear any user data from localStorage/sessionStorage
      if (typeof window !== 'undefined') {
        localStorage.clear();
        sessionStorage.clear();
      }

      // Navigate to login page
      if (navigate) {
        navigate('/login');
      } else if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }
    return true;
  }

  /**
   * Refresh the access token using the refresh token.
   * @returns Promise with a boolean indicating the success of the token refresh.
   */
  static async refreshToken(): Promise<Boolean> {
    const requestVariables = {
      token: StoreUtil.get(VITE_PUBLIC_REFRESH_TOKEN_KEY),
    };
    return false;
  }

  /**
   * Check if the access token exists.
   * @returns True if the access token exists, otherwise false.
   */
  static isTokenExist() {
    const token = StoreUtil.getCookie(VITE_PUBLIC_ACCESS_TOKEN_KEY);
    return !Utils.isNullOrUndefined(token);
  }

  /**
   * Set the access token in the cookie.
   * @param token - The access token to be set.
   */
  static setToken(token: string) {
    StoreUtil.setCookie(VITE_PUBLIC_ACCESS_TOKEN_KEY, `Bearer ${token}`);
  }

  /**
   * Get the access token from the cookie.
   * @returns Object with Authorization header or an empty object if the token is not present.
   */
  static getToken(): object {
    const token: any = StoreUtil.getCookie(VITE_PUBLIC_ACCESS_TOKEN_KEY);
    // console.log("Retrieved token:", token, typeof token);
    return token ? { Authorization: token } : {};
  }
}

export { AuthUtil as default };
