import type playwright from 'playwright-chromium';
export declare function readLaunchOptionsFromProject(): Promise<playwright.LaunchOptions>;
/**
 * Signs in and waits until the redirects behind frontdoor.jsp are done.
 * Lightning keeps connections open, so waiting for "networkidle" never ends there.
 */
export declare function login(page: playwright.Page, auth: {
    instanceUrl: string;
    accessToken: string;
}, timeout?: number): Promise<void>;
