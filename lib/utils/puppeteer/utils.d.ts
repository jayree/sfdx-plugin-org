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
/**
 * Escapes the colons of Visualforce ids (e.g. "#configurecountry:form:save") for use in a CSS selector.
 * Backslashes are escaped too, so that they can not cancel the escaping of a following character.
 */
export declare function escapeSelector(selector: string): string;
