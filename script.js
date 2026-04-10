// --- PROJECTS DATA ---
const projectsData = [
    {
        id: "1",
        title: "Lumina Finance",
        category: "Web Application",
        problem: "O desafio era consolidar dados financeiros complexos em uma interface fluída, sem sobrecarregar o usuário. As soluções Fintech existentes ou eram muito básicas ou complexas e desatualizadas visualmente.",
        solution: "Criamos um sistema de design monocromático que acalma o olhar, painéis com glassmorphism sutil e gráficos focados no contraste, entregando uma plataforma financeira para a 'moderna era econômica'.",
        techs: ["React", "TypeScript", "TailwindCSS", "Node.js"]
    },
    {
        id: "2",
        title: "Chrono Commerce",
        category: "E-commerce / Mobile",
        problem: "Transformar uma loja de colecionadores de relógios vintage em uma vitrine digital premium que gerasse desejo instantâneo nos consumidores, suportando alto tráfego no lançamento de peças exclusivas.",
        solution: "Desenhamos um app minimalista com fundos ultra-escuros com foco 100% no brilho do produto. Cada interação teve engenharia para fluir a 60fps em dispositivos móveis modernos.",
        techs: ["React Native", "GraphQL", "Shopify API"]
    },
    {
        id: "3",
        title: "Synergy IDE",
        category: "Desktop Software",
        problem: "A maioria das plataformas de colaboração de código parece desordenada. A visão necessitava de uma ferramenta construída do zero focada em fluxo e velocidade de digitação em sessões remotas.",
        solution: "Engenharia visual para um ambiente com distração zero. Cores e contraste testados via acessibilidade rigorosa, aliados a uma arquitetura baseada em WebSockets em tempo real.",
        techs: ["Electron", "Vue.js", "WebSockets", "Rust"]
    },
    {
        id: "4",
        title: "Vertex Security",
        category: "Landing Page",
        problem: "A empresa de ciber-segurança precisava expressar confiança e hiper-modernidade num mercado onde a conversão acontece nos primeiros 5 segundos da visitação da Landing Page.",
        solution: "Página de alto contraste, animações 3D otimizadas e rolagem guiada com storytelling forte, elevando a conversão de leads em 42% no primeiro mês.",
        techs: ["HTML5", "CSS3 Puro", "GSAP", "Three.js"]
    }
];

document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. HEADER DYNAMICS ---
    const header = document.getElementById("header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // --- 2. MOBILE MENU ---
    const hamburgerBtn = document.getElementById("hamburger-menu");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    hamburgerBtn.addEventListener("click", () => {
        const isOpen = navMenu.classList.contains("open");
        
        if (!isOpen) {
            navMenu.classList.add("open");
            // Animate hamburger to X
            hamburgerBtn.children[0].style.transform = "rotate(45deg) translate(5px, 5px)";
            hamburgerBtn.children[1].style.opacity = "0";
            hamburgerBtn.children[2].style.transform = "rotate(-45deg) translate(5px, -5px)";
            const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
            document.body.style.overflow = "hidden"; // Prevent scrolling
            document.body.style.paddingRight = `${scrollbarWidth}px`;
        } else {
            closeMenu();
        }
    });

    function closeMenu() {
        navMenu.classList.remove("open");
        hamburgerBtn.children[0].style.transform = "none";
        hamburgerBtn.children[1].style.opacity = "1";
        hamburgerBtn.children[2].style.transform = "none";
        document.body.style.overflow = "";
        document.body.style.paddingRight = "0px";
    }

    navLinks.forEach(link => {
        link.addEventListener("click", closeMenu);
    });


    // --- 3. INTERSECTION OBSERVER (FADE-IN ANIMATIONS) ---
    const fadeElements = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    fadeElements.forEach(element => {
        appearOnScroll.observe(element);
    });

    // --- 4. MODAL LOGIC ---
    const modal = document.getElementById("project-modal");
    const closeBtn = document.querySelector(".close-modal");
    const backdrop = document.querySelector(".modal-backdrop");
    const projectCards = document.querySelectorAll(".project-card");

    // Modal elements to inject
    const mTitle = document.getElementById("modal-title");
    const mTags = document.getElementById("modal-tags");
    const mProblem = document.getElementById("modal-problem");
    const mSolution = document.getElementById("modal-solution");
    const mTechs = document.getElementById("modal-techs");

    projectCards.forEach(card => {
        card.addEventListener("click", () => {
            const id = card.getAttribute("data-id");
            const data = projectsData.find(item => item.id === id);
            
            if(data) {
                // Populate text
                mTitle.textContent = data.title;
                mProblem.textContent = data.problem;
                mSolution.textContent = data.solution;
                
                // Populate tags
                mTags.innerHTML = `<span>${data.category}</span>`;
                
                // Populate tech stack
                mTechs.innerHTML = "";
                data.techs.forEach(tech => {
                    const el = document.createElement("div");
                    el.classList.add("modal-tech-item");
                    el.textContent = tech;
                    mTechs.appendChild(el);
                });

                // Show modal
                const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
                modal.classList.add("active");
                document.body.style.overflow = "hidden";
                document.body.style.paddingRight = `${scrollbarWidth}px`;
            }
        });
    });

    function closeModal() {
        modal.classList.remove("active");
        document.body.style.overflow = "";
        document.body.style.paddingRight = "0px";
    }

    closeBtn.addEventListener("click", closeModal);
    backdrop.addEventListener("click", closeModal);
    
    // Close on ESC key
    document.addEventListener("keydown", (e) => {
        if(e.key === "Escape" && modal.classList.contains("active")) {
            closeModal();
        }
    });

    // --- 5. FAQ ACCORDION ---
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            // Close all
            faqItems.forEach(el => {
                el.classList.remove('active');
                el.querySelector('.faq-answer').style.maxHeight = null;
            });
            if (!isActive) {
                item.classList.add('active');
                const answer = item.querySelector('.faq-answer');
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });

    // --- 6. CUSTOM CURSOR ---
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    
    // Only init if device has hover capability
    if (window.matchMedia("(pointer: fine)").matches && cursorDot && cursorOutline) {
        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;
            
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;
            
            // outline with slight delay via animation frame
            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 500, fill: "forwards" });
        });

        const hoverEls = document.querySelectorAll('a, button, .project-card, .faq-question, .tech-item');
        hoverEls.forEach(el => {
            el.addEventListener('mouseenter', () => cursorOutline.classList.add('hovering'));
            el.addEventListener('mouseleave', () => cursorOutline.classList.remove('hovering'));
        });
    }

    // --- 7. BACK TO TOP ---
    const backToTopBtn = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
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

    // --- 8. SCROLL SPY (INDICADOR DE SEÇÃO ATIVA) ---
    const sections = document.querySelectorAll('section[id]');
    
    function scrollSpy() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const sectionId = current.getAttribute('id');
            const navItem = document.querySelector(`.nav-menu a[href*=${sectionId}]`);
            
            if (navItem) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navItem.classList.add('active');
                } else {
                    navItem.classList.remove('active');
                }
            }
        });
    }
    
    window.addEventListener('scroll', scrollSpy);

    // --- 9. CURSOR HOVER FOR INTERACTIVES ---
    if (backToTopBtn && cursorOutline) {
        backToTopBtn.addEventListener('mouseenter', () => cursorOutline.classList.add('hovering'));
        backToTopBtn.addEventListener('mouseleave', () => cursorOutline.classList.remove('hovering'));
    }

    const interactives = document.querySelectorAll('input, textarea, .open-contact, .close-contact, .slider-arrow');
    interactives.forEach(el => {
        el.addEventListener('mouseenter', () => cursorOutline.classList.add('hovering'));
        el.addEventListener('mouseleave', () => cursorOutline.classList.remove('hovering'));
    });

    // --- 10. TESTIMONIAL SLIDER (INFINITE & DRAG) ---
    const testimonialSlider = document.getElementById('testimonial-slider');
    const prevTestBtn = document.querySelector('.prev-testimonial');
    const nextTestBtn = document.querySelector('.next-testimonial');
    
    if (testimonialSlider) {
        let isDown = false;
        let startX;
        let scrollLeft;
        let autoPlayInterval;

        // Clone first and last slides for infinity
        const slides = Array.from(testimonialSlider.children);
        const firstClone = slides[0].cloneNode(true);
        const lastClone = slides[slides.length - 1].cloneNode(true);
        
        testimonialSlider.appendChild(firstClone);
        testimonialSlider.insertBefore(lastClone, slides[0]);

        // Initial position (on the first real slide)
        const updateInitialPosition = () => {
            const slideWidth = testimonialSlider.querySelector('.testimonial-slide').offsetWidth;
            testimonialSlider.scrollLeft = slideWidth;
        };
        
        window.addEventListener('load', updateInitialPosition);
        window.addEventListener('resize', updateInitialPosition);

        // Infinite Loop Logic
        testimonialSlider.addEventListener('scroll', () => {
            const slideWidth = testimonialSlider.querySelector('.testimonial-slide').offsetWidth;
            const totalWidth = testimonialSlider.scrollWidth;
            
            // If scrolled to the first clone (at the end)
            if (testimonialSlider.scrollLeft >= totalWidth - slideWidth) {
                testimonialSlider.style.scrollBehavior = 'auto';
                testimonialSlider.scrollLeft = slideWidth;
                testimonialSlider.style.scrollBehavior = 'smooth';
            }
            
            // If scrolled to the last clone (at the beginning)
            if (testimonialSlider.scrollLeft <= 0) {
                testimonialSlider.style.scrollBehavior = 'auto';
                testimonialSlider.scrollLeft = totalWidth - (slideWidth * 2);
                testimonialSlider.style.scrollBehavior = 'smooth';
            }
        });

        // Navigation Buttons
        nextTestBtn.addEventListener('click', () => {
            const slideWidth = testimonialSlider.querySelector('.testimonial-slide').offsetWidth;
            testimonialSlider.style.scrollBehavior = 'smooth';
            testimonialSlider.scrollLeft += slideWidth;
            resetAutoPlay();
        });

        prevTestBtn.addEventListener('click', () => {
            const slideWidth = testimonialSlider.querySelector('.testimonial-slide').offsetWidth;
            testimonialSlider.style.scrollBehavior = 'smooth';
            testimonialSlider.scrollLeft -= slideWidth;
            resetAutoPlay();
        });

        // Mouse Drag Logic
        testimonialSlider.addEventListener('mousedown', (e) => {
            isDown = true;
            testimonialSlider.classList.add('active-drag');
            testimonialSlider.style.scrollBehavior = 'auto'; // Remove smooth for drag
            startX = e.pageX - testimonialSlider.offsetLeft;
            scrollLeft = testimonialSlider.scrollLeft;
            stopAutoPlay();
        });

        testimonialSlider.addEventListener('mouseleave', () => {
            if (!isDown) return;
            isDown = false;
            testimonialSlider.classList.remove('active-drag');
            testimonialSlider.style.scrollBehavior = 'smooth';
            startAutoPlay();
        });

        testimonialSlider.addEventListener('mouseup', () => {
            isDown = false;
            testimonialSlider.classList.remove('active-drag');
            testimonialSlider.style.scrollBehavior = 'smooth';
            startAutoPlay();
        });

        testimonialSlider.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - testimonialSlider.offsetLeft;
            const walk = (x - startX) * 2; // scroll-fast factor
            testimonialSlider.scrollLeft = scrollLeft - walk;
        });

        // AutoPlay Functionality
        function startAutoPlay() {
            stopAutoPlay();
            autoPlayInterval = setInterval(() => {
                const slideWidth = testimonialSlider.querySelector('.testimonial-slide').offsetWidth;
                testimonialSlider.style.scrollBehavior = 'smooth';
                testimonialSlider.scrollLeft += slideWidth;
            }, 5000); // 5 seconds
        }

        function stopAutoPlay() {
            clearInterval(autoPlayInterval);
        }

        function resetAutoPlay() {
            stopAutoPlay();
            startAutoPlay();
        }

        startAutoPlay();
        
        // Pause on Hover
        testimonialSlider.addEventListener('mouseenter', stopAutoPlay);
        testimonialSlider.addEventListener('mouseleave', startAutoPlay);
    }

    // --- 11. CONTACT MODAL LOGIC ---
    const contactModal = document.getElementById('contact-modal');
    const openContactBtns = document.querySelectorAll('.open-contact');
    const closeContactBtns = document.querySelectorAll('.close-contact');
    const contactForm = document.getElementById('contact-form');
    const contactBody = document.getElementById('contact-modal-body');
    const contactSuccess = document.getElementById('contact-success');

    function openContact() {
        const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
        contactModal.classList.add('active');
        document.body.style.overflow = "hidden";
        document.body.style.paddingRight = `${scrollbarWidth}px`;
        
        // Reset view if previously submitted
        contactBody.style.display = 'block';
        contactSuccess.style.display = 'none';
        contactForm.reset();
    }

    function closeContact() {
        contactModal.classList.remove('active');
        document.body.style.overflow = "";
        document.body.style.paddingRight = "0px";
    }

    openContactBtns.forEach(btn => btn.addEventListener('click', openContact));
    closeContactBtns.forEach(btn => btn.addEventListener('click', closeContact));

    // Backdrop click for contact modal
    contactModal.querySelector('.modal-backdrop').addEventListener('click', closeContact);

    // Form Submission
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        // Simulating "Sending" state
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Enviando...';
        
        setTimeout(() => {
            contactBody.style.display = 'none';
            contactSuccess.style.display = 'block';
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }, 1500);
    });

}); // end DOMContentLoaded

// --- 10. PRELOADER ---
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 1000); // 1s visual preloader
    }
});
