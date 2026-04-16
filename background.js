chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type !== 'TRANSLATE_FR_AR') return;

  const text = String(message.text || '').trim();
  if (!text) {
    sendResponse({ error: 'No text selected' });
    return;
  }

  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=fr&tl=ar&dt=t&q=${encodeURIComponent(text)}`;

  fetch(url)
    .then((res) => {
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      return res.json();
    })
    .then((data) => {
      const translation = Array.isArray(data?.[0])
        ? data[0].map((item) => item?.[0] || '').join('')
        : '';

      sendResponse({ translation: translation || '' });
    })
    .catch(() => {
      sendResponse({ error: 'Translation service unavailable' });
    });

  return true;
});
