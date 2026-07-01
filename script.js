// Slider functionality
let slideIndex = 0;
const slides = document.querySelectorAll('.project-slide');
const dots = document.querySelectorAll('.dot');

function showSlide(index) {
    if (index >= slides.length) {
        slideIndex = 0;
    } else if (index < 0) {
        slideIndex = slides.length - 1;
    } else {
        slideIndex = index;
    }

    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    slides[slideIndex].classList.add('active');
    dots[slideIndex].classList.add('active');
}

function changeSlide(direction) {
    showSlide(slideIndex + direction);
}

function currentSlide(index) {
    showSlide(index);
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.padding = '15px 0';
        navbar.style.background = 'rgba(10, 10, 10, 1)';
    } else {
        navbar.style.padding = '20px 0';
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
    }
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.skill-item, .contact-card').forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px)';
    item.style.transition = 'all 0.6s ease';
    observer.observe(item);
});

// Auto slide every 5 seconds
setInterval(() => {
    changeSlide(1);
}, 5000);

// Keyboard navigation for slider
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') changeSlide(-1);
    else if (e.key === 'ArrowRight') changeSlide(1);
});

// Active nav link based on scroll position
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);

        if (navLink && scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-links a').forEach(link => link.style.color = '#ffffff');
            navLink.style.color = '#cccccc';
        }
    });
});

// Loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ============ TILT / POPUP CARD EFFECT ============
function initTiltEffect() {
    const cards = document.querySelectorAll('.skill-item, .contact-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const cx = rect.width / 2;
            const cy = rect.height / 2;

            const rotateX = ((y - cy) / cy) * -12;
            const rotateY = ((x - cx) / cx) * 12;

            card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.06) translateY(-6px)`;
            card.style.boxShadow = `${-rotateY * 1.5}px ${rotateX * 1.5}px 30px rgba(0,0,0,0.2)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(600px) rotateX(0deg) rotateY(0deg) scale(1) translateY(0)';
            card.style.boxShadow = '';
            card.style.transition = 'transform 0.4s ease, box-shadow 0.4s ease';
        });

        card.addEventListener('mouseenter', () => {
            card.style.transition = 'transform 0.1s ease, box-shadow 0.1s ease';
        });
    });
}

window.addEventListener('load', () => {
    initTiltEffect();
});

// ───────── TYPEWRITER ─────────
const typewriterEl = document.getElementById('typewriter');
const phrases = [
    'Profesional dalam menciptakan dunia virtual yang menakjubkan',
    'Roblox Map Builder & Environment Designer',
    'Siap mewujudkan map impian kamu'
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
        typewriterEl.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typewriterEl.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
    }

    let speed = isDeleting ? 40 : 70;

    if (!isDeleting && charIndex === currentPhrase.length) {
        // selesai ngetik — tunggu 2 detik lalu hapus
        speed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        // selesai hapus — pindah ke phrase berikutnya
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        speed = 400;
    }

    setTimeout(type, speed);
}

// mulai setelah page load
window.addEventListener('load', () => {
    setTimeout(type, 1200);
});


const mobileMenu = document.getElementById('mobileMenu');
const mobileMenuClose = document.getElementById('mobileMenuClose');
const mobileOverlay = document.getElementById('mobileOverlay');

function openMenu() {
    hamburger.classList.add('open');
    mobileMenu.classList.add('open');
    mobileOverlay.classList.add('show');

    document.body.style.overflow = 'hidden';
}

function closeMenu() {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    mobileOverlay.classList.remove('show');

    document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {

    if (mobileMenu.classList.contains('open')) {
        closeMenu();
    } else {
        openMenu();
    }

});

mobileMenuClose.addEventListener('click', closeMenu);

mobileOverlay.addEventListener('click', closeMenu);

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeMenu();
    }
});
// ───────── IMAGE MODAL ─────────

const imageModal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');

const modalClose = document.getElementById('modalClose');
const modalPrev = document.getElementById('modalPrev');
const modalNext = document.getElementById('modalNext');

/* FIX IMPORTANT */
const projectImages = document.querySelectorAll('.project-slide img');

let currentImageIndex = 0;

/* OPEN MODAL */

projectImages.forEach((img, index) => {

    img.addEventListener('click', () => {

        currentImageIndex = index;

        updateModalImage();

        imageModal.classList.add('open');

        document.body.style.overflow = 'hidden';

    });

});

/* UPDATE IMAGE */

function updateModalImage() {

    modalImage.src = projectImages[currentImageIndex].src;

}

/* CLOSE MODAL */

function closeImageModal() {

    imageModal.classList.remove('open');

    document.body.style.overflow = '';

}

/* CLOSE BUTTON */

modalClose.addEventListener('click', closeImageModal);

/* CLICK OUTSIDE */

imageModal.addEventListener('click', (e) => {

    if (e.target === imageModal) {

        closeImageModal();

    }

});

/* NEXT */

modalNext.addEventListener('click', (e) => {

    e.stopPropagation();

    currentImageIndex++;

    if (currentImageIndex >= projectImages.length) {

        currentImageIndex = 0;

    }

    updateModalImage();

});

/* PREV */

modalPrev.addEventListener('click', (e) => {

    e.stopPropagation();

    currentImageIndex--;

    if (currentImageIndex < 0) {

        currentImageIndex = projectImages.length - 1;

    }

    updateModalImage();

});

/* ESC + ARROW */

document.addEventListener('keydown', (e) => {

    if (!imageModal.classList.contains('open')) return;

    if (e.key === 'Escape') {

        closeImageModal();

    }

    if (e.key === 'ArrowRight') {

        currentImageIndex++;

        if (currentImageIndex >= projectImages.length) {
            currentImageIndex = 0;
        }

        updateModalImage();

    }

    if (e.key === 'ArrowLeft') {

        currentImageIndex--;

        if (currentImageIndex < 0) {
            currentImageIndex = projectImages.length - 1;
        }

        updateModalImage();

    }

});