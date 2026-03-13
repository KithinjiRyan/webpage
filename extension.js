// Get all filter buttons and cards
const filterButtons = document.querySelectorAll('.filter-button');
const cards = document.querySelectorAll('.card');
const removeButtons = document.querySelectorAll('.remove-btn');
const toggleSwitches = document.querySelectorAll('.toggle-switch');

// Filter Functionality
filterButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Remove 'active' class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add 'active' class to clicked button
        this.classList.add('active');
        
        // Get the filter value
        const filterValue = this.getAttribute('data-filter');
        
        // Show/hide cards based on filter
        cards.forEach(card => {
            if (filterValue === 'all') {
                card.style.display = 'block';
            } else if (filterValue === 'active') {
                // Show only cards with data-status="active"
                if (card.getAttribute('data-status') === 'active') {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            } else if (filterValue === 'inactive') {
                // Show only cards with data-status="inactive"
                if (card.getAttribute('data-status') === 'inactive') {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            }
        });
    });
});

// Remove Button Functionality
removeButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Get the card that contains this button
        const card = this.closest('.card');
        
        // Remove the card from the page
        card.remove();
    });
});

// Toggle Switch Functionality
toggleSwitches.forEach(toggle => {
    toggle.addEventListener('change', function() {
        // Get the card that contains this toggle
        const card = this.closest('.card');
        
        if (this.checked) {
            // Toggle is ON
            card.setAttribute('data-status', 'active');
        } else {
            // Toggle is OFF
            card.setAttribute('data-status', 'inactive');
        }
    });
});