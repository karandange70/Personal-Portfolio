document.addEventListener('DOMContentLoaded', () => {
    
    // --- Dark/Light Mode Toggle ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeToggleIcon = document.getElementById('theme-toggle-icon');
    const themeToggleBtnMobile = document.getElementById('theme-toggle-mobile');
    const themeToggleIconMobile = document.getElementById('theme-toggle-icon-mobile');
    const htmlElement = document.documentElement;

    // Check saved local storage theme or system preference
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        htmlElement.classList.add('dark');
        updateThemeIcons('dark');
    } else {
        htmlElement.classList.remove('dark');
        updateThemeIcons('light');
    }

    function updateThemeIcons(theme) {
        const isDark = theme === 'dark';
        const icons = [themeToggleIcon, themeToggleIconMobile];
        
        icons.forEach(icon => {
            if (!icon) return;
            if (isDark) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
                // Optional: make sun text yellow
                icon.classList.remove('text-slate-600');
                icon.classList.add('text-yellow-400');
            } else {
                icon.classList.remove('fa-sun', 'text-yellow-400');
                icon.classList.add('fa-moon', 'text-slate-600');
            }
        });
    }

    function toggleTheme() {
        if (htmlElement.classList.contains('dark')) {
            htmlElement.classList.remove('dark');
            localStorage.theme = 'light';
            updateThemeIcons('light');
        } else {
            htmlElement.classList.add('dark');
            localStorage.theme = 'dark';
            updateThemeIcons('dark');
        }
    }

    if (themeToggleBtn) themeToggleBtn.addEventListener('click', toggleTheme);
    if (themeToggleBtnMobile) themeToggleBtnMobile.addEventListener('click', toggleTheme);


    // --- Mobile Menu Toggle ---
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    const menuIcon = mobileMenuBtn.querySelector('i');

    function toggleMobileMenu() {
        mobileMenu.classList.toggle('hidden');
        if (mobileMenu.classList.contains('hidden')) {
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
        } else {
            menuIcon.classList.remove('fa-bars');
            menuIcon.classList.add('fa-times');
        }
    }

    mobileMenuBtn.addEventListener('click', toggleMobileMenu);

    // Close mobile menu when clicking a link
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (!mobileMenu.classList.contains('hidden')) {
                toggleMobileMenu();
            }
        });
    });


    // --- Typing Animation ---
    const texts = [
        "MCA Student", 
        "Cloud Computing Enthusiast", 
        "Future Product Manager",
        "Problem Solver"
    ];
    let count = 0;
    let index = 0;
    let currentText = '';
    let letter = '';
    const typingElement = document.getElementById('typed-text');
    let isDeleting = false;

    function type() {
        if (!typingElement) return;

        if (count === texts.length) {
            count = 0;
        }
        
        currentText = texts[count];

        if (isDeleting) {
            letter = currentText.slice(0, --index);
        } else {
            letter = currentText.slice(0, ++index);
        }

        typingElement.textContent = letter;

        let typeSpeed = 100;

        if (isDeleting) {
            typeSpeed /= 2;
        }

        if (!isDeleting && letter.length === currentText.length) {
            typeSpeed = 2000; // Pause at end of text
            isDeleting = true;
        } else if (isDeleting && letter.length === 0) {
            isDeleting = false;
            count++;
            typeSpeed = 500; // Pause before typing new text
        }

        setTimeout(type, typeSpeed);
    }

    // Start typing effect
    setTimeout(type, 1000);


    // --- Scroll Animations (Intersection Observer) ---
    const reveals = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Unobserve after revealing to only animate once
                // observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.15, // Trigger when 15% visible
        rootMargin: "0px 0px -50px 0px" // Trigger slightly before it hits bottom
    });

    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });


    // --- Sticky Navbar & Back to Top & Active Links ---
    const navbar = document.getElementById('navbar');
    const backToTopBtn = document.getElementById('back-to-top');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let currentScroll = window.scrollY;

        // Sticky Navbar styling
        if (currentScroll > 50) {
            navbar.classList.add('scrolled', 'py-0');
            // Decrease padding when scrolled
            navbar.firstElementChild.firstElementChild.classList.remove('h-20');
            navbar.firstElementChild.firstElementChild.classList.add('h-16');
        } else {
            navbar.classList.remove('scrolled', 'py-0');
            navbar.firstElementChild.firstElementChild.classList.add('h-20');
            navbar.firstElementChild.firstElementChild.classList.remove('h-16');
        }

        // Back to Top button visibility
        if (currentScroll > 500) {
            backToTopBtn.classList.remove('opacity-0', 'invisible');
            backToTopBtn.classList.add('opacity-100', 'visible');
        } else {
            backToTopBtn.classList.add('opacity-0', 'invisible');
            backToTopBtn.classList.remove('opacity-100', 'visible');
        }

        // Active link highlighting
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (currentScroll >= (sectionTop - 200)) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active', 'text-primary');
            if (link.getAttribute('href').includes(currentSection) && currentSection !== '') {
                link.classList.add('active', 'text-primary');
            }
        });
    });

    // Back to top scroll action
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Set current year in footer
    const yearElement = document.getElementById('year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
});
