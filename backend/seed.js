const dotenv = require('dotenv');
const mongoose = require('mongoose');

const connectDB = require('./config/db');
const Product = require('./models/Product');

dotenv.config();

const products = [
    {
        name: 'Rice',
        category: 'Grocery',
        price: 60,
        stock: 20,
        image: 'https://placehold.co/300x200?text=Rice'
    },
    {
        name: 'Milk',
        category: 'Grocery',
        price: 30,
        stock: 15,
        image: 'https://placehold.co/300x200?text=Milk'
    },
    {
        name: 'Smartphone',
        category: 'Electronics',
        price: 15000,
        stock: 8,
        image: 'https://placehold.co/300x200?text=Phone'
    },
    {
        name: 'T-Shirt',
        category: 'Fashion',
        price: 499,
        stock: 12,
        image: 'https://placehold.co/300x200?text=T-Shirt'
    },
    {
        name: 'Notebook',
        category: 'Books',
        price: 50,
        stock: 30,
        image: 'https://placehold.co/300x200?text=Notebook'
    },
    {
        name: 'Headphones',
        category: 'Electronics',
        price: 999,
        stock: 5,
        image: 'https://placehold.co/300x200?text=Headphones'
    },
    {
        name: 'Soap',
        category: 'Home',
        price: 40,
        stock: 0,
        image: 'https://placehold.co/300x200?text=Soap'
    },
    {
        name: 'Sugar',
        category: 'Grocery',
        price: 45,
        stock: 4,
        image: 'https://placehold.co/300x200?text=Sugar'
    }
];

const seedData = async () => {
    try {
        await connectDB();

        await Product.insertMany(products);

        console.log('8 Products Added Successfully!');

    } catch (error) {
        console.log('Seed Error:', error.message);

    } finally {
        await mongoose.disconnect();
    }
};

seedData();