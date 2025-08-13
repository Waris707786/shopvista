const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a product name'],
        trim: true,
        maxlength: [100, 'Name cannot be more than 100 characters']
    },
    description: {
        type: String,
        required: [true, 'Please add a description'],
        maxlength: [500, 'Description cannot be more than 500 characters']
    },
    price: {
        type: Number,
        required: [true, 'Please add a price'],
        min: [0, 'Price must be a positive number']
    },
    originalPrice: {
        type: Number,
        min: [0, 'Original price must be a positive number']
    },
    image: {
        type: String,
        required: [true, 'Please add an image URL']
    },
    images: [String],
    category: {
        type: String,
        required: [true, 'Please select a category'],
        enum: ['Electronics', 'Clothing', 'Home & Kitchen', 'Books', 'Toys', 'Beauty', 'Sports', 'Other']
    },
    brand: {
        type: String,
        trim: true
    },
    inStock: {
        type: Boolean,
        default: true
    },
    stockCount: {
        type: Number,
        default: 10,
        min: [0, 'Stock count must be a positive number']
    },
    isOnSale: {
        type: Boolean,
        default: false
    },
    discount: {
        type: Number,
        default: 0,
        min: [0, 'Discount must be a positive number'],
        max: [99, 'Discount cannot be more than 99%']
    },
    featured: {
        type: Boolean,
        default: false
    },
    rating: {
        type: Number,
        default: 0,
        min: [0, 'Rating must be at least 0'],
        max: [5, 'Rating cannot be more than 5']
    },
    reviews: [
        {
            user: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'User',
                required: true
            },
            rating: {
                type: Number,
                required: true,
                min: 1,
                max: 5
            },
            comment: {
                type: String,
                required: true
            },
            date: {
                type: Date,
                default: Date.now
            }
        }
    ],
    createdAt: {
        type: Date,
        default: Date.now
    }
}, {
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Create a virtual field for discount price
ProductSchema.virtual('salePrice').get(function() {
    if (this.isOnSale && this.discount) {
        return Math.round(this.price * (1 - this.discount / 100));
    }
    return this.price;
});

module.exports = mongoose.model('Product', ProductSchema); 