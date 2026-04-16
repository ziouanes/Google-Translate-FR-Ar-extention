(() => {
	'use strict';

	const POPUP_ID = 'fr-ar-translate-popup';
	const MAX_TEXT_LENGTH = 700;

	function removePopup() {
		const existing = document.getElementById(POPUP_ID);
		if (existing) existing.remove();
	}

	function getSelectionText() {
		const selected = window.getSelection();
		if (!selected) return '';
		return selected.toString().trim();
	}

	function createPopup(x, y, text) {
		removePopup();

		const popup = document.createElement('div');
		popup.id = POPUP_ID;
		popup.style.cssText = `
			position: fixed;
			left: ${x}px;
			top: ${y}px;
			z-index: 2147483647;
			max-width: 360px;
			background: #ffffff;
			border: 1px solid #d0d7de;
			border-radius: 10px;
			box-shadow: 0 10px 28px rgba(0,0,0,0.2);
			padding: 10px;
			font-family: Segoe UI, Arial, sans-serif;
			color: #1f2328;
			direction: rtl;
		`;

		popup.innerHTML = `
			<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;direction:ltr;">
				<strong style="font-size:12px;color:#57606a;">FR → AR</strong>
				<button id="fr-ar-close" style="border:none;background:transparent;cursor:pointer;font-size:16px;line-height:1;color:#57606a;">×</button>
			</div>
			<div style="direction:ltr;font-size:12px;color:#57606a;margin-bottom:6px;white-space:pre-wrap;">${escapeHtml(text)}</div>
			<div id="fr-ar-result" style="font-size:14px;line-height:1.6;min-height:22px;">جاري الترجمة...</div>
		`;

		document.body.appendChild(popup);

		const closeBtn = popup.querySelector('#fr-ar-close');
		if (closeBtn) {
			closeBtn.addEventListener('click', removePopup);
		}

		keepInsideViewport(popup);
		return popup;
	}

	function keepInsideViewport(el) {
		const margin = 8;
		const rect = el.getBoundingClientRect();
		let left = rect.left;
		let top = rect.top;

		if (rect.right > window.innerWidth - margin) {
			left = Math.max(margin, window.innerWidth - rect.width - margin);
		}
		if (rect.bottom > window.innerHeight - margin) {
			top = Math.max(margin, window.innerHeight - rect.height - margin);
		}
		if (rect.left < margin) left = margin;
		if (rect.top < margin) top = margin;

		el.style.left = `${left}px`;
		el.style.top = `${top}px`;
	}

	function escapeHtml(str) {
		return str
			.replaceAll('&', '&amp;')
			.replaceAll('<', '&lt;')
			.replaceAll('>', '&gt;')
			.replaceAll('"', '&quot;')
			.replaceAll("'", '&#39;');
	}

	async function translateSelectedText(text, popup) {
		const resultEl = popup.querySelector('#fr-ar-result');
		if (!resultEl) return;

		try {
			const translated = await chrome.runtime.sendMessage({
				type: 'TRANSLATE_FR_AR',
				text
			});

			if (!translated || translated.error) {
				resultEl.textContent = translated?.error || 'فشلت الترجمة';
				return;
			}

			resultEl.textContent = translated.translation || 'لا توجد نتيجة';
		} catch {
			resultEl.textContent = 'خطأ أثناء الاتصال بخدمة الترجمة';
		}
	}

	function handleSelection(event) {
		const text = getSelectionText();
		if (!text) {
			removePopup();
			return;
		}

		const sliced = text.length > MAX_TEXT_LENGTH ? `${text.slice(0, MAX_TEXT_LENGTH)}...` : text;
		const popup = createPopup(event.clientX + 12, event.clientY + 12, sliced);
		translateSelectedText(sliced, popup);
	}

	document.addEventListener('mouseup', handleSelection);
	document.addEventListener('mousedown', (event) => {
		const popup = document.getElementById(POPUP_ID);
		if (!popup) return;
		if (!popup.contains(event.target)) removePopup();
	});
	window.addEventListener('scroll', () => removePopup(), true);
})();
