# LuxeCart - E-Commerce Frontend

LuxeCart is a responsive e-commerce frontend built with React. It allows users to browse products, search and filter items, view product details, add products to cart and wishlist, and go through a simple checkout flow.

## Features

- Responsive home page
- Product listing from API
- Product search
- Category filter
- Product sorting by price and rating
- Product details page
- Add to cart functionality
- Cart quantity handling
- Remove from cart
- Cart total calculation
- Wishlist functionality
- localStorage persistence
- Checkout page
- Login UI
- Responsive design for mobile and desktop

## Tech Stack

- React
- Vite
- React Router
- Context API
- JavaScript
- CSS
- DummyJSON API
- localStorage

## API Used

Products are fetched from DummyJSON:

```text
https://dummyjson.com/products
```

Single product details:

```text
https://dummyjson.com/products/:id
```

## What I Learned

- React component-based structure
- React Router navigation
- API fetching using fetch and async/await
- State management using useState
- Side effects using useEffect
- Props and reusable components
- Context API for cart and wishlist
- localStorage for data persistence
- JavaScript array methods like map, filter, sort, and reduce
- Responsive UI design using CSS

## Project Structure

```text
src/
  components/
    common/
    product/
  context/
  pages/
  services/
  styles/
  utils/
```

## How To Run Locally

```bash
npm install
npm run dev
```

## Live Demo

Coming soon

## Future Improvements

- Authentication with real API
- Payment gateway integration
- Order history page
- Toast notifications
- Better form validation
- Pagination
- Dark mode
