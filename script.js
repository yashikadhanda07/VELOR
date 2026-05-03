/* ============================================
   VELOR – Luxury Perfumes
   JavaScript – Animations & Interactivity
============================================ */

// ========== PRELOADER ==========
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.classList.add('hidden');
        // Trigger hero animations after preloader
        document.querySelectorAll('.hero .fade-up').forEach(el => {
            el.style.animationPlayState = 'running';
        });
    }, 2200);
});

// ========== NAVBAR SCROLL EFFECT ==========
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 60) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ========== MOBILE MENU ==========
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('open');
    document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
});

// Close menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('open');
        document.body.style.overflow = '';
    });
});

// ========== ACTIVE NAV LINK ON SCROLL ==========
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveNav() {
    const scrollPos = window.pageYOffset + 150;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNav);

// ========== HERO PARTICLES ==========
function createParticles() {
    const container = document.getElementById('heroParticles');
    if (!container) return;

    const particleCount = 35;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('hero-particle');

        const size = Math.random() * 3 + 1;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 8}s`;
        particle.style.animationDuration = `${Math.random() * 6 + 5}s`;

        container.appendChild(particle);
    }
}

createParticles();

// ========== SCROLL REVEAL ANIMATION ==========
const revealElements = document.querySelectorAll('.reveal');

function revealOnScroll() {
    const windowHeight = window.innerHeight;
    const revealPoint = 120;

    revealElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - revealPoint) {
            el.classList.add('active');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', () => {
    setTimeout(revealOnScroll, 300);
});

// ========== SMOOTH SCROLL FOR ANCHOR LINKS ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetEl = document.querySelector(targetId);

        if (targetEl) {
            const navHeight = navbar.offsetHeight;
            const targetPosition = targetEl.offsetTop - navHeight - 10;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========== ADD TO CART FUNCTIONALITY ==========
let cartCount = 0;
const cartCountEl = document.getElementById('cartCount');
const cartNotification = document.getElementById('cartNotification');
const cartNotifText = document.getElementById('cartNotifText');

document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        const productName = this.dataset.name;

        // Animate button
        this.classList.add('added');
        const originalText = this.querySelector('.btn-text').textContent;
        this.querySelector('.btn-text').textContent = 'Added ✓';

        setTimeout(() => {
            this.classList.remove('added');
            this.querySelector('.btn-text').textContent = originalText;
        }, 1500);

        // Update cart count
        cartCount++;
        cartCountEl.textContent = cartCount;
        cartCountEl.style.transform = 'scale(1.4)';
        setTimeout(() => {
            cartCountEl.style.transform = 'scale(1)';
        }, 300);

        // Show notification
        cartNotifText.textContent = `${productName} added to cart!`;
        cartNotification.classList.add('show');
        setTimeout(() => {
            cartNotification.classList.remove('show');
        }, 2500);
    });
});

// ========== WISHLIST TOGGLE ==========
document.querySelectorAll('.wishlist-btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const icon = this.querySelector('i');

        if (icon.classList.contains('fas')) {
            icon.classList.replace('fas', 'far');
            this.style.background = 'rgba(0, 0, 0, 0.6)';
            this.style.color = 'var(--gold)';
        } else {
            icon.classList.replace('far', 'fas');
            this.style.background = '#e74c3c';
            this.style.color = '#fff';
            this.style.borderColor = '#e74c3c';
        }

        // Pulse animation
        this.style.transform = 'scale(1.3)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 200);
    });
});

// ========== BACK TO TOP ==========
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 600) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ========== NEWSLETTER FORM ==========
const newsletterForm = document.getElementById('newsletterForm');

newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('emailInput');
    const email = emailInput.value;

    if (email) {
        // Show success notification
        cartNotifText.textContent = 'Subscribed successfully! 🎉';
        cartNotification.querySelector('i').className = 'fas fa-check-circle';
        cartNotification.classList.add('show');

        setTimeout(() => {
            cartNotification.classList.remove('show');
        }, 3000);

        emailInput.value = '';
    }
});

// ========== PARALLAX ON MOUSE MOVE (HERO) ==========
const heroContent = document.querySelector('.hero-content');

document.querySelector('.hero').addEventListener('mousemove', (e) => {
    const xAxis = (window.innerWidth / 2 - e.pageX) / 60;
    const yAxis = (window.innerHeight / 2 - e.pageY) / 60;

    if (heroContent) {
        heroContent.style.transform = `translate(${xAxis}px, ${yAxis}px)`;
    }
});

document.querySelector('.hero').addEventListener('mouseleave', () => {
    if (heroContent) {
        heroContent.style.transform = 'translate(0, 0)';
        heroContent.style.transition = 'transform 0.5s ease';
    }
});

document.querySelector('.hero').addEventListener('mouseenter', () => {
    if (heroContent) {
        heroContent.style.transition = 'none';
    }
});

// ========== PRODUCT CARD TILT EFFECT ==========
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mousemove', function (e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 25;
        const rotateY = (centerX - x) / 25;

        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        this.style.transition = 'transform 0.5s ease';
    });

    card.addEventListener('mouseenter', function () {
        this.style.transition = 'none';
    });
});

// ========== COUNTER ANIMATION (About Section) ==========
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 40;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 40);
}

const expNumber = document.querySelector('.exp-number');
let counterAnimated = false;

if (expNumber) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !counterAnimated) {
                counterAnimated = true;
                animateCounter(expNumber, 10);
            }
        });
    }, { threshold: 0.5 });

    observer.observe(expNumber);
}

// ========== FLOATING GOLD DUST PARTICLES (BOTTLE) ==========
function createBottleDust() {
    const dustContainer = document.getElementById('bottleDust');
    if (!dustContainer) return;

    const dustCount = 25;

    for (let i = 0; i < dustCount; i++) {
        const dust = document.createElement('div');
        dust.classList.add('gold-dust-particle');

        const size = Math.random() * 2.5 + 1;
        dust.style.width = `${size}px`;
        dust.style.height = `${size}px`;
        dust.style.left = `${Math.random() * 100}%`;
        dust.style.top = `${Math.random() * 100}%`;
        dust.style.setProperty('--dust-delay', `${Math.random() * 6}s`);
        dust.style.setProperty('--dust-duration', `${Math.random() * 4 + 4}s`);
        dust.style.setProperty('--dust-drift', `${(Math.random() - 0.5) * 30}px`);
        dust.style.setProperty('--dust-drift-end', `${(Math.random() - 0.5) * 20}px`);

        dustContainer.appendChild(dust);
    }
}

createBottleDust();

// ========== IMAGE LAZY LOADING ==========
const images = document.querySelectorAll('.product-image, .about-image');

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '1';
                img.style.filter = 'blur(0)';
                imageObserver.unobserve(img);
            }
        });
    }, { rootMargin: '50px' });

    images.forEach(img => {
        img.style.opacity = '0';
        img.style.filter = 'blur(10px)';
        img.style.transition = 'opacity 0.8s ease, filter 0.8s ease';
        imageObserver.observe(img);
    });
}

// ========== SEARCH MODAL (Simple Toggle) ==========
const searchBtn = document.getElementById('searchBtn');

searchBtn.addEventListener('click', () => {
    cartNotifText.textContent = 'Search coming soon!';
    cartNotification.querySelector('i').className = 'fas fa-search';
    cartNotification.classList.add('show');
    setTimeout(() => {
        cartNotification.classList.remove('show');
    }, 2000);
});

// ========== PREVENT RIGHT CLICK ON IMAGES ==========
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('contextmenu', (e) => e.preventDefault());
});

console.log('%c VELOR %c Luxury Perfumes – Owned by Vishu Rana ',
    'background: #c9a84c; color: #0a0a0a; font-family: serif; font-size: 16px; font-weight: bold; padding: 8px 16px;',
    'background: #0a0a0a; color: #c9a84c; font-family: serif; font-size: 12px; padding: 8px 16px;'
);
