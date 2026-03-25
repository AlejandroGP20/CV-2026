// ==========================================
// PORTAFOLIO ALEJANDRO GALLARDO
// Funcionalidades: menú móvil, partículas, typed, estela, animaciones
// ==========================================

document.addEventListener('DOMContentLoaded', function () {
    // ==========================================
    // 1. PARTICULAS DE FONDO
    // ==========================================
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            "particles": {
                "number": {
                    "value": 80,
                    "density": {
                        "enable": true,
                        "value_area": 800
                    }
                },
                "color": {
                    "value": "#4f9fff"
                },
                "shape": {
                    "type": "circle"
                },
                "opacity": {
                    "value": 0.3,
                    "random": true
                },
                "size": {
                    "value": 3,
                    "random": true
                },
                "line_linked": {
                    "enable": true,
                    "distance": 150,
                    "color": "#4f9fff",
                    "opacity": 0.2,
                    "width": 1
                },
                "move": {
                    "enable": true,
                    "speed": 2,
                    "direction": "none",
                    "random": true,
                    "straight": false,
                    "out_mode": "out",
                    "bounce": false
                }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": {
                    "onhover": {
                        "enable": true,
                        "mode": "grab"
                    },
                    "onclick": {
                        "enable": true,
                        "mode": "push"
                    },
                    "resize": true
                },
                "modes": {
                    "grab": {
                        "distance": 200,
                        "line_linked": {
                            "opacity": 0.5
                        }
                    },
                    "push": {
                        "particles_nb": 4
                    }
                }
            },
            "retina_detect": true
        });
    }

    // ==========================================
    // 2. TYPED.JS - TEXTO MÁQUINA DE ESCRIBIR
    // ==========================================
    if (document.querySelector('.typed-text') && typeof Typed !== 'undefined') {
        new Typed('.typed-text', {
            strings: [
                'Ingeniero de sistemas',
                'Especialista en soluciones digitales',
            ],
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 2000,
            loop: true,
            showCursor: false
        });
    }

    // ==========================================
    // 3. ESTELA DEL CURSOR (TRAIL EFFECT)
    // ==========================================
    const trailContainer = document.createElement('div');
    trailContainer.className = 'cursor-trail-container';
    document.body.appendChild(trailContainer);

    let mouseX = 0, mouseY = 0;
    const trails = [];
    const trailCount = 15;

    // Crear las partículas de la estela
    for (let i = 0; i < trailCount; i++) {
        const trail = document.createElement('div');
        trail.className = 'cursor-trail';
        trail.style.opacity = 0;
        trailContainer.appendChild(trail);
        trails.push({
            element: trail,
            x: 0,
            y: 0,
            opacity: 0
        });
    }

    let currentIndex = 0;

    document.addEventListener('mousemove', function (e) {
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Actualizar la posición actual
        trails[currentIndex].x = mouseX;
        trails[currentIndex].y = mouseY;
        trails[currentIndex].opacity = 0.8;

        currentIndex = (currentIndex + 1) % trailCount;
    });

    // Animar la estela
    function animateTrail() {
        trails.forEach((trail, index) => {
            // Reducir opacidad gradualmente
            trail.opacity = Math.max(0, trail.opacity - 0.02);

            if (trail.opacity > 0) {
                trail.element.style.display = 'block';
                trail.element.style.left = trail.x + 'px';
                trail.element.style.top = trail.y + 'px';
                trail.element.style.opacity = trail.opacity;
                trail.element.style.transform = `scale(${0.5 + trail.opacity * 0.5})`;
            } else {
                trail.element.style.display = 'none';
            }
        });

        requestAnimationFrame(animateTrail);
    }

    animateTrail();

    // ==========================================
    // 4. MENÚ HAMBURGUESA MÓVIL
    // ==========================================
    const menuToggle = document.createElement('div');
    menuToggle.className = 'mobile-menu-toggle';
    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    document.body.appendChild(menuToggle);

    // Crear menú móvil
    const mobileMenu = document.createElement('div');
    mobileMenu.className = 'mobile-menu';
    mobileMenu.innerHTML = document.querySelector('.nav-links').innerHTML;
    document.body.appendChild(mobileMenu);

    // Marcar el enlace activo en menú móvil
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    mobileMenu.querySelectorAll('a').forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });

    // Toggle menú
    menuToggle.addEventListener('click', function () {
        if (mobileMenu.style.display === 'none' || mobileMenu.style.display === '') {
            mobileMenu.style.display = 'block';
            menuToggle.innerHTML = '<i class="fas fa-times"></i>';
        } else {
            mobileMenu.style.display = 'none';
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });

    // Cerrar menú al hacer clic en un enlace
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function () {
            mobileMenu.style.display = 'none';
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });

    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', function (event) {
        if (!menuToggle.contains(event.target) && !mobileMenu.contains(event.target)) {
            mobileMenu.style.display = 'none';
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });

    // ==========================================
    // 5. ANIMACIÓN AL HACER SCROLL
    // ==========================================
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.card, .project-card, .cert-card, .skill-progress-item');

        elements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            if (rect.top < windowHeight - 100) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        });
    };

    // Inicializar estilos para animación
    document.querySelectorAll('.card, .project-card, .cert-card, .skill-progress-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
    });

    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Ejecutar al cargar

    // ==========================================
    // 6. FORMULARIO DE CONTACTO
    // ==========================================
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const nombre = document.getElementById('name')?.value || '';
            const email = document.getElementById('email')?.value || '';
            const asunto = document.getElementById('subject')?.value || '';
            const mensaje = document.getElementById('message')?.value || '';

            if (!nombre || !email || !mensaje) {
                alert('Por favor, completá todos los campos obligatorios');
                return;
            }

            if (!email.includes('@') || !email.includes('.')) {
                alert('Por favor, ingresá un email válido');
                return;
            }

            let texto = `Hola Alejandro, soy ${nombre} (${email}).%0A%0A`;
            if (asunto) texto += `Asunto: ${asunto}%0A%0A`;
            texto += `Mensaje: ${mensaje}`;

            const whatsappNumber = '59168833808';

            window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(texto)}`, '_blank');
        });
    }

    // ==========================================
    // 7. CERTIFICACIONES - FALLBACK
    // ==========================================
    document.querySelectorAll('.cert-card img').forEach(img => {
        img.onerror = function () {
            this.style.display = 'none';
            this.parentNode.classList.add('no-image');
        };
    });

    // ==========================================
    // 8. BOTÓN VOLVER ARRIBA
    // ==========================================
    const backToTop = document.createElement('div');
    backToTop.className = 'back-to-top';
    backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
    document.body.appendChild(backToTop);

    window.addEventListener('scroll', function () {
        if (window.scrollY > 300) {
            backToTop.style.opacity = '1';
        } else {
            backToTop.style.opacity = '0';
        }
    });

    backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ==========================================
    // 9. AÑO ACTUAL EN FOOTER
    // ==========================================
    const footerYear = document.querySelector('footer p');
    if (footerYear) {
        const year = new Date().getFullYear();
        footerYear.innerHTML = footerYear.innerHTML.replace('2025', year);
    }
});