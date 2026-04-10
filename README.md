## A Simple E-commerce App

This is a basic e-commerce web app I built while learning React. which uses free fake  API to show products and help us to add them to a cart.


## What it does

- Shows a list of products 
- we can filter by category and sort by price.
- Click on any product to see more details.
- Add products to your cart.
- Remove items from cart
- Cart is saved even if you refresh the page (localStorage)
- Works on mobile too (mostly)


## Technology used in the project

- React with TypeScript
- React Router (for the different pages)
- Context API (for the cart state)
- Vite (to run the project)
- CSS (plain, no libraries)
- Cypress (for testing)
- fakestoreapi.com (free API )



## How to run 

1. install node js with -- npm i (command )

2. Go into the project folder:

3. Install everything:

npm install

4. Start the app:

npm run dev

5. Open your browser and go to: http://localhost:5173

Project Opens Up and Experience the Ui

## How to run the tests

First make sure the app is running (npm run dev), then in another terminal:

npx cypress open 

This opens the Cypress window. Click on E2E Testing, then choose  a browser and run the tests.

Or to run them in the terminal without opening a window:

npx cypress run

## Folder structure 

src/
  components/
    Navbar.tsx        -  navigation bar
    ProductCard.tsx   -  product box shown in the grid
  pages/
    Home.tsx          - main page with product list 
    ProductDetail.tsx - single product page
    Cart.tsx          - shopping cart page
  context/
    CartContext.tsx   - manages cart state for the whole app
  services/
    api.ts            - all the fetch calls to the API
  App.tsx             - sets up routes
  main.tsx            - entry point






