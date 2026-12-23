MiniMart – Grocery Shopping Website

About:

MiniMart is a grocery shopping website that I developed as a full-stack project. The main idea is to make it easy for users to browse grocery products, add items to their cart, and place orders.

I built the frontend using React and TypeScript, and used Node.js and Express.js for the backend. MongoDB is used to store the product and cart data.

Technologies Used

- React
- TypeScript
- HTML
- CSS
- Node.js
- Express.js
- MongoDB
- Postman

What I Have Built

- Displayed grocery products with their images, names, and prices.
- Added product search and category filtering.
- Added the option to create new products.
- Implemented edit and delete options for products.
- Added products to the shopping cart.
- Allowed users to increase or decrease product quantities.
- Calculated the cart total automatically.
- Added a checkout option to place orders.
- Displayed an order confirmation message with the total amount.
- Cleared the cart after a successful checkout.
- Updated product stock after checkout.
- Connected the frontend with the backend and MongoDB database.

Project Structure

MiniMart/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── backend/
│   ├── ...
│   └── package.json
│
└── README.md

API Endpoints

I created REST APIs to manage products and cart operations.

Product APIs

Method| Endpoint| Purpose
GET| /api/products| Get all products
GET| /api/products/:id| Get a single product
POST| /api/products| Add a product
PUT| /api/products/:id| Update a product
DELETE| /api/products/:id| Delete a product

Cart APIs

Method| Endpoint| Purpose
GET| /api/cart| View cart items
POST| /api/cart| Add item to cart
PUT| /api/cart/:productId| Update quantity
DELETE| /api/cart/:productId| Remove item from cart
POST| /api/cart/checkout| Place an order

How to Run the Project

Backend

Open the backend folder in the terminal and install the required packages.

cd backend
npm install

Configure the MongoDB connection in the backend environment settings and start the server using the start command defined in "package.json".

Frontend

Open another terminal and run:

cd frontend
npm install
npm run dev

Open the local URL displayed in the terminal. Usually, it is:

http://localhost:5173

The backend runs on port 5000.

Testing

I used Postman to test the backend APIs, including product management, cart operations, and checkout.

I also tested the main features through the website to check whether products, cart calculations, and order placement were working correctly.

What I Learned

While building this project, I got practical experience with React, TypeScript, Express.js, and MongoDB. I also learned how to connect frontend and backend, work with APIs, perform CRUD operations, manage cart quantities, and implement checkout functionality.

Conclusion

Building MiniMart helped me understand how a full-stack application works in practice. It was a good learning experience, and I enjoyed building the different features and connecting them together.