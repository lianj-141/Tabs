// Get all tab buttons and tab content elements
const tabButtons = document.querySelectorAll('.tab-button');
const tabContents = document.querySelectorAll('.tab-content');

// Add click event listener to each tab button
tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Get the data-tab attribute value
        const targetTab = button.getAttribute('data-tab');
        
        // Remove active class from all buttons
        tabButtons.forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Remove active class from all tab contents
        tabContents.forEach(content => {
            content.classList.remove('active');
        });
        
        // Add active class to clicked button
        button.classList.add('active');
        
        // Add active class to corresponding tab content
        const targetContent = document.getElementById(targetTab);
        if (targetContent) {
            targetContent.classList.add('active');
        }
    });
});
