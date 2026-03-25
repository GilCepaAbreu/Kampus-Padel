document.addEventListener("DOMContentLoaded", () => {
    // 1. Preloader Animation
    const preloader = document.querySelector('.preloader');
    const letters = document.querySelectorAll('.loader-text span');
    
    // Initial timeline for loader
    const tl = gsap.timeline();
    
    tl.to(letters, {
        y: 0,
        stagger: 0.1,
        duration: 1,
        ease: "power4.out"
    })
    .to(letters, {
        color: "var(--text-pure)",
        stagger: 0.1,
        duration: 0.5,
        ease: "power2.inOut"
    }, "-=0.5")
    .to(preloader, {
        yPercent: -100,
        duration: 1.2,
        ease: "power4.inOut",
        delay: 0.5
    })
    .add(() => {
        // Init Scroll Animations after preloader
        initScrollAnimations();
    });

    // 2. Custom Cursor
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');
    
    let posX = 0, posY = 0;
    let mouseX = 0, mouseY = 0;
    
    gsap.to({}, 0.016, {
        repeat: -1,
        onRepeat: () => {
            posX += (mouseX - posX) / 9;
            posY += (mouseY - posY) / 9;
            gsap.set(follower, {
                css: {
                    left: posX,
                    top: posY
                }
            });
            gsap.set(cursor, {
                css: {
                    left: mouseX,
                    top: mouseY
                }
            });
        }
    });
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Hover effects for cursor
    const interactiveElements = document.querySelectorAll('a, button, .interactive');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            gsap.to(cursor, { scale: 1.5, duration: 0.3 });
            gsap.to(follower, { scale: 1.5, backgroundColor: 'rgba(0, 229, 255, 0.1)', duration: 0.3 });
        });
        el.addEventListener('mouseleave', () => {
            gsap.to(cursor, { scale: 1, duration: 0.3 });
            gsap.to(follower, { scale: 1, backgroundColor: 'transparent', duration: 0.3 });
        });
    });

    // 3. Navbar logic
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 4. Hamburger Menu Logic
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-links a');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        
        if (mobileMenu.classList.contains('active')) {
            gsap.fromTo('.mobile-links a', 
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.1, duration: 0.5, ease: "power3.out", delay: 0.2 }
            );
        }
    });
    
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
        });
    });

    // 5. Scroll Animations with GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    function initScrollAnimations() {
        // Hero Section Elements
        gsap.to('.hero-badge', { y: 0, opacity: 1, duration: 1, ease: 'power3.out' });
        gsap.to('.hero-title', { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 });
        gsap.to('.hero-subtitle', { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.4 });
        gsap.to('.hero-buttons', { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.6 });
        
        // Paralax effect on hero grid
        gsap.to('.grid-overlay', {
            yPercent: 30,
            ease: "none",
            scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });

        // Universal Reveal Animations
        const revealUpElements = document.querySelectorAll('.reveal-up:not(.hero-badge):not(.hero-title):not(.hero-subtitle):not(.hero-buttons)');
        revealUpElements.forEach((el) => {
            gsap.to(el, {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            });
        });

        const revealLeftElements = document.querySelectorAll('.reveal-left');
        revealLeftElements.forEach((el) => {
            gsap.to(el, {
                x: 0,
                opacity: 1,
                duration: 1.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            });
        });

        const revealRightElements = document.querySelectorAll('.reveal-right');
        revealRightElements.forEach((el) => {
            gsap.to(el, {
                x: 0,
                opacity: 1,
                duration: 1.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            });
        });

        const revealFadeElements = document.querySelectorAll('.reveal-fade');
        revealFadeElements.forEach((el) => {
            gsap.to(el, {
                opacity: 1,
                duration: 1.5,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 90%',
                    toggleActions: 'play none none reverse'
                }
            });
        });

        // Info strip parallax effect
        gsap.from('.info-strip', {
            y: 50,
            opacity: 0,
            duration: 1,
            scrollTrigger: {
                trigger: '.info-strip',
                start: 'top 95%',
            }
        });
        
        // Floating Card specific trigger
        gsap.from('.floating-card-1', {
            scale: 0.8,
            rotation: -10,
            opacity: 0,
            duration: 1.5,
            ease: 'elastic.out(1, 0.7)',
            scrollTrigger: {
                trigger: '.about-visuals',
                start: 'top 60%',
            }
        });
    }
});
