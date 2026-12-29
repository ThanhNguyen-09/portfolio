/**
 * Information Security Portfolio - Main Script
 * Handles navigation, typing effect, and animations.
 */

(function () {
    'use strict';

    // ----- Navbar scroll & mobile menu
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    function onScroll() {
        if (window.scrollY > 50) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');

        let current = '';
        document.querySelectorAll('section[id]').forEach(function (section) {
            const top = section.offsetTop;
            const h = section.offsetHeight;
            if (window.scrollY >= top - 100 && window.scrollY < top + h - 100) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(function (link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) link.classList.add('active');
        });
    }

    window.addEventListener('scroll', onScroll);
    onScroll();

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function () {
            navMenu.classList.toggle('active');
        });
        navLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                navMenu.classList.remove('active');
            });
        });
    }

    // ----- Skill bars (Intersection Observer)
    const skillBars = document.querySelectorAll('.skill-fill');
    const observerOptions = { threshold: 0.3, rootMargin: '0px' };
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            const fill = entry.target;
            const width = fill.getAttribute('data-width') || 0;
            fill.style.width = width + '%';
        });
    }, observerOptions);

    skillBars.forEach(function (bar) {
        observer.observe(bar);
    });

    // ----- Current year (footer)
    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // ----- Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
})();
