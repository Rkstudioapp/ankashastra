/**
 * ============================================================================
 * CENTRALIZED PAYMENT CHECKOUT CONFIGURATION
 * ============================================================================
 * Replace the placeholder string below with your actual payment link
 * (e.g., Razorpay Payment Page, Cashfree, Cosmofeed, Instamojo, etc.).
 * All purchase CTA buttons on the landing page automatically use this URL.
 */
const CHECKOUT_URL = "https://superprofile.bio/vp/businessvastuguide";

(function () {
  "use strict";

  var PLACEHOLDER = "PASTE_MY_ACTUAL_PAYMENT_LINK_HERE";
  var checkoutInProgress = false;

  function trackInitiateCheckout() {
    if (typeof window.fbq === "function") {
      window.fbq("track", "InitiateCheckout", {
        content_name: "ધંધા-દુકાન વાસ્તુ ગાઈડ + વેપારી બોનસ કિટ",
        content_category: "Digital PDF Guide",
        content_ids: ["dhando-dukan-vastu-guide"],
        content_type: "product",
        value: 199,
        currency: "INR"
      });
    }
  }

  function openCheckoutModal() {
    var modal = document.getElementById("checkout-config-modal");
    if (modal) {
      modal.setAttribute("data-open", "true");
      modal.setAttribute("aria-hidden", "false");
    }
  }

  function closeCheckoutModal() {
    var modal = document.getElementById("checkout-config-modal");
    if (modal) {
      modal.setAttribute("data-open", "false");
      modal.setAttribute("aria-hidden", "true");
    }
  }

  function handleCheckoutClick(event) {
    event.preventDefault();
    if (checkoutInProgress) return;

    var url = (CHECKOUT_URL || "").trim();
    if (!url || url === PLACEHOLDER) {
      openCheckoutModal();
      return;
    }

    checkoutInProgress = true;
    trackInitiateCheckout();

    // Brief delay so Meta Pixel beacon can dispatch cleanly before navigation
    window.setTimeout(function () {
      window.location.href = url;
      checkoutInProgress = false;
    }, 180);
  }

  function initCheckoutButtons() {
    var buttons = document.querySelectorAll("[data-checkout-cta]");
    var url = (CHECKOUT_URL || "").trim();
    for (var i = 0; i < buttons.length; i++) {
      if (buttons[i].tagName === "A" && url && url !== PLACEHOLDER) {
        buttons[i].setAttribute("href", url);
      }
      buttons[i].addEventListener("click", handleCheckoutClick);
    }

    var closeBtn = document.getElementById("close-checkout-modal");
    if (closeBtn) {
      closeBtn.addEventListener("click", closeCheckoutModal);
    }

    var modal = document.getElementById("checkout-config-modal");
    if (modal) {
      modal.addEventListener("click", function (e) {
        if (e.target === modal) {
          closeCheckoutModal();
        }
      });
    }
  }

  function initFaqAccordion() {
    var faqButtons = document.querySelectorAll(".faq-question");
    for (var i = 0; i < faqButtons.length; i++) {
      faqButtons[i].addEventListener("click", function () {
        var item = this.closest(".faq-item");
        if (!item) return;

        var isOpen = item.getAttribute("data-open") === "true";
        item.setAttribute("data-open", isOpen ? "false" : "true");
        this.setAttribute("aria-expanded", isOpen ? "false" : "true");
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initCheckoutButtons();
    initFaqAccordion();
  });
})();
