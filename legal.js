/* Policy pages. English is the governing text. Business details come from COMPANY in products.js.
   Working draft: have it checked by a lawyer before launch. */
const LEGAL=(C=>({
shipping:["Shipping",`<p>We ship across India. Orders are packed and handed to the courier within 2 working days.</p><h2>Delivery time</h2><p>Metro cities in 3 to 5 days. Everywhere else in India in 5 to 8 days.</p><h2>Delivery charge</h2><p>₹49 on every order. Free above ₹499. The full charge is always shown before you place the order.</p><h2>If your order is late</h2><p>Write to <a href="mailto:${C.email}">${C.email}</a> with your order number. If an order is lost on the way, choose a replacement or a full refund.</p>`],
}))(COMPANY);
