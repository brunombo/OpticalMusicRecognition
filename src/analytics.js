// SPDX-License-Identifier: Apache-2.0 — Copyright 2026 Bruno Menon
// Audience measurement through Google Tag Manager, loaded only after the
// visitor accepts (opt-in: nothing is requested from Google before that).
// The score images and the audio never go through it.
import { ref } from "vue";

export const GTM_ID = "GTM-MXXT7WRK";
const KEY = "musicocr-consent";

function read() {
	try {
		return localStorage.getItem(KEY);
	} catch {
		return null;
	}
}

/** "granted", "denied" or null (not chosen yet). */
export const consent = ref(read());

let loaded = false;

function inject(withCors) {
	const s = document.createElement("script");
	s.async = true;
	s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
	// The page is cross-origin isolated (COEP require-corp): a third-party
	// script needs CORS or a CORP header. Try CORS first, then without.
	if (withCors) s.crossOrigin = "anonymous";
	s.onerror = () => {
		s.remove();
		if (withCors) inject(false);
	};
	document.head.append(s);
}

function load() {
	if (loaded) return;
	loaded = true;
	window.dataLayer = window.dataLayer || [];
	window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
	inject(true);
}

export function setConsent(value) {
	consent.value = value;
	try {
		localStorage.setItem(KEY, value);
	} catch {}
	if (value === "granted") load();
	// A withdrawn consent takes effect fully at the next page load.
	else if (loaded) location.reload();
}

export function resetConsent() {
	consent.value = null;
	try {
		localStorage.removeItem(KEY);
	} catch {}
}

export function initAnalytics() {
	if (consent.value === "granted") load();
}
