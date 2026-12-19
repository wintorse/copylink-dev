import {
  E2E_FIXTURE_URL,
  HTTP_SITE_FIXTURE_URL,
  expect,
  gotoWithRetry,
  readClipboardHtml,
  readClipboardText,
  test,
  triggerCommand,
} from "./fixtures";

/**
 * Tests for HTTP (non-HTTPS) pages.
 *
 * On HTTP pages, navigator.clipboard is unavailable (requires a secure context).
 * The extension falls back to document.execCommand('copy') via ClipboardEvent.
 *
 * navigator.clipboard cannot be used in HTTP page contexts to verify clipboard
 * contents. Instead, a separate HTTPS page (clipboardPage) is opened alongside
 * the HTTP page: the command is triggered on the HTTP page, and clipboard
 * contents are read back from the HTTPS page.
 */
test.describe("HTTP site (navigator.clipboard unavailable)", () => {
  const HTTP_URL = HTTP_SITE_FIXTURE_URL;
  const HTTP_TITLE = "Test Title";

  test("copy-link copies title as text and HTML anchor", async ({
    sw,
    context,
  }) => {
    // Given: An HTTP page and an HTTPS page for reading the clipboard are open.
    const httpPage = await context.newPage();
    await gotoWithRetry(httpPage, HTTP_URL, {
      waitUntil: "domcontentloaded",
      timeout: 10_000,
    });
    expect(await httpPage.evaluate(() => window.isSecureContext)).toBe(false);

    // Open an HTTPS page to read clipboard, since navigator.clipboard
    // is unavailable in the HTTP page context.
    const clipboardPage = await context.newPage();
    await clipboardPage.goto(E2E_FIXTURE_URL, {
      waitUntil: "domcontentloaded",
    });

    // When: The copy-link command is executed on the HTTP page.
    await triggerCommand(sw, httpPage, "copy-link");

    // Then: The HTTPS page can read a Markdown link and an HTML anchor.
    const text = await readClipboardText(clipboardPage);
    expect(text).toBe(`[${HTTP_TITLE}](${httpPage.url()}) `);

    const html = await readClipboardHtml(clipboardPage);
    expect(html).not.toBeNull();
    expect(html).toContain(HTTP_TITLE);
    expect(html).toContain("copylink-dev.test");
    expect(html).toContain("</a>");
  });

  test("copy-title copies plain text title", async ({ sw, context }) => {
    // Given: An HTTP page and an HTTPS page for reading the clipboard are open.
    const httpPage = await context.newPage();
    await gotoWithRetry(httpPage, HTTP_URL, {
      waitUntil: "domcontentloaded",
      timeout: 10_000,
    });
    expect(await httpPage.evaluate(() => window.isSecureContext)).toBe(false);

    const clipboardPage = await context.newPage();
    await clipboardPage.goto(E2E_FIXTURE_URL, {
      waitUntil: "domcontentloaded",
    });

    // When: The copy-title command is executed on the HTTP page.
    await triggerCommand(sw, httpPage, "copy-title");

    // Then: The HTTPS page reads only the HTTP page title as plain text.
    const text = await readClipboardText(clipboardPage);
    expect(text).toBe(HTTP_TITLE);
  });

  test("copy-link-for-slack copies markdown text and HTML anchor", async ({
    sw,
    context,
  }) => {
    // Given: An HTTP page and an HTTPS page for reading the clipboard are open.
    const httpPage = await context.newPage();
    await gotoWithRetry(httpPage, HTTP_URL, {
      waitUntil: "domcontentloaded",
      timeout: 10_000,
    });
    expect(await httpPage.evaluate(() => window.isSecureContext)).toBe(false);

    const clipboardPage = await context.newPage();
    await clipboardPage.goto(E2E_FIXTURE_URL, {
      waitUntil: "domcontentloaded",
    });

    // When: The copy-link-for-slack command is executed on the HTTP page.
    await triggerCommand(sw, httpPage, "copy-link-for-slack");

    // Then: The HTTPS page reads a Markdown link as text and an HTML anchor.
    const text = await readClipboardText(clipboardPage);
    // copylink-dev.test is not a recognized site, so no emoji prefix
    expect(text).toContain(`[${HTTP_TITLE}]`);
    expect(text).toContain("copylink-dev.test");

    const html = await readClipboardHtml(clipboardPage);
    expect(html).not.toBeNull();
    expect(html).toContain(HTTP_TITLE);
    expect(html).toContain("</a>");
  });
});
