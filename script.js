document.addEventListener('DOMContentLoaded', () => {

    // 1. Preloader
    const preloader = document.getElementById('preloader');
    const preloaderText = document.querySelector('.preloader-text');
    const preloaderLine = document.querySelector('.preloader-line');

    if (preloader) {
        gsap.to(preloaderText, { opacity: 1, duration: 1, y: -20, ease: "power2.out" });
        gsap.to(preloaderLine, { width: "200px", duration: 1.5, ease: "power2.inOut", delay: 0.5 });

        gsap.to(preloader, {
            yPercent: -100,
            duration: 1,
            ease: "power4.inOut",
            delay: 2,
            onComplete: () => {
                preloader.style.display = 'none';
                initHeroAnimations();
            }
        });
    } else {
        initHeroAnimations();
    }

    // 2. Custom Cursor
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    if (cursorDot && cursorOutline && window.innerWidth > 768) {
        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            // Subtle trailing effect for outline
            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 500, fill: "forwards" });
        });

        // Hover effects for links and buttons
        document.querySelectorAll('a, button, .menu-toggle').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorDot.style.transform = 'translate(-50%, -50%) scale(0)';
                cursorOutline.style.transform = 'translate(-50%, -50%) scale(2)';
                cursorOutline.style.backgroundColor = 'rgba(212, 175, 55, 0.1)';
            });
            el.addEventListener('mouseleave', () => {
                cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
                cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
                cursorOutline.style.backgroundColor = 'transparent';
            });
        });
    }

    // 3. Navbar & Mobile Menu
    const navbar = document.getElementById('navbar');
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        document.querySelectorAll('.hover-link').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // 4. Hero Animations (Runs after preloader)
    function initHeroAnimations() {
        gsap.fromTo('.gsap-hero-reveal',
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power3.out" }
        );
    }

    // Hero Background Slideshow
    const heroSlides = document.querySelectorAll('#hero-slideshow .slide');
    let currentHeroSlide = 0;

    if (heroSlides.length > 0) {
        setInterval(() => {
            heroSlides[currentHeroSlide].classList.remove('active');
            currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length;
            heroSlides[currentHeroSlide].classList.add('active');
        }, 5000);
    }

    // 5. GSAP ScrollTrigger Animations
    gsap.registerPlugin(ScrollTrigger);

    // Fade Up General
    gsap.utils.toArray('.gsap-fade-up').forEach(element => {
        gsap.fromTo(element,
            { y: 60, opacity: 0 },
            {
                y: 0, opacity: 1, duration: 1, ease: "power3.out",
                scrollTrigger: {
                    trigger: element,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });

    // Fade Right/Left for Contact
    if (document.querySelector('.gsap-fade-right')) {
        gsap.fromTo('.gsap-fade-right',
            { x: -50, opacity: 0 },
            { x: 0, opacity: 1, duration: 1, scrollTrigger: { trigger: '.contact', start: "top 70%" } }
        );
        gsap.fromTo('.gsap-fade-left',
            { x: 50, opacity: 0 },
            { x: 0, opacity: 1, duration: 1, scrollTrigger: { trigger: '.contact', start: "top 70%" } }
        );
    }

    // Stagger Cards (Services)
    if (document.querySelector('.services-grid')) {
        gsap.fromTo('.gsap-stagger-card',
            { y: 50, opacity: 0 },
            {
                y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power2.out",
                scrollTrigger: {
                    trigger: '.services-grid',
                    start: "top 80%"
                }
            }
        );
    }

    // About Parallax Images
    gsap.utils.toArray('.img-box').forEach(imgBox => {
        const speed = imgBox.getAttribute('data-speed');
        gsap.to(imgBox, {
            y: () => (1 - parseFloat(speed)) * 100,
            ease: "none",
            scrollTrigger: {
                trigger: '.about-image-wrapper',
                start: "top bottom",
                end: "bottom top",
                scrub: 1
            }
        });
    });

    // 6. GLightbox Initialization
    const lightbox = GLightbox({
        selector: '.glightbox',
        touchNavigation: true,
        loop: true,
        zoomable: true,
        openEffect: 'zoom',
        closeEffect: 'fade',
        cssEfects: {
            fade: { in: 'fadeIn', out: 'fadeOut' },
            zoom: { in: 'zoomIn', out: 'zoomOut' }
        }
    });

    // 7. Swiper Initialization (Testimonials)
    const testimonialSwiper = new Swiper('.testimonial-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        grabCursor: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 2 }
        }
    });

    // 8. Gallery Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (filterBtns.length > 0 && galleryItems.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active state
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                // Using standard CSS scale for filtering
                galleryItems.forEach(item => {
                    if (filterValue === 'all' || item.classList.contains(filterValue)) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.transform = 'scale(1)';
                            item.style.opacity = '1';
                        }, 50);
                    } else {
                        item.style.transform = 'scale(0.8)';
                        item.style.opacity = '0';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 400); // Matches CSS transition duration
                    }
                });

                // Refresh ScrollTrigger after layout change
                setTimeout(() => ScrollTrigger.refresh(), 500);
            });
        });
    }

    // 9. Cinematic Reel Auto-Slideshow & Progress
    const reelSlides = document.querySelectorAll('.reel-slide');
    const progressBar = document.getElementById('reelProgressBar');
    let currentReelSlide = 0;
    const reelDuration = 4000; // 4 seconds per slide

    if (reelSlides.length > 0 && progressBar) {
        function updateReel() {
            // Reset Progress Bar
            progressBar.style.transition = 'none';
            progressBar.style.width = '0%';

            // Remove active from old slide
            reelSlides[currentReelSlide].classList.remove('active');

            // Increment and add active to new slide
            currentReelSlide = (currentReelSlide + 1) % reelSlides.length;
            reelSlides[currentReelSlide].classList.add('active');

            // Animate progress bar
            setTimeout(() => {
                progressBar.style.transition = `width ${reelDuration}ms linear`;
                progressBar.style.width = '100%';
            }, 50);
        }

        // Start initial progress animation
        progressBar.style.transition = `width ${reelDuration}ms linear`;
        progressBar.style.width = '100%';

        setInterval(updateReel, reelDuration);
    }
});
