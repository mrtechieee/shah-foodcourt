// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const closeMenu = document.querySelector('.close-menu');
const mobileLinks = document.querySelectorAll('.mobile-links a');

hamburger.addEventListener('click', () => {
    mobileMenu.classList.add('active');
});

closeMenu.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
});

mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });
});

// Initial Fade-up Animation on Load
window.addEventListener('DOMContentLoaded', () => {
    const fadeElements = document.querySelectorAll('.fade-up');
    fadeElements.forEach(el => {
        setTimeout(() => {
            el.classList.add('active');
        }, 100);
    });
});

// Scroll Reveal Animation Builder
const revealElements = document.querySelectorAll('.reveal');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Optional: observer.unobserve(entry.target) if we only want it to animate once
        }
    });
};

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

function setupReveal() {
    document.querySelectorAll('.reveal').forEach(el => {
        revealObserver.observe(el);
    });
}
// We will call setupReveal() whenever we add new stuff, or just here
setupReveal();

// Menu Filtering Logic
const filterBtns = document.querySelectorAll('.filter-btn');
const menuItems = document.querySelectorAll('.menu-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        menuItems.forEach(item => {
            if (filterValue === 'all' || item.classList.contains(filterValue)) {
                item.style.display = 'flex';
                // Trigger reflow to restart animation
                item.style.animation = 'none';
                item.offsetHeight; /* trigger reflow */
                item.style.animation = null;
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// Reservation Form Handling
const resForm = document.querySelector('.reservation-form');
if (resForm) {
    resForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = resForm.querySelector('button');
        const msg = resForm.querySelector('.form-message');

        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';

        // Simulate API call
        setTimeout(() => {
            btn.innerHTML = 'Table Reserved!';
            btn.style.backgroundColor = '#28a745';
            btn.style.borderColor = '#28a745';
            msg.textContent = 'Thank you! Your reservation has been confirmed. We will contact you shortly.';
            resForm.reset();

            setTimeout(() => {
                btn.innerHTML = 'Reserve Table';
                btn.style.backgroundColor = 'var(--accent-color)';
                btn.style.borderColor = 'var(--accent-color)';
                msg.textContent = '';
            }, 5000);
        }, 1500);
    });
}
