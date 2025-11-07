// Initialize AOS
AOS.init({
    duration: 1000,
    once: true
});

// Cursor effect
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    setTimeout(() => {
        cursorFollower.style.left = e.clientX + 'px';
        cursorFollower.style.top = e.clientY + 'px';
    }, 100);
});

// Theme switcher
function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    const themeToggle = document.getElementById('themeToggle');
    themeToggle.innerHTML = theme === 'dark' ? '☀️' : '🌙';
}

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme') || 'light';
setTheme(savedTheme);

// Theme toggle button click handler
document.getElementById('themeToggle').addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    setTheme(currentTheme === 'dark' ? 'light' : 'dark');
});

// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.classList.toggle('active');
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Form validation and submission
document.getElementById('eventForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Basic form validation
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const place = document.getElementById('place').value;
    const eventType = document.getElementById('eventType').value;
    const message = document.getElementById('message').value;

    if (!name || !email || !phone || !place || !eventType || !message) {
        alert('Please fill in all fields');
        return;
    }

    // Phone number validation
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone)) {
        alert('Please enter a valid 10-digit phone number');
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return;
    }

    // Here you would typically send the form data to your server
    // For now, we'll just show a success message
    
});

// Dynamic form label animation
document.querySelectorAll('.form-group input, .form-group textarea').forEach(element => {
    element.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });

    element.addEventListener('blur', function() {
        if (!this.value) {
            this.parentElement.classList.remove('focused');
        }
    });
});

// Enhanced dropdown interactions
document.querySelectorAll('.form-group select').forEach(select => {
    // Add animation class when dropdown is opened
    select.addEventListener('mousedown', function() {
        this.classList.add('dropdown-open');
    });

    // Remove animation class when dropdown is closed
    select.addEventListener('blur', function() {
        this.classList.remove('dropdown-open');
    });

    // Change color based on selected option
    select.addEventListener('change', function() {
        const selectedOption = this.options[this.selectedIndex];
        const optgroupLabel = selectedOption.closest('optgroup')?.label || '';
        
        // Remove any existing color classes
        this.className = 'dropdown-select';
        
        // Add appropriate color class based on selection
        if (optgroupLabel.includes('Wedding')) {
            this.classList.add('wedding-theme');
        } else if (optgroupLabel.includes('Birthday')) {
            this.classList.add('birthday-theme');
        } else if (optgroupLabel.includes('Stage')) {
            this.classList.add('stage-theme');
        }
    });
});

// Rest of your existing JavaScript code...