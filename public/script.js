// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking on links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
    
    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Header scroll effect
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScrollTop = scrollTop;
    });
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.team-member, .service-card, .stat-item, .contact-item');
    animateElements.forEach(el => {
        observer.observe(el);
    });
    
    // Add animation classes to CSS
    const style = document.createElement('style');
    style.textContent = `
        .team-member, .service-card, .stat-item, .contact-item {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease;
        }
        
        .team-member.animate-in, .service-card.animate-in, .stat-item.animate-in, .contact-item.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .hamburger.active .bar:nth-child(2) {
            opacity: 0;
        }
        
        .hamburger.active .bar:nth-child(1) {
            transform: translateY(8px) rotate(45deg);
        }
        
        .hamburger.active .bar:nth-child(3) {
            transform: translateY(-8px) rotate(-45deg);
        }
    `;
    document.head.appendChild(style);
    
    // Contact form handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalButtonText = submitButton.textContent;
            
            // Deshabilitar botón y mostrar loading
            submitButton.disabled = true;
            submitButton.textContent = 'Enviando...';
            
            try {
                // Get form data
                const formData = new FormData(contactForm);
                const data = Object.fromEntries(formData);
                
                // Simple validation
                if (!data.name || !data.email || !data.service || !data.message) {
                    showNotification('Por favor, complete todos los campos requeridos.', 'error');
                    submitButton.disabled = false;
                    submitButton.textContent = originalButtonText;
                    return;
                }
                
                // Email validation
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(data.email)) {
                    showNotification('Por favor, ingrese un email válido.', 'error');
                    submitButton.disabled = false;
                    submitButton.textContent = originalButtonText;
                    return;
                }
                
                // Enviar al servidor
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data)
                });
                
                const result = await response.json();
                
                if (response.ok && result.success) {
                    // Mostrar mensaje de éxito
                    showNotification('¡Mensaje enviado exitosamente! Nos pondremos en contacto pronto.', 'success');
                    
                    // Limpiar formulario
                    contactForm.reset();
                } else {
                    // Mostrar error
                    showNotification(result.message || 'Error al enviar el mensaje. Intenta nuevamente.', 'error');
                }
            } catch (error) {
                console.error('Error:', error);
                showNotification('Error de conexión. Por favor, intenta nuevamente más tarde.', 'error');
            } finally {
                // Restaurar botón
                submitButton.disabled = false;
                submitButton.textContent = originalButtonText;
            }
        });
    }
    
    // Notification system
    function showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
            color: white;
            padding: 15px 20px;
            border-radius: 5px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            max-width: 300px;
            word-wrap: break-word;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }
    
    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        });
    }
    
    // Counter animation for stats
    const statNumbers = document.querySelectorAll('.stat-number:not(.stat-text)');
    const animateCounters = () => {
        statNumbers.forEach(stat => {
            // Skip if it's a text stat (not numeric)
            if (stat.classList.contains('stat-text')) {
                return;
            }
            
            const target = parseInt(stat.textContent.replace(/\D/g, ''));
            
            // Skip if target is NaN (not a number)
            if (isNaN(target)) {
                return;
            }
            
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;
            
            // Store original suffix
            const originalText = stat.textContent;
            const suffix = originalText.replace(/\d/g, '');
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                
                // Use fixed width to prevent layout shift
                const displayValue = Math.floor(current);
                stat.textContent = displayValue + suffix;
                
                // Ensure consistent width
                stat.style.minWidth = '120px';
                stat.style.textAlign = 'center';
            }, 16);
        });
    };
    
    // Trigger counter animation when stats section is visible
    const statsSection = document.querySelector('.about-stats');
    if (statsSection) {
        const statsObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        statsObserver.observe(statsSection);
    }
    
    // Add hover effects for service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add typing effect to hero title
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const titleLines = heroTitle.querySelectorAll('.title-line');
        titleLines.forEach((line, index) => {
            const text = line.textContent;
            line.textContent = '';
            line.style.opacity = '1';
            
            setTimeout(() => {
                let i = 0;
                const typeWriter = () => {
                    if (i < text.length) {
                        line.textContent += text.charAt(i);
                        i++;
                        setTimeout(typeWriter, 100);
                    }
                };
                typeWriter();
            }, index * 500);
        });
    }
    
    // Add loading animation
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
        
        // Add loaded class styles
        const loadedStyle = document.createElement('style');
        loadedStyle.textContent = `
            body {
                opacity: 0;
                transition: opacity 0.5s ease;
            }
            
            body.loaded {
                opacity: 1;
            }
        `;
        document.head.appendChild(loadedStyle);
    });
    
    // Add scroll progress indicator
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #0303b5, #3a9af0);
        z-index: 10001;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', function() {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
    });
    
    // Add back to top button
    const backToTop = document.createElement('button');
    backToTop.innerHTML = '↑';
    backToTop.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border: none;
        border-radius: 50%;
        background: linear-gradient(135deg, #0303b5, #3a9af0);
        color: white;
        font-size: 20px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
        box-shadow: 0 4px 15px rgba(3, 3, 181, 0.3);
    `;
    document.body.appendChild(backToTop);
    
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTop.style.opacity = '1';
            backToTop.style.visibility = 'visible';
        } else {
            backToTop.style.opacity = '0';
            backToTop.style.visibility = 'hidden';
        }
    });
    
    // Add hover effect to back to top button
    backToTop.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
    });
    
    backToTop.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
    
    // Load team members from API
    async function loadTeamMembers() {
        try {
            console.log('Loading team members...');
            const response = await fetch('/api/public/team');
            console.log('Response status:', response.status);
            
            if (response.ok) {
                const members = await response.json();
                console.log('Team members loaded:', members);
                if (members && members.length > 0) {
                    // Force immediate rendering
                    setTimeout(() => renderTeamMembers(members), 100);
                } else {
                    console.log('No members in response, showing fallback');
                    showFallbackTeam();
                }
            } else {
                console.error('Error loading team members:', response.status);
                showFallbackTeam();
            }
        } catch (error) {
            console.error('Error loading team members:', error);
            showFallbackTeam();
        }
    }
    
    function renderTeamMembers(members) {
        const teamGrid = document.getElementById('teamGrid');
        console.log('teamGrid element:', teamGrid);
        
        if (!teamGrid) {
            console.error('teamGrid element not found!');
            return;
        }
        
        if (!members || members.length === 0) {
            console.log('No members found, showing fallback');
            showFallbackTeam();
            return;
        }
        
        console.log('Rendering team members:', members);
        
        // Clear loading state
        const loading = teamGrid.querySelector('.loading');
        if (loading) {
            loading.remove();
        }
        
        const html = members.map(member => {
            // Generar iniciales para el avatar
            const initials = member.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
            
            return `
            <div class="team-member">
                <div class="member-photo">
                    <div class="photo-placeholder">${initials}</div>
                </div>
                <h3 class="member-name">${member.name}</h3>
                <p class="member-position">${member.position}</p>
                <p class="member-description">${member.description}</p>
                ${member.experience ? `<p class="member-experience">${member.experience}</p>` : ''}
                ${member.email ? `<p class="member-email" style="color: var(--vibrant-blue); margin-top: 0.5rem; font-size: 0.9rem;"><a href="mailto:${member.email}" style="color: var(--vibrant-blue); text-decoration: none;">${member.email}</a></p>` : ''}
            </div>
            `;
        }).join('');
        
        console.log('Generated HTML length:', html.length);
        teamGrid.innerHTML = html;
        console.log('HTML inserted into teamGrid, new innerHTML length:', teamGrid.innerHTML.length);
        
        // Debug: Check if team members are visible
        const renderedMembers = teamGrid.querySelectorAll('.team-member');
        console.log('Rendered team members count:', renderedMembers.length);
        renderedMembers.forEach((member, index) => {
            console.log(`Member ${index}:`, member.offsetHeight, 'px height,', member.offsetWidth, 'px width');
        });
    }
    
    function showFallbackTeam() {
        console.log('Showing fallback team...');
        const teamGrid = document.getElementById('teamGrid');
        
        // Hide loading
        const loading = document.getElementById('teamLoading');
        if (loading) {
            loading.style.display = 'none';
        }
        
        // Show static team members
        for (let i = 1; i <= 4; i++) {
            const staticMember = document.getElementById(`staticTeam${i}`);
            if (staticMember) {
                staticMember.style.display = 'block';
            }
        }
        
        console.log('Fallback team shown');
    }
    
    // Load team members from API
    loadTeamMembers();
    
    // WhatsApp function
    window.openWhatsApp = function() {
        // Número de WhatsApp del despacho (cambiar por el número real)
        const phoneNumber = '+1234567890'; // Cambiar por el número real
        
        // Mensaje predefinido
        const message = 'Hola, me interesa conocer más sobre sus servicios legales. ¿Podrían contactarme?';
        
        // Crear URL de WhatsApp
        const whatsappUrl = `https://wa.me/${phoneNumber.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
        
        // Abrir WhatsApp
        window.open(whatsappUrl, '_blank');
    };
    
    // Lazy loading para imágenes
    const lazyImages = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
    
    // Optimización de scroll
    let ticking = false;
    function updateScrollEffects() {
        // Aquí van las animaciones de scroll
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateScrollEffects);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick);
    
    // Preload de recursos críticos
    const preloadLinks = [
        'styles.css',
        'script.js'
    ];
    
    preloadLinks.forEach(href => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = href.endsWith('.css') ? 'style' : 'script';
        link.href = href;
        document.head.appendChild(link);
    });
});

// Toggle article function
window.toggleArticle = function(articleId) {
    const article = document.getElementById(`article-${articleId}`);
    const card = article.closest('.article-card');
    const btn = card.querySelector('.read-more-btn');
    
    if (article.style.display === 'none') {
        article.style.display = 'block';
        btn.textContent = 'Leer menos';
        card.classList.add('expanded');
        
        // Scroll to article smoothly
        setTimeout(() => {
            article.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
    } else {
        article.style.display = 'none';
        btn.textContent = 'Leer más';
        card.classList.remove('expanded');
    }
};
