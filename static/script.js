// Credit Card Generator - Interactive JavaScript

class CreditCardGenerator {
    constructor() {
        this.initializeElements();
        this.bindEvents();
        this.currentResults = [];
    }

    initializeElements() {
        // Form elements
        this.form = document.getElementById('generatorForm');
        this.numCardsInput = document.getElementById('numCards');
        this.formatRadios = document.querySelectorAll('input[name="format"]');
        this.separatorSelect = document.getElementById('separator');
        this.generateBtn = document.getElementById('generateBtn');

        // Results elements
        this.resultsContainer = document.getElementById('resultsContainer');
        this.resultsActions = document.getElementById('resultsActions');
        this.resultsInfo = document.getElementById('resultsInfo');
        this.cardCount = document.getElementById('cardCount');
        this.copyBtn = document.getElementById('copyBtn');
        this.clearBtn = document.getElementById('clearBtn');

        // Overlay and notifications
        this.loadingOverlay = document.getElementById('loadingOverlay');
        this.toast = document.getElementById('toast');
        this.toastMessage = document.getElementById('toastMessage');
    }

    bindEvents() {
        // Form submission
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.generateCards();
        });

        // Real-time validation
        this.numCardsInput.addEventListener('input', () => {
            this.validateInput();
        });

        // Button actions
        this.copyBtn.addEventListener('click', () => {
            this.copyToClipboard();
        });

        this.clearBtn.addEventListener('click', () => {
            this.clearResults();
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey) {
                switch (e.key) {
                    case 'Enter':
                        e.preventDefault();
                        this.generateCards();
                        break;
                    case 'c':
                        if (this.currentResults.length > 0) {
                            e.preventDefault();
                            this.copyToClipboard();
                        }
                        break;
                }
            }
        });

        // Auto-focus on page load
        window.addEventListener('load', () => {
            this.numCardsInput.focus();
        });
    }

    validateInput() {
        const value = parseInt(this.numCardsInput.value);
        const isValid = value >= 1 && value <= 100;
        
        this.generateBtn.disabled = !isValid;
        
        if (!isValid && this.numCardsInput.value !== '') {
            this.numCardsInput.style.borderColor = 'var(--error-color)';
            this.showToast('Please enter a number between 1 and 100', 'error');
        } else {
            this.numCardsInput.style.borderColor = 'var(--border)';
        }
    }

    async generateCards() {
        if (this.generateBtn.disabled) return;

        const formData = {
            num_cards: parseInt(this.numCardsInput.value),
            format_option: document.querySelector('input[name="format"]:checked').value,
            separator: this.separatorSelect.value
        };

        try {
            this.showLoading(true);
            this.generateBtn.disabled = true;

            const response = await fetch('/generate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (data.success) {
                this.displayResults(data);
                this.showToast(`Successfully generated ${data.count} card numbers!`, 'success');
            } else {
                this.showToast(data.error || 'Failed to generate cards', 'error');
            }
        } catch (error) {
            console.error('Generation error:', error);
            this.showToast('Network error. Please try again.', 'error');
        } finally {
            this.showLoading(false);
            this.generateBtn.disabled = false;
        }
    }

    displayResults(data) {
        this.currentResults = data.cards;
        
        // Clear placeholder
        this.resultsContainer.innerHTML = '';
        this.resultsContainer.classList.add('has-results');

        // Create individual card elements
        const resultsContent = document.createElement('div');
        resultsContent.className = 'results-content';

        data.cards.forEach((card, index) => {
            const cardElement = document.createElement('div');
            cardElement.className = 'card-number';
            cardElement.textContent = card;
            cardElement.title = 'Click to copy this number';
            
            // Individual card copy functionality
            cardElement.addEventListener('click', () => {
                this.copyTextToClipboard(card);
                this.showToast('Card number copied!', 'success');
            });

            resultsContent.appendChild(cardElement);
        });

        this.resultsContainer.appendChild(resultsContent);

        // Show actions and info
        this.resultsActions.style.display = 'flex';
        this.resultsInfo.style.display = 'flex';
        this.cardCount.textContent = data.count;

        // Smooth scroll to results
        this.resultsContainer.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
        });
    }

    async copyToClipboard() {
        if (this.currentResults.length === 0) return;

        const formatOption = document.querySelector('input[name="format"]:checked').value;
        const separator = this.separatorSelect.value;

        let separatorChar = '\n';
        switch (separator) {
            case 'space':
                separatorChar = ' ';
                break;
            case 'comma':
                separatorChar = ', ';
                break;
        }

        const textToCopy = this.currentResults.join(separatorChar);
        
        try {
            await this.copyTextToClipboard(textToCopy);
            this.showToast(`Copied ${this.currentResults.length} card numbers!`, 'success');
            
            // Visual feedback
            this.copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
            setTimeout(() => {
                this.copyBtn.innerHTML = '<i class="fas fa-copy"></i> Copy All';
            }, 2000);
        } catch (error) {
            this.showToast('Failed to copy to clipboard', 'error');
        }
    }

    async copyTextToClipboard(text) {
        if (navigator.clipboard) {
            await navigator.clipboard.writeText(text);
        } else {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = text;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
        }
    }

    clearResults() {
        this.currentResults = [];
        
        // Reset container
        this.resultsContainer.innerHTML = `
            <div class="placeholder">
                <i class="fas fa-credit-card placeholder-icon"></i>
                <p>Click "Generate Cards" to create random credit card numbers</p>
                <small>Perfect for testing forms, databases, or learning about data validation</small>
            </div>
        `;
        
        this.resultsContainer.classList.remove('has-results');
        this.resultsActions.style.display = 'none';
        this.resultsInfo.style.display = 'none';
        
        this.showToast('Results cleared', 'success');
    }

    showLoading(show) {
        this.loadingOverlay.style.display = show ? 'flex' : 'none';
        
        if (show) {
            this.generateBtn.innerHTML = '<i class="fas fa-sync fa-spin"></i> Generating...';
        } else {
            this.generateBtn.innerHTML = '<i class="fas fa-magic"></i> Generate Cards';
        }
    }

    showToast(message, type = 'success') {
        this.toastMessage.textContent = message;
        this.toast.className = `toast ${type}`;
        this.toast.style.display = 'flex';

        // Auto-hide after 3 seconds
        setTimeout(() => {
            this.hideToast();
        }, 3000);
    }

    hideToast() {
        this.toast.style.display = 'none';
    }
}

// Enhanced Features
class EnhancedFeatures {
    constructor() {
        this.initializeAnimations();
        this.initializeTheme();
        this.initializeAccessibility();
    }

    initializeAnimations() {
        // Intersection Observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observe main sections
        document.querySelectorAll('.control-panel, .results-section').forEach(el => {
            observer.observe(el);
        });
    }

    initializeTheme() {
        // Add theme toggle if needed (future enhancement)
        // Currently using light theme
    }

    initializeAccessibility() {
        // Add keyboard navigation hints
        const generateBtn = document.getElementById('generateBtn');
        generateBtn.title = 'Generate cards (Ctrl+Enter)';

        // Add ARIA labels for better screen reader support
        document.getElementById('numCards').setAttribute('aria-describedby', 'cards-help');
        
        // Focus management
        this.manageFocusOrder();
    }

    manageFocusOrder() {
        const focusableElements = [
            '#numCards',
            'input[name="format"]',
            '#separator',
            '#generateBtn',
            '#copyBtn',
            '#clearBtn'
        ];

        let currentIndex = 0;

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                // Custom tab handling could be added here if needed
            }
        });
    }
}

// Utility Functions
const Utils = {
    // Format number with commas
    formatNumber: (num) => {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },

    // Debounce function for input validation
    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Check if device is mobile
    isMobile: () => {
        return window.innerWidth <= 768;
    }
};

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Credit Card Generator UI Loaded');
    console.log('📚 Educational tool for learning purposes only!');
    
    // Initialize main application
    const app = new CreditCardGenerator();
    
    // Initialize enhanced features
    const enhanced = new EnhancedFeatures();
    
    // Add some visual flair
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
    
    // Development mode logging
    if (window.location.hostname === 'localhost') {
        console.log('🔧 Development mode active');
        window.ccGenerator = app; // Make app accessible in console for debugging
    }
});

// Add CSS animations via JavaScript
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        animation: slideUp 0.6s ease-out forwards;
    }
    
    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .loaded {
        opacity: 1;
    }
`;
document.head.appendChild(style);
