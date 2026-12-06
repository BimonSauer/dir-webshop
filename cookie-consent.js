const consentStorageKey = "schluesseltresor-cookie-preferences";
const settingsButtons = document.querySelectorAll("[data-cookie-settings]");
const cookieDialog = document.createElement("dialog");

cookieDialog.id = "cookie-settings-dialog";
cookieDialog.className = "cookie-dialog";
cookieDialog.setAttribute("aria-labelledby", "cookie-dialog-title");
cookieDialog.setAttribute("aria-describedby", "cookie-dialog-description");
cookieDialog.innerHTML = `
	<div class="cookie-dialog__content">
		<h2 id="cookie-dialog-title">Cookie-Einstellungen</h2>
		<p id="cookie-dialog-description">Wählen Sie, ob Sie neben technisch notwendigen Funktionen auch Statistik zulassen möchten.</p>
		<fieldset class="cookie-dialog__options">
			<legend>Cookie-Kategorien</legend>
			<label class="cookie-dialog__option" for="cookie-necessary">
				<input id="cookie-necessary" type="checkbox" checked disabled>
				<span><strong>Technisch notwendig</strong><br>Immer aktiv</span>
			</label>
			<label class="cookie-dialog__option" for="cookie-statistics">
				<input id="cookie-statistics" type="checkbox">
				<span><strong>Statistik</strong><br>Optionale Statistik-Cookies</span>
			</label>
		</fieldset>
		<p class="cookie-dialog__note">Demo: Die Auswahl wird lokal im Browser gespeichert. Es werden keine Statistik-Cookies gesetzt.</p>
		<div class="cookie-dialog__actions">
			<button type="button" data-cookie-choice="save">Einstellungen speichern</button>
			<button class="button--secondary" type="button" data-cookie-choice="accept">Alle akzeptieren</button>
			<button class="button--secondary" type="button" data-cookie-choice="reject">Alle ablehnen</button>
		</div>
	</div>
`;

document.body.append(cookieDialog);

const statisticsInput = cookieDialog.querySelector("#cookie-statistics");

function readPreferences() {
	try {
		const storedPreferences = localStorage.getItem(consentStorageKey);
		return storedPreferences ? JSON.parse(storedPreferences) : null;
	} catch {
		return null;
	}
}

function openSettings() {
	const preferences = readPreferences();
	statisticsInput.checked = preferences?.statistics === true;

	if (!cookieDialog.open) {
		cookieDialog.showModal();
	}

	statisticsInput.focus();
}

function savePreferences(statistics) {
	try {
		localStorage.setItem(consentStorageKey, JSON.stringify({
			necessary: true,
			statistics,
		}));
	} catch {
		// The choice still applies for this page if storage is unavailable.
	}

	cookieDialog.close();
}

settingsButtons.forEach((button) => {
	button.addEventListener("click", openSettings);
});

cookieDialog.querySelector('[data-cookie-choice="accept"]').addEventListener("click", () => {
	savePreferences(true);
});

cookieDialog.querySelector('[data-cookie-choice="reject"]').addEventListener("click", () => {
	savePreferences(false);
});

cookieDialog.querySelector('[data-cookie-choice="save"]').addEventListener("click", () => {
	savePreferences(statisticsInput.checked);
});

if (readPreferences() === null) {
	openSettings();
}
