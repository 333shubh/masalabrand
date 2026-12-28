# Satturam ke Masale

Online shop for Satturam, homemade masale and achar.

Plain HTML, CSS and JavaScript, with no build step. To run it, open a terminal in this folder and type:

```
python -m http.server 5500
```

Then open http://127.0.0.1:5500

| File | What is in it |
| --- | --- |
| `products.js` | Products, prices, sizes and the business details shown in the footer |
| `lang.js` | Every word on the site in 12 languages |
| `legal.js` | Shipping, returns, privacy, terms and contact pages |
| `app.js` | Pages, cart, checkout and motion |
| `style.css` | All styles |

## Before launch

- Replace every detail in square brackets in `products.js` (business name, address, FSSAI, GSTIN, grievance officer).
- Prices, sizes and ingredients are samples.
- The checkout is a preview and sends no orders.
- Have a lawyer check `legal.js`, and native speakers check `lang.js`.
