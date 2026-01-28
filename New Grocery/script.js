// Add to Cart functionality
document.addEventListener('DOMContentLoaded', function() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const itemName = this.getAttribute('data-item');
            alert(`${itemName} added to cart!`);
        });
    });

    // Login form functionality
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault();
            // Simple login logic: assume any email/password is valid
            // In a real app, this would involve authentication
            alert('Login successful!');
            window.location.href = 'index.html';
        });
    }
});
