// Main JavaScript for Work Categories Landing Page

document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const searchInput = document.getElementById('searchInput');
    const categoryCards = document.querySelectorAll('.category-card');
    const buttons = document.querySelectorAll('.btn');
    const viewTechJobsBtn = document.getElementById('viewTechJobs');
    
    // Add click effect to cards
    categoryCards.forEach(card => {
        card.addEventListener('click', function(e) {
            if (!e.target.classList.contains('btn')) {
                this.style.transform = 'scale(0.98)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 200);
                
                // Get category name from card
                const categoryClass = Array.from(this.classList).find(cls => cls.startsWith('category-'));
                if (categoryClass) {
                    const category = categoryClass.replace('category-', '');
                    console.log(`Category clicked: ${category}`);
                    // In a real app, you would navigate to the category page
                }
            }
        });
    });
    
    // Search functionality
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase().trim();
        
        categoryCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const description = card.querySelector('p').textContent.toLowerCase();
            const category = Array.from(card.classList)
                .find(cls => cls.startsWith('category-'))
                ?.replace('category-', '') || '';
            
            if (title.includes(searchTerm) || 
                description.includes(searchTerm) || 
                category.includes(searchTerm) ||
                searchTerm === '') {
                card.style.display = 'block';
                // Add highlight effect
                if (searchTerm && (title.includes(searchTerm) || description.includes(searchTerm))) {
                    card.style.boxShadow = '0 0 0 3px rgba(67, 97, 238, 0.3)';
                } else {
                    card.style.boxShadow = '';
                }
            } else {
                card.style.display = 'none';
            }
        });
    });
    
    // Add hover effect to buttons
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
        
        // Add click handler for category buttons
        if (button.hasAttribute('data-category')) {
            button.addEventListener('click', function(e) {
                e.stopPropagation();
                const category = this.getAttribute('data-category');
                alert(`Exploring ${category} opportunities! In a real application, this would navigate to the ${category} jobs page.`);
                
                // Add visual feedback
                this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
                this.disabled = true;
                
                setTimeout(() => {
                    this.innerHTML = 'Explore Opportunities';
                    this.disabled = false;
                }, 1500);
            });
        }
    });
    
    // Featured section button
    viewTechJobsBtn.addEventListener('click', function() {
        alert('Redirecting to technology jobs page! In a real application, this would show a filtered list of technology jobs.');
        
        // Scroll to tech card
        const techCard = document.querySelector('.category-tech');
        if (techCard) {
            techCard.scrollIntoView({ behavior: 'smooth' });
            techCard.style.boxShadow = '0 0 0 3px rgba(67, 97, 238, 0.5)';
            setTimeout(() => {
                techCard.style.boxShadow = '';
            }, 3000);
        }
    });
    
    // Initialize with some sample data or animations
    console.log('Work Categories landing page loaded successfully!');
    
    // Add staggered animation to cards on load
    setTimeout(() => {
        categoryCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 50);
            }, index * 100);
        });
    }, 300);
});