
const loginBtn = document.getElementById('loginBtn');
const loginModal = document.getElementById('loginModal');
const closeModal = document.getElementById('closeModal');
const loginForm = document.getElementById('loginForm');
const loginMessage = document.getElementById('loginMessage');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const fruitsGrid = document.getElementById('fruitsGrid');
const noResults = document.getElementById('noResults');

function init() {
   
    displayFruits(Backend.getAllFruits());
    
    updateLoginStatus();
    
    setupEventListeners();
}


function setupEventListeners() {
    
    loginBtn.addEventListener('click', function() {
        if (Backend.isLoggedIn()) {
         
            if (confirm('Do you want to logout?')) {
                Backend.logout();
                updateLoginStatus();
                showNotification('Logged out successfully!', 'success');
            }
        } else {
            
            loginModal.classList.add('show');
        }
    });


    closeModal.addEventListener('click', function() {
        loginModal.classList.remove('show');
        loginMessage.className = 'login-message';
        loginMessage.textContent = '';
    });

  
    window.addEventListener('click', function(event) {
        if (event.target === loginModal) {
            loginModal.classList.remove('show');
            loginMessage.className = 'login-message';
            loginMessage.textContent = '';
        }
    });

    
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();
        handleLogin();
    });

    searchBtn.addEventListener('click', function() {
        performSearch();
    });

    searchInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            performSearch();
        }
    });

   
    searchInput.addEventListener('input', function() {
        performSearch();
    });
}


function handleLogin() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    const result = Backend.authenticateUser(username, password);

    if (result.success) {
     
        localStorage.setItem('loggedInUser', JSON.stringify(result.user));
        
    
        loginMessage.className = 'login-message success';
        loginMessage.textContent = result.message;

      
        setTimeout(function() {
            loginModal.classList.remove('show');
            loginForm.reset();
            loginMessage.className = 'login-message';
            loginMessage.textContent = '';
            updateLoginStatus();
        }, 1500);
    } else {
        // Show error message
        loginMessage.className = 'login-message error';
        loginMessage.textContent = result.message;
    }
}

// Update login button status
function updateLoginStatus() {
    if (Backend.isLoggedIn()) {
        const user = Backend.getCurrentUser();
        loginBtn.textContent = `Logout (${user.name})`;
        loginBtn.style.background = '#4ecdc4';
    } else {
        loginBtn.textContent = 'Login';
        loginBtn.style.background = '';
    }
}

// Perform search
function performSearch() {
    const query = searchInput.value;
    const results = Backend.searchFruits(query);
    displayFruits(results);
}

// Display fruits in grid
function displayFruits(fruits) {
    if (fruits.length === 0) {
        fruitsGrid.innerHTML = '';
        noResults.style.display = 'block';
        return;
    }

    noResults.style.display = 'none';
    fruitsGrid.innerHTML = '';

    fruits.forEach(function(fruit, index) {
        const fruitCard = createFruitCard(fruit, index);
        fruitsGrid.appendChild(fruitCard);
    });
}

// Create fruit card element
function createFruitCard(fruit, index) {
    const card = document.createElement('div');
    card.className = 'fruit-card';
    card.style.animationDelay = `${index * 0.1}s`;

    // Determine stock class
    let stockClass = '';
    if (fruit.stockLevel === 'low') {
        stockClass = 'low';
    } else if (fruit.stockLevel === 'out') {
        stockClass = 'out';
    }

    card.innerHTML = `
        <span class="fruit-icon">${fruit.icon}</span>
        <h3 class="fruit-name">${fruit.name}</h3>
        <p class="fruit-description">${fruit.description}</p>
        <div class="fruit-details">
            <div>
                <div class="fruit-price">₹${fruit.price}</div>
                <div class="fruit-unit">${fruit.unit}</div>
            </div>
            <div class="fruit-stock ${stockClass}">${fruit.stock}</div>
        </div>
    `;

    // Add click animation
    card.addEventListener('click', function() {
        card.style.transform = 'scale(0.95)';
        setTimeout(function() {
            card.style.transform = '';
        }, 200);
        showFruitDetails(fruit);
    });

    return card;
}

// Show fruit details (can be expanded to show modal with more info)
function showFruitDetails(fruit) {
    showNotification(`${fruit.name} - ₹${fruit.price} ${fruit.unit}`, 'info');
}

// Show notification
function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#d4edda' : type === 'error' ? '#f8d7da' : '#d1ecf1'};
        color: ${type === 'success' ? '#155724' : type === 'error' ? '#721c24' : '#0c5460'};
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideInRight 0.3s;
        font-weight: 600;
    `;
    notification.textContent = message;

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(function() {
        notification.style.animation = 'slideOutRight 0.3s';
        setTimeout(function() {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add animations to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}