// Menú hamburguesa para móviles
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Cerrar menú al hacer click en un link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Formulario de contacto
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const telefono = document.getElementById('telefono').value;
    const mensaje = document.getElementById('mensaje').value;
    
    // Aquí podrías integrar con un servicio de email como EmailJS o un backend
    console.log('Formulario enviado:', { nombre, email, telefono, mensaje });
    
    // Mostrar mensaje de éxito
    alert('¡Gracias por tu mensaje! Te contactaré pronto.');
    
    // Limpiar formulario
    contactForm.reset();
});

// Scroll suave mejorado
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navHeight = document.getElementById('navbar').offsetHeight;
            const targetPosition = target.offsetTop - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Referencia a secciones para el scroll
const sections = document.querySelectorAll('section');

// Control del botón de WhatsApp
const whatsappButton = document.getElementById('whatsappButton');
const contactSection = document.getElementById('contacto');

window.addEventListener('scroll', () => {
    // Mostrar botón después de 300px de scroll
    if (window.scrollY > 300) {
        whatsappButton.classList.add('show');
    } else {
        whatsappButton.classList.remove('show');
    }
    
    // Ocultar en la sección de contacto (ya está ahí)
    if (contactSection) {
        const contactTop = contactSection.offsetTop;
        const contactHeight = contactSection.clientHeight;
        const scrollPosition = window.scrollY + window.innerHeight;
        
        if (window.scrollY + 100 >= contactTop && scrollPosition <= contactTop + contactHeight + 100) {
            whatsappButton.style.opacity = '0';
            whatsappButton.style.pointerEvents = 'none';
        } else if (window.scrollY > 300) {
            whatsappButton.style.opacity = '1';
            whatsappButton.style.pointerEvents = 'auto';
        }
    }
});

// Efecto de aparición al hacer scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Aplicar efecto a las tarjetas de proyectos
document.querySelectorAll('.project-card').forEach(card => {
    card.classList.add('fade-in');
    observer.observe(card);
});

// Aplicar efecto a las credenciales
document.querySelectorAll('.credential-item').forEach(item => {
    item.classList.add('fade-in');
    observer.observe(item);
});

// Aplicar efecto a los items de contacto
document.querySelectorAll('.contact-item').forEach(item => {
    item.classList.add('fade-in');
    observer.observe(item);
});

// Lazy loading para imágenes
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img');
    
    if ('loading' in HTMLImageElement.prototype) {
        images.forEach(img => {
            img.loading = 'lazy';
        });
    } else {
        // Fallback para navegadores que no soportan lazy loading
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
});

// Mejorar performance del scroll
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 50) {
                navbar.style.padding = '0.5rem 0';
                navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.2)';
            } else {
                navbar.style.padding = '1rem 0';
                navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            }
            
            // Resaltar link activo
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                if (pageYOffset >= sectionTop - 100) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').slice(1) === current) {
                    link.classList.add('active');
                }
            });
            
            ticking = false;
        });
        ticking = true;
    }
});
