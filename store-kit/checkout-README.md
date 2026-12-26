# MDP Checkout — draft v1 (preliminary calculation)
**Do not enable on the production site yet.** This branch starts from the previously deployed cart commit 6c317b47f793ed8dc011592c3eb853bb9b1edbfb. Do not merge or repin unrelated pages.

## What changes
- Existing MDPCart remains the source of cart rows and rounding. New read-only `getQuoteSnapshot()` returns exact known cents, quantity/unit, SKU/variant, dimensions, configurations and explicit pending prices.
- Opt-in link `/checkout` leaves Telegram, copy, PDF and saved cart intact.
- `checkout.js` renders the complete calculation and binds a specifically configured native Tilda form; no undocumented remote endpoint, no payment, no final-order claim.
- No personal data is added to local/session storage by this module; only a quote reference and fingerprint of the non-personal selection. The form receives the customer's entered information only through its configured native receiver.

## Prepare on a separate origin or unpublished draft
A page on the same host (even protected) shares the live cart's localStorage; do not seed or clear it using the owner's live profile.
Keep exactly one cart mount. On `/checkout` add a standard Tilda form, not a custom fake POST, and a T123 containing `<main id="mdp-checkout-root"></main>`. Add the script and a scoped configuration before the deferred cart script; defaults are OFF:
```html
<script>
window.MDPCheckoutConfig={
  path:'/checkout',
  enableCartLink:false,
  enableNativeQuote:false,
  formSelector:'#REPLACE_WITH_ACTUAL_NATIVE_FORM_BLOCK'
};
</script>
```
Link to a pinned checkout.js build after approval. Never enable the cart link before the page and full native intake are verified.

## Native form mapping
All variable names below must be present in the intended form; leave the actual cart reference and calculation fields editable by JS but read-only for the customer. Standard Tilda fields:
- `mdp_ref`: single-line reference, populated by script.
- `mdp_calc`: multiline full calculation, populated by script (not a static hidden field).
- `mdp_kind`: static quote marker.
- `mdp_name`, `mdp_phone`, `mdp_city`: contact and locality, required.
- `mdp_delivery`: choose `Доставка` or `По согласованию`.
- `mdp_address`: district/street or delivery address; for estimate, do not demand unrelated personal details.
- `mdp_floor`, `mdp_elevator`: needed if customer requests carrying upstairs.
- `mdp_services`: optional checkboxes including `Занос`, `Замер`, `Монтаж`.
- `mdp_consent`: affirmative checkbox with value yes/on/1, link to actual privacy notice and purpose-specific consent.

Visible button: **Отправить расчёт на уточнение**. Native success text acknowledges receipt of an estimate, not a completed sale; the reference shown above the form is used to match the receiver. No automatic deletion of cart. If the calculation is too large for one native form (Tilda recommends 5000 characters, with receiver-specific limits), do not truncate; offer full TXT/copy and the existing manual contact method. A native response is not verified until the same reference and rows are found in Tilda Leads and the chosen private receiver. Verify submission/duplicate/error handling in the *actual* Tilda integration before release. Browser-side code is not an authoritative source of stock or final price.
 
## Real order (separate path, not enabled)
Use a native ST100 order with a genuinely available exact SKU and verified price and fulfilment terms before checkout; no online payment required. Preserve historical catalog and do not reactivate legacy products. An order with unsettled availability, unknown price, delivery or installation stays an estimate. Review terms, CTA, confirmation including terms/order number, and applicable requirements before release (Resolution 657 effective 1 Sep 2026, [Rospotrebnadzor](https://zpp.rospotrebnadzor.ru/news/federal/594815); check specific wording). Do not represent an estimate as a valid Yandex Products order. 
- [Native Tilda forms](https://help-ru.tilda.cc/forms/settings)
- [Native cart](https://help-ru.tilda.cc/online-store/cart)
- [Tilda form limits/errors](https://help-ru.tilda.cc/forms/errors)
- [Yandex Products requirements](https://yandex.ru/support/merchants/ru/requirement)

## Verification
17 DOM integration checks on an isolated synthetic test origin passed, including exact cents and units; existing basket migration/rollback; mixed estimate with pending price; contact and consent guardrails; local mock failure and receipt; refresh; oversized 12-room estimate not truncated; malformed, missing and corrupt-cart states; native BF204N hidden phone and multi-checkbox synchronization. Real-browser viewport and actual native Tilda receiver not yet verified; this is not a live launch. No real contact data, no actual order, no external submission.
