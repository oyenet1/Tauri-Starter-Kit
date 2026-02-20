/**
 * Company: Bonifade Technologies
 * Developer: Bowofade Oyerinde
 * Email: biz@bowofade.com
 * Date Created: 2026-02-20
 * Last Modified: 2026-02-20
 */

import Bowser from "bowser";

interface DeviceInfo {
  browser: {
    name: string;
    version: string;
  };
  os: {
    name: string;
    version: string;
  };
  platform: {
    type: string;
  };
  isMobile: boolean;
  isDesktop: boolean;
  isTablet: boolean;
}

/**
 * Composable for detecting browser, OS, and platform information.
 * Lightweight wrapper around bowser (~4.8KB gzip).
 *
 * Usage:
 * ```ts
 * const { browser, os, platform, isMobile, isDesktop, isTablet } = useDevice()
 * ```
 */
export function useDevice(): DeviceInfo {
  const parser = Bowser.getParser(window.navigator.userAgent);
  const result = parser.getResult();

  return reactive<DeviceInfo>({
    browser: {
      name: result.browser.name ?? "Unknown",
      version: result.browser.version ?? "0",
    },
    os: {
      name: result.os.name ?? "Unknown",
      version: result.os.version ?? "0",
    },
    platform: {
      type: result.platform.type ?? "desktop",
    },
    isMobile: result.platform.type === "mobile",
    isDesktop:
      result.platform.type === "desktop" || result.platform.type === undefined,
    isTablet: result.platform.type === "tablet",
  });
}
