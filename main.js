// Mobile menu toggle
document.getElementById('mobile-menu-btn').addEventListener('click', function() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Typed.js animation for hero text
if (document.getElementById('typed-text')) {
    new Typed('#typed-text', {
        strings: ['мошеннических брокеров', 'форекс-аферистов', 'криптомошенников', 'бинарных мошенников'],
        typeSpeed: 50,
        backSpeed: 30,
        backDelay: 2000,
        loop: true,
        showCursor: true,
        cursorChar: '|'
    });
}

// Counter animations
function animateCounter(elementId, target, duration = 2000) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    }
    
    updateCounter();
}

// Scroll reveal animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            
            // Trigger counter animations
            if (entry.target.querySelector('#counter-1')) {
                animateCounter('counter-1', 500);
                animateCounter('counter-2', 50);
                animateCounter('counter-3', 5);
                animateCounter('counter-4', 89);
            }
        }
    });
}, observerOptions);

// Observe all scroll-reveal elements
document.querySelectorAll('.scroll-reveal').forEach(el => {
    observer.observe(el);
});

// Success counter animation in hero
function animateSuccessCounter() {
    const counter = document.getElementById('success-counter');
    if (!counter) return;
    
    let current = 0;
    const target = 500;
    const increment = target / 100;
    
    function update() {
        current += increment;
        if (current < target) {
            counter.textContent = Math.floor(current);
            requestAnimationFrame(update);
        } else {
            counter.textContent = target;
        }
    }
    
    update();
}

// Start success counter animation after page load
window.addEventListener('load', () => {
    setTimeout(animateSuccessCounter, 1000);
});

// Calculator functions
function openCalculator() {
    document.getElementById('calculator-modal').classList.remove('hidden');
    updateCalculator();
}

function closeCalculator() {
    document.getElementById('calculator-modal').classList.add('hidden');
}

function updateCalculator() {
    const slider = document.getElementById('amount-slider');
    const amountDisplay = document.getElementById('amount-display');
    const fraudType = document.getElementById('fraud-type');
    const successRate = document.getElementById('success-rate');
    const timeframe = document.getElementById('timeframe');
    
    if (!slider || !amountDisplay) return;
    
    const amount = parseInt(slider.value);
    const formattedAmount = amount >= 1000000 ? 
        (amount / 1000000).toFixed(1) + ' млн ₽' : 
        Math.floor(amount / 1000) + ' тыс ₽';
    
    amountDisplay.textContent = formattedAmount;
    
    // Update success rate and timeframe based on fraud type
    const rates = {
        'forex': { rate: 85, time: '30-45 дней' },
        'crypto': { rate: 75, time: '45-60 дней' },
        'binary': { rate: 90, time: '20-30 дней' },
        'investment': { rate: 80, time: '60-90 дней' },
        'other': { rate: 70, time: '45-90 дней' }
    };
    
    const currentType = fraudType?.value || 'forex';
    const data = rates[currentType];
    
    if (successRate) successRate.textContent = data.rate + '%';
    if (timeframe) timeframe.textContent = data.time;
}

// Calculator event listeners
document.addEventListener('DOMContentLoaded', function() {
    const slider = document.getElementById('amount-slider');
    const fraudType = document.getElementById('fraud-type');
    
    if (slider) {
        slider.addEventListener('input', updateCalculator);
    }
    
    if (fraudType) {
        fraudType.addEventListener('change', updateCalculator);
    }
});

function submitCalculation() {
    const amount = document.getElementById('amount-slider').value;
    const fraudType = document.getElementById('fraud-type').value;
    
    // Store data for contact form
    localStorage.setItem('calculatorData', JSON.stringify({
        amount: amount,
        fraudType: fraudType,
        timestamp: new Date().toISOString()
    }));
    
    closeCalculator();
    
    // Scroll to contact form
    document.getElementById('contact').scrollIntoView({
        behavior: 'smooth'
    });
    
    // Show success message
    showNotification('Спасибо! Данные отправлены в форму. Заполните контактную информацию.', 'success');
}

// Contact form handling
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    
    // Add calculator data if available
    const calculatorData = localStorage.getItem('calculatorData');
    if (calculatorData) {
        data.calculator = JSON.parse(calculatorData);
        localStorage.removeItem('calculatorData');
    }
    
    // Simulate form submission
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = 'Отправка...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        this.reset();
        showNotification('Спасибо за заявку! Мы свяжемся с вами в течение 15 минут.', 'success');
    }, 2000);
});

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm ${
        type === 'success' ? 'bg-green-500 text-white' : 
        type === 'error' ? 'bg-red-500 text-white' : 
        'bg-blue-500 text-white'
    }`;
    
    notification.innerHTML = `
        <div class="flex items-center justify-between">
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" class="ml-4 text-white hover:text-gray-200">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
            </button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Parallax effect for hero background
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-bg');
    
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Chat widget simulation (floating button)
const chatWidget = document.createElement('div');
chatWidget.className = 'fixed bottom-6 right-6 z-40';
chatWidget.innerHTML = `
    <button onclick="showNotification('Чат скоро будет доступен! Пока можете оставить заявку в форме.', 'info')" 
            class="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition-all hover:scale-110">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
        </svg>
    </button>
`;

document.body.appendChild(chatWidget);

// Smooth page transitions
function navigateToPage(url) {
    document.body.style.opacity = '0';
    setTimeout(() => {
        window.location.href = url;
    }, 300);
}

// Add page transition styles
const style = document.createElement('style');
style.textContent = `
    body {
        transition: opacity 0.3s ease;
    }
    
    body.loaded {
        opacity: 1;
    }
    
    .hero-bg {
        will-change: transform;
    }
    
    .card-hover {
        will-change: transform;
    }
`;
document.head.appendChild(style);