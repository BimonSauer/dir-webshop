const selectPlanButton = document.querySelector("#select-plan");
const checkoutSection = document.querySelector("#checkout");
const checkoutHeading = document.querySelector("#checkout-heading");
const checkoutForm = document.querySelector("#checkout-form");
const cancelCheckoutButton = document.querySelector("#cancel-checkout");
const completePurchaseButton = document.querySelector("#complete-purchase");
const checkoutStatus = document.querySelector("#checkout-status");
const logoSoundButton = document.querySelector("#logo-sound-button");
const logoSound = new Audio("assets/tresor_lock_sound.mp3");

logoSoundButton.addEventListener("click", () => {
	logoSound.currentTime = 0;
	logoSound.play().catch(() => {});
});

selectPlanButton.addEventListener("click", () => {
	checkoutForm.reset();
	checkoutForm.hidden = false;
	completePurchaseButton.disabled = false;
	checkoutStatus.textContent = "";
	checkoutSection.hidden = false;
	selectPlanButton.setAttribute("aria-expanded", "true");
	checkoutHeading.focus();
});

cancelCheckoutButton.addEventListener("click", () => {
	checkoutSection.hidden = true;
	selectPlanButton.setAttribute("aria-expanded", "false");
	selectPlanButton.focus();
});

checkoutForm.addEventListener("submit", (event) => {
	event.preventDefault();
	checkoutStatus.textContent = "Demo-Kauf abgeschlossen. Es wurde keine Zahlung ausgelöst.";
	checkoutForm.hidden = true;
	checkoutHeading.focus();
});
