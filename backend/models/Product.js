const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        minlength: 2
    },

    category: {
        type: String,
        required: true,
        enum: ['Electronics', 'Fashion', 'Grocery', 'Books', 'Home']
    },

    price: {
        type: Number,
        required: true,
        min: 1
    },

    stock: {
        type: Number,
        required: true,
        min: 0
    },

    image: {
        type: String,
        default: ''
    }

});

module.exports = mongoose.model('Product', productSchema);