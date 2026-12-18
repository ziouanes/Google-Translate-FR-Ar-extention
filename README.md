# FR to AR Selection Translator (Chrome Extension)

A lightweight Manifest V3 browser extension that translates selected French text to Arabic directly on any web page.

## Features

- Select text with the mouse on any web page to translate it
- Popup displayed next to the selection, showing the original text and the Arabic translation
- French (`fr`) to Arabic (`ar`) translation through the Google Translate endpoint
- Right-to-left layout for the Arabic result, with an Arabic loading message
- Long selections are truncated to 700 characters before translation
- Popup closes with its close button, when clicking outside it, when the selection is cleared or when the page is scrolled
- Popup is kept inside the visible area of the page

## Tech Stack

- JavaScript (no framework, no build step)
- Chrome Extensions Manifest V3 (content script + background service worker)

## Project Structure

- `manifest.json`: extension configuration (MV3)
- `test.js`: content script (selection detection and popup UI)
- `background.js`: service worker (translation request)

## How It Works

1. The user selects text on a page.
2. The content script captures the selected text on mouse release.
3. A floating popup is shown with a loading message.
4. The content script sends a `TRANSLATE_FR_AR` message to the background service worker.
5. The service worker calls the Google Translate endpoint (`translate.googleapis.com`) and returns the translated text.
6. The popup updates with the Arabic translation, or with an error message if the request fails.

## Installation (Developer Mode)

1. Open the extensions page of your browser:
   - Chrome: `chrome://extensions`
   - Edge: `edge://extensions`
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Select this folder.
5. Open any page and select French text.

## Permissions

- `storage`
- Host permission for `https://translate.googleapis.com/*`
- The content script runs on all URLs (`<all_urls>`)

## Notes

- This extension is intended for personal and development use.
- Translation quality depends on the external service response.
- If the translation request is blocked (network policy, service unavailable), the popup shows an error message.
