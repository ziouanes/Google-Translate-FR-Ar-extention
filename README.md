# FR → AR Selection Translator (Chrome Extension)

Translate selected French text to Arabic directly on any web page.

## Features

- Select text with the mouse on any HTML page
- Instant popup near selection
- French (`fr`) → Arabic (`ar`) translation
- Lightweight Manifest V3 extension

## Project Structure

- `manifest.json` — extension configuration (MV3)
- `test.js` — content script (selection detection + popup UI)
- `background.js` — service worker (translation request)

## How It Works

1. User selects text on a page.
2. Content script captures the selected text.
3. A floating popup is shown with loading state.
4. Content script sends a message to background service worker.
5. Service worker calls Google translate endpoint and returns translated text.
6. Popup updates with Arabic translation.

## Installation (Developer Mode)

1. Open Chrome/Edge extensions page:
   - Chrome: `chrome://extensions`
   - Edge: `edge://extensions`
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Select this folder.
5. Open any page and select French text.

## Permissions

- `storage`
- Host permission for:
  - `https://translate.googleapis.com/*`

## Notes

- This extension is intended for personal/developer use.
- Translation quality depends on external service response.
- If translation is blocked by network policy/CORS, popup shows an error.

## License

MIT
