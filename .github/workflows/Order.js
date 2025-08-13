const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    items: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Product',
                required: true
            },
            name: {
                type: String,
                required: true
            },
            image: {
                type: String,
                required: true
            },
            price: {
                type: Number,
                required: true
            },
            quantity: {
                type: Number,
                required: true,
                min: [1, 'Quantity cannot be less than 1']
            }
        }
    ],
    shippingAddress: {
        address: {
            type: String,
            required: [true, 'Please provide a shipping address']
        },
        city: {
            type: String,
            required: [true, 'Please provide a city']
        },
        state: {
            type: String,
            required: [true, 'Please provide a state']
        },
        postalCode: {
            type: String,
            required: [true, 'Please provide a postal code']
        },
        country: {
            type: String,
            required: [true, 'Please provide a country'],
            default: 'India'
        }
    },
    paymentMethod: {
        type: String,
        required: [true, 'Please provide a payment method'],
        enum: ['Credit Card', 'Debit Card', 'PayPal', 'UPI', 'Cash On Delivery'],
        default: 'Cash On Delivery'
    },
    paymentResult: {
        id: { type: String },
        status: { type: String },
        update_time: { type: String },
        email_address: { type: String }
    },
    itemsPrice: {
        type: Number,
        required: true,
        default: 0.0
    },
    taxPrice: {
        type: Number,
        required: true,
        default: 0.0
    },
    shippingPrice: {
        type: Number,
        required: true,
        default: 0.0
    },
    totalPrice: {
        type: Number,
        required: true,
        default: 0.0
    },
    isPaid: {
        type: Boolean,
        required: true,
        default: false
    },
    paidAt: {
        type: Date
    },
    isDelivered: {
        type: Boolean,
        required: true,
        default: false
    },
    deliveredAt: {
        type: Date
    },
    status: {
        type: String,
        required: true,
        enum: ['Processing', 'Shipped', 'Delivered', 'Cancelled'],
        default: 'Processing'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Order', OrderSchema); 