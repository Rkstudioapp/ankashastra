# Business Vastu Guide — ankshastra.store

Gujarati sales landing page for **ધંધા-દુકાન વાસ્તુ ગાઈડ + મફત વેપારી બોનસ કિટ**.

## Tracking
- Dedicated Business Vastu Meta Pixel / Dataset ID: `25669468292710275`
- Landing page fires `PageView`.
- Checkout CTA is wired to fire `InitiateCheckout` after the checkout URL is configured.
- Do not fire `Purchase` from the landing-page button. Configure Purchase only in the payment provider after successful payment and verify event deduplication.

## Before launch
1. Add the actual SuperProfile checkout URL in `script.js` and update CTA links/behavior.
2. Confirm the ₹199 price and both PDF files are attached to the checkout product.
3. Configure the checkout delivery to provide the main guide and 15-page merchant bonus kit.
4. Add the same Pixel ID to the checkout provider and test PageView, InitiateCheckout and a successful Purchase.
5. Verify legal/support details and mobile layout on the live domain.

## Product claims
The guide is described as 128 pages, covers 14 business types and includes 15 common business issues. The bonus kit is 15 pages. Vastu is described as traditional belief-based information; no business or financial outcome is guaranteed.

## Deploy
Publish the repository root to the hosting connected to `ankshastra.store`. Ensure HTTPS is active.
