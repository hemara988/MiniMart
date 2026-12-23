const express = require('express');
const cors=require("cors");
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const productRoutes=require("./routes/productRoutes");
const cartRoutes=require("./routes/cartRoutes");

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());
app.use("/api/products",productRoutes);
app.use("/api/cart",cartRoutes);

connectDB();

app.get('/', (req, res) => {
    res.send('Welcome to MiniMart!');
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`MiniMart server running on port ${PORT}`);
});