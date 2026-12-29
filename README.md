# Ank Shastra Store — ankshastra.store

Static Gujarati sales landing page for RK Digital Store, using a light ivory / maroon / gold theme.

## Files
- `index.html` — landing page
- `style.css` — responsive styling
- `script.js` — InitiateCheckout event on checkout CTA
- `assets/images/` — supplied 11 WebP images
- `privacy.html`, `terms.html`, `disclaimer.html` — Gujarati legal pages

## Meta tracking
- Dataset / Pixel ID: `1001338656167248`
- Landing page sends `PageView`.
- Checkout CTA sends `InitiateCheckout`.
- **Do not add a Purchase event to this website's button.** SuperProfile should send Purchase only after successful payment. Configure the same Pixel ID in SuperProfile and enable CAPI there; verify deduplication with a real test payment before ads.

## Checkout
`https://superprofile.bio/vp/ankshstraebook` (all purchase CTAs link directly here)

## Deploy
Upload the contents of this folder to the root of the GitHub repository connected to `ankshastra.store` hosting. Ensure `index.html` is at the repository root. Configure the custom domain in your hosting provider and enable HTTPS.

## Before launching ads
1. Confirm the checkout price and bonus details in SuperProfile.
2. Add the Pixel ID in SuperProfile tracking settings.
3. Test PageView and InitiateCheckout in Meta Events Manager.
4. Complete a controlled successful payment and verify one deduplicated Purchase in Meta and one Paid Order in SuperProfile.
5. Review privacy, terms, disclaimer and contact/support details.

## Conversion page updates
- Light ivory / maroon / gold visual theme.
- Actual page previews rendered from the supplied 60-page ebook (pages 10, 39, 43, 52, 54).
- Header, hero, preview, main purchase, and mobile sticky CTAs all link directly to SuperProfile checkout.
- No invented testimonials, fake countdown, or unsupported guaranteed-results claims.
