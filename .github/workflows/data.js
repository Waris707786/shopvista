// Sample Data for E-commerce Backend

// Products Data
const products = [
    {
        _id: 'p1',
        name: 'Wireless Headphones',
        description: 'High-quality wireless headphones with noise cancellation',
        price: 2499.99,
        image: 'https://images.pexels.com/photos/3945667/pexels-photo-3945667.jpeg?auto=compress&cs=tinysrgb&w=600',
        category: 'electronics',
        isOnSale: true,
        stock: 50,
        ratings: [
            { userId: 'u1', rating: 5, review: 'Excellent sound quality!' },
            { userId: 'u3', rating: 4, review: 'Good battery life' }
        ],
        specifications: {
            brand: 'SoundMax',
            color: 'Black',
            connectivity: 'Bluetooth 5.0',
            batteryLife: '20 hours'
        }
    },
    {
        _id: 'p2',
        name: 'Smartwatch',
        description: 'Feature-rich smartwatch with health tracking',
        price: 3999.99,
        image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=600',
        category: 'electronics',
        isOnSale: false,
        stock: 30,
        ratings: [
            { userId: 'u2', rating: 5, review: 'Perfect fitness companion!' }
        ],
        specifications: {
            brand: 'TechFit',
            color: 'Silver',
            display: 'AMOLED',
            waterResistant: true
        }
    },
    {
        _id: 'p3',
        name: 'Laptop Backpack',
        description: 'Waterproof laptop backpack with USB charging port',
        price: 1299.99,
        image: 'https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=600',
        category: 'accessories',
        isOnSale: true,
        stock: 100,
        ratings: [
            { userId: 'u1', rating: 4, review: 'Spacious and durable' }
        ],
        specifications: {
            brand: 'TravelPro',
            color: 'Navy Blue',
            material: 'Water-resistant polyester',
            capacity: '30L'
        }
    }
];

// Users Data
const users = [
    {
        _id: 'u1',
        name: 'John Doe',
        email: 'john@example.com',
        password: 'hashedPassword123', // In real app, this would be properly hashed
        phone: '1234567890',
        address: {
            street: '123 Main St',
            city: 'Mumbai',
            state: 'Maharashtra',
            pincode: '400001'
        },
        orders: ['o1', 'o3'],
        cart: ['p2'],
        wishlist: ['p1', 'p3']
    },
    {
        _id: 'u2',
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: 'hashedPassword456',
        phone: '9876543210',
        address: {
            street: '456 Park Avenue',
            city: 'Delhi',
            state: 'Delhi',
            pincode: '110001'
        },
        orders: ['o2'],
        cart: [],
        wishlist: ['p2']
    },
    {
        _id: 'u3',
        name: 'Mike Wilson',
        email: 'mike@example.com',
        password: 'hashedPassword789',
        phone: '5555555555',
        address: {
            street: '789 Tech Park',
            city: 'Bangalore',
            state: 'Karnataka',
            pincode: '560001'
        },
        orders: [],
        cart: ['p1', 'p3'],
        wishlist: []
    }
];

// Orders Data
const orders = [
    {
        _id: 'o1',
        userId: 'u1',
        items: [
            { productId: 'p1', quantity: 1, price: 2499.99 },
            { productId: 'p3', quantity: 2, price: 1299.99 }
        ],
        totalAmount: 5099.97,
        shippingAddress: {
            street: '123 Main St',
            city: 'Mumbai',
            state: 'Maharashtra',
            pincode: '400001'
        },
        paymentMethod: 'card',
        status: 'delivered',
        orderDate: '2024-02-15',
        deliveryDate: '2024-02-18'
    },
    {
        _id: 'o2',
        userId: 'u2',
        items: [
            { productId: 'p2', quantity: 1, price: 3999.99 }
        ],
        totalAmount: 3999.99,
        shippingAddress: {
            street: '456 Park Avenue',
            city: 'Delhi',
            state: 'Delhi',
            pincode: '110001'
        },
        paymentMethod: 'upi',
        status: 'processing',
        orderDate: '2024-02-20',
        deliveryDate: null
    },
    {
        _id: 'o3',
        userId: 'u1',
        items: [
            { productId: 'p3', quantity: 1, price: 1299.99 }
        ],
        totalAmount: 1299.99,
        shippingAddress: {
            street: '123 Main St',
            city: 'Mumbai',
            state: 'Maharashtra',
            pincode: '400001'
        },
        paymentMethod: 'cod',
        status: 'shipped',
        orderDate: '2024-02-22',
        deliveryDate: '2024-02-25'
    }
];

// Helper functions to simulate database operations
const db = {
    // Product operations
    getAllProducts: () => products,
    getProductById: (id) => products.find(p => p._id === id),
    getProductsByCategory: (category) => products.filter(p => p.category === category),
    getProductsOnSale: () => products.filter(p => p.isOnSale),
    
    // User operations
    getUserById: (id) => users.find(u => u._id === id),
    getUserByEmail: (email) => users.find(u => u.email === email),
    getUserCart: (userId) => {
        const user = users.find(u => u._id === userId);
        return user ? user.cart.map(productId => products.find(p => p._id === productId)) : [];
    },
    
    // Order operations
    getOrdersByUserId: (userId) => orders.filter(o => o.userId === userId),
    getOrderById: (id) => orders.find(o => o._id === id),
    
    // Search operations
    searchProducts: (query) => {
        const searchTerm = query.toLowerCase();
        return products.filter(p => 
            p.name.toLowerCase().includes(searchTerm) || 
            p.description.toLowerCase().includes(searchTerm)
        );
    }
};

// Export the data and helper functions
export { products, users, orders, db }; 