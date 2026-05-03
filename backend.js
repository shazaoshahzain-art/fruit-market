// Backend Logic - Data Management and Authentication

// Fruits Database
const fruitsDatabase = [
    {
        id: 1,
        name: 'Apple',
        icon: '🍎',
        description: 'Crisp and sweet, rich in fiber and vitamin C. Perfect for snacking.',
        price: 120,
        unit: 'per kg',
        stock: 'In Stock',
        stockLevel: 'high'
    },
    {
        id: 2,
        name: 'Banana',
        icon: '🍌',
        description: 'Energy-rich and creamy, packed with potassium and natural sugars.',
        price: 60,
        unit: 'per dozen',
        stock: 'In Stock',
        stockLevel: 'high'
    },
    {
        id: 3,
        name: 'Orange',
        icon: '🍊',
        description: 'Juicy citrus fruit loaded with vitamin C and antioxidants.',
        price: 100,
        unit: 'per kg',
        stock: 'In Stock',
        stockLevel: 'high'
    },
    {
        id: 4,
        name: 'Mango',
        icon: '🥭',
        description: 'The king of fruits! Sweet, tropical, and incredibly delicious.',
        price: 180,
        unit: 'per kg',
        stock: 'In Stock',
        stockLevel: 'high'
    },
    {
        id: 5,
        name: 'Strawberry',
        icon: '🍓',
        description: 'Sweet and tangy berries, perfect for desserts and smoothies.',
        price: 250,
        unit: 'per 500g',
        stock: 'Limited Stock',
        stockLevel: 'low'
    },
    {
        id: 6,
        name: 'Grapes',
        icon: '🍇',
        description: 'Sweet, seedless grapes perfect for snacking and wine making.',
        price: 150,
        unit: 'per kg',
        stock: 'In Stock',
        stockLevel: 'high'
    },
    {
        id: 7,
        name: 'Watermelon',
        icon: '🍉',
        description: 'Refreshing and hydrating summer fruit with sweet red flesh.',
        price: 40,
        unit: 'per kg',
        stock: 'In Stock',
        stockLevel: 'high'
    },
    {
        id: 8,
        name: 'Pineapple',
        icon: '🍍',
        description: 'Tropical fruit with sweet and tangy flavor, rich in enzymes.',
        price: 80,
        unit: 'per piece',
        stock: 'In Stock',
        stockLevel: 'high'
    },
    {
        id: 9,
        name: 'Kiwi',
        icon: '🥝',
        description: 'Exotic fruit with vibrant green flesh and tiny black seeds.',
        price: 200,
        unit: 'per kg',
        stock: 'Limited Stock',
        stockLevel: 'low'
    },
    {
        id: 10,
        name: 'Peach',
        icon: '🍑',
        description: 'Soft, fuzzy skin with sweet and juicy golden flesh inside.',
        price: 220,
        unit: 'per kg',
        stock: 'In Stock',
        stockLevel: 'high'
    },
    {
        id: 11,
        name: 'Cherry',
        icon: '🍒',
        description: 'Small, sweet, and tart berries perfect for snacking.',
        price: 400,
        unit: 'per 500g',
        stock: 'Limited Stock',
        stockLevel: 'low'
    },
    {
        id: 12,
        name: 'Lemon',
        icon: '🍋',
        description: 'Tangy citrus fruit perfect for drinks and cooking.',
        price: 80,
        unit: 'per kg',
        stock: 'In Stock',
        stockLevel: 'high'
    },
    {
        id: 13,
        name: 'Coconut',
        icon: '🥥',
        description: 'Tropical nut with refreshing water and creamy white flesh.',
        price: 50,
        unit: 'per piece',
        stock: 'In Stock',
        stockLevel: 'high'
    },
    {
        id: 14,
        name: 'Avocado',
        icon: '🥑',
        description: 'Creamy superfood rich in healthy fats and nutrients.',
        price: 300,
        unit: 'per kg',
        stock: 'Limited Stock',
        stockLevel: 'low'
    },
    {
        id: 15,
        name: 'Papaya',
        icon: '🍈',
        description: 'Sweet tropical fruit with orange flesh and black seeds.',
        price: 70,
        unit: 'per kg',
        stock: 'In Stock',
        stockLevel: 'high'
    },
    {
        id: 16,
        name: 'Pomegranate',
        icon: '🍎',
        description: 'Ruby-red seeds packed with antioxidants and sweet-tart flavor.',
        price: 160,
        unit: 'per kg',
        stock: 'In Stock',
        stockLevel: 'high'
    }
];

// User Database (for authentication)
const usersDatabase = [
    {
        username: 'admin',
        password: 'admin123',
        name: 'Admin User'
    },
    {
        username: 'user',
        password: 'user123',
        name: 'Guest User'
    }
];

// Backend API Functions
const Backend = {
    // Get all fruits
    getAllFruits: function() {
        return fruitsDatabase;
    },

    // Search fruits by name
    searchFruits: function(query) {
        if (!query || query.trim() === '') {
            return this.getAllFruits();
        }
        
        const searchTerm = query.toLowerCase().trim();
        return fruitsDatabase.filter(fruit => 
            fruit.name.toLowerCase().includes(searchTerm) ||
            fruit.description.toLowerCase().includes(searchTerm)
        );
    },

    // Get fruit by ID
    getFruitById: function(id) {
        return fruitsDatabase.find(fruit => fruit.id === id);
    },

    // Authenticate user
    authenticateUser: function(username, password) {
        const user = usersDatabase.find(u => 
            u.username === username && u.password === password
        );
        
        if (user) {
            return {
                success: true,
                message: `Welcome back, ${user.name}!`,
                user: {
                    username: user.username,
                    name: user.name
                }
            };
        } else {
            return {
                success: false,
                message: 'Invalid username or password'
            };
        }
    },

    // Check if user is logged in
    isLoggedIn: function() {
        return localStorage.getItem('loggedInUser') !== null;
    },

    // Get current user
    getCurrentUser: function() {
        const userJson = localStorage.getItem('loggedInUser');
        return userJson ? JSON.parse(userJson) : null;
    },

    // Logout user
    logout: function() {
        localStorage.removeItem('loggedInUser');
    }
};

// Make Backend available globally
window.Backend = Backend