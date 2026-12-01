# Paradise Nursery

Paradise Nursery is a shopping cart web application for an online houseplant shop.
Visitors can browse plants by category, add them to a cart, change quantities,
remove items, and see the running total.

## Features

- Landing page with the company name, an About Us section and a "Get Started" button
- Product listing with 3 categories and 6 plants in each (thumbnail, name, price)
- "Add to Cart" button that adds the plant, disables itself and updates the cart icon count
- Navbar on the product and cart pages with links to Home, Plants and Cart
- Shopping cart page with per-plant subtotal, total cart amount, quantity +/- buttons,
  delete button, a "Coming Soon" checkout button and a Continue Shopping button

## Tech stack

React 18, Redux Toolkit, React-Redux, Vite

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL printed in the terminal.

## Project structure

```
src/
  App.jsx          landing page and view switching
  App.css          styles, including the landing background image
  AboutUs.jsx      company information
  ProductList.jsx  navbar and plant listing
  CartItem.jsx     shopping cart page
  CartSlice.jsx    Redux slice for the cart
  store.js         Redux store
  plantImage.js    generates plant thumbnails
```
