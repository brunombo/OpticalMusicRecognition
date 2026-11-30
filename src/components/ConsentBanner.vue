<script setup>
// SPDX-License-Identifier: Apache-2.0 — Copyright 2026 Bruno Menon
import { consent, setConsent } from "../analytics.js";
</script>

<template>
	<section v-if="consent === null" class="consent" role="region" aria-label="Mesure d'audience">
		<p>
			Ce site peut mesurer sa fréquentation (Google Tag Manager). Aucune
			partition ni aucun son n'est transmis. Rien n'est chargé tant que
			vous n'avez pas choisi.
		</p>
		<div class="actions">
			<button type="button" @click="setConsent('denied')">Refuser</button>
			<button type="button" @click="setConsent('granted')">Accepter</button>
		</div>
	</section>
</template>

<style scoped>
.consent {
	position: fixed;
	inset: auto 0 0 0;
	z-index: 1000;
	display: flex;
	flex-wrap: wrap;
	gap: 0.75rem 1.5rem;
	align-items: center;
	justify-content: space-between;
	padding: 0.9rem 1.25rem;
	background: #fff;
	color: #1a1a1a;
	border-top: 2px solid #1a1a1a;
	font-size: 0.95rem;
}
.consent p {
	margin: 0;
	flex: 1 1 22rem;
}
.actions {
	display: flex;
	gap: 0.75rem;
}
/* Same weight for both choices. 44 px targets (WCAG 2.2, 2.5.8). */
button {
	min-width: 6.5rem;
	min-height: 44px;
	padding: 0 1rem;
	font: inherit;
	color: #1a1a1a;
	background: #fff;
	border: 2px solid #1a1a1a;
	border-radius: 6px;
	cursor: pointer;
}
button:hover {
	background: #eee;
}
button:focus-visible {
	outline: 3px solid #0b57d0;
	outline-offset: 2px;
}
</style>
