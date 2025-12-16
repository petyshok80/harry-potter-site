
document.addEventListener('DOMContentLoaded', function () {
    console.log('✨ Магия Harry Potter World загружается...');

    const menuToggle = document.getElementById('menuToggle');
    const menu = document.querySelector('.menu');

    if (menuToggle && menu) {
        menuToggle.addEventListener('click', function () {
            menu.classList.toggle('active');

            const icon = this.querySelector('i');
            if (menu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
                this.style.transform = 'rotate(90deg)';
                this.style.color = '#ffd700';
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                this.style.transform = 'rotate(0deg)';
                this.style.color = '#d4af37';
            }

            if (menu.classList.contains('active')) {
                menu.style.display = 'flex';
                menu.style.opacity = '0';
                menu.style.transform = 'translateY(-10px)';

                setTimeout(() => {
                    menu.style.opacity = '1';
                    menu.style.transform = 'translateY(0)';
                }, 10);
            } else {
                menu.style.opacity = '0';
                menu.style.transform = 'translateY(-10px)';
                setTimeout(() => {
                    menu.style.display = 'none';
                }, 300);
            }
        });

        document.addEventListener('click', function (event) {
            if (!menu.contains(event.target) && !menuToggle.contains(event.target) && menu.classList.contains('active')) {
                menu.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                menuToggle.style.transform = 'rotate(0deg)';
                menuToggle.style.color = '#d4af37';

                menu.style.opacity = '0';
                menu.style.transform = 'translateY(-10px)';
                setTimeout(() => {
                    menu.style.display = 'none';
                }, 300);
            }
        });

        const menuLinks = menu.querySelectorAll('a');
        menuLinks.forEach(link => {
            link.addEventListener('click', function () {
                if (window.innerWidth <= 768) {
                    menu.classList.remove('active');
                    const icon = menuToggle.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                    menuToggle.style.transform = 'rotate(0deg)';
                    menuToggle.style.color = '#d4af37';

                    menu.style.opacity = '0';
                    menu.style.transform = 'translateY(-10px)';
                    setTimeout(() => {
                        menu.style.display = 'none';
                    }, 300);
                }
            });
        });
    }

    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 20px 40px rgba(212, 175, 55, 0.3)';
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = 'none';
        });
    });

    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-magic, .calculate-btn');
    buttons.forEach(button => {
        button.addEventListener('mousedown', function () {
            this.style.transform = 'translateY(0) scale(0.98)';
        });

        button.addEventListener('mouseup', function () {
            this.style.transform = 'translateY(-3px) scale(1)';
        });

        button.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0) scale(1)';
        });

        button.addEventListener('mouseenter', function () {
            this.style.boxShadow = '0 10px 25px rgba(212, 175, 55, 0.5)';
        });

        button.addEventListener('mouseleave', function () {
            if (!this.classList.contains('active')) {
                this.style.boxShadow = 'none';
            }
        });
    });

    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');

            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();

                if (window.innerWidth <= 768 && menu && menu.classList.contains('active')) {
                    menu.classList.remove('active');
                    const icon = menuToggle.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                    menuToggle.style.transform = 'rotate(0deg)';
                    menuToggle.style.color = '#d4af37';
                }

                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.feature-card, .house-card, .calculator-form, .calculator-results, .form-section');

        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;

            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);

    const themeToggle = document.createElement('button');
    themeToggle.id = 'themeToggle';
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    themeToggle.title = 'Переключить тему';
    themeToggle.setAttribute('aria-label', 'Переключить тему');
    themeToggle.style.position = 'fixed';
    themeToggle.style.bottom = '20px';
    themeToggle.style.right = '20px';
    themeToggle.style.zIndex = '1000';
    themeToggle.style.background = 'linear-gradient(45deg, #0e1a40, #740001)';
    themeToggle.style.color = '#d4af37';
    themeToggle.style.border = '2px solid #d4af37';
    themeToggle.style.borderRadius = '50%';
    themeToggle.style.width = '50px';
    themeToggle.style.height = '50px';
    themeToggle.style.fontSize = '1.2rem';
    themeToggle.style.cursor = 'pointer';
    themeToggle.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.3)';
    themeToggle.style.transition = 'all 0.3s ease';
    themeToggle.style.outline = 'none';

    document.body.appendChild(themeToggle);

    const savedTheme = localStorage.getItem('harryPotterTheme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        themeToggle.style.background = 'linear-gradient(45deg, #f0e6d2, #d4af37)';
        themeToggle.style.color = '#740001';
        themeToggle.style.borderColor = '#740001';
    }

    themeToggle.addEventListener('click', function () {
        const isLight = document.body.classList.toggle('light-theme');

        if (isLight) {
            this.innerHTML = '<i class="fas fa-sun"></i>';
            this.style.background = 'linear-gradient(45deg, #f0e6d2, #d4af37)';
            this.style.color = '#740001';
            this.style.borderColor = '#740001';
            localStorage.setItem('harryPotterTheme', 'light');
        } else {
            this.innerHTML = '<i class="fas fa-moon"></i>';
            this.style.background = 'linear-gradient(45deg, #0e1a40, #740001)';
            this.style.color = '#d4af37';
            this.style.borderColor = '#d4af37';
            localStorage.setItem('harryPotterTheme', 'dark');
        }

        this.style.transform = 'scale(1.1)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 200);
    });

    const lightThemeStyles = `
        .light-theme {
            background: linear-gradient(rgba(240, 230, 210, 0.95), rgba(240, 230, 210, 0.95)) !important;
            color: #2c2c2c !important;
        }
        
        .light-theme .hero,
        .light-theme .page-header,
        .light-theme .calculator-form,
        .light-theme .calculator-results,
        .light-theme .calculation-info,
        .light-theme .sorting-info,
        .light-theme .feature-card,
        .light-theme .form-section {
            background: rgba(255, 255, 255, 0.85) !important;
            color: #2c2c2c !important;
            border-color: #d4af37 !important;
        }
        
        .light-theme .house-card {
            background: rgba(255, 255, 255, 0.85) !important;
        }
        
        .light-theme .house-content,
        .light-theme .sorting-text p,
        .light-theme .sorting-hat p,
        .light-theme .calculation-info p,
        .light-theme .calculation-info li,
        .light-theme .feature-card p,
        .light-theme .house-info p,
        .light-theme .house-famous p,
        .light-theme .abilities-list li,
        .light-theme .profession-info p {
            color: #2c2c2c !important;
        }
        
        .light-theme .form-group label,
        .light-theme .result-detail h4,
        .light-theme .preference-label {
            color: #740001 !important;
            text-shadow: none !important;
        }
        
        .light-theme .magic-select {
            background: rgba(14, 26, 64, 0.1) !important;
            color: #2c2c2c !important;
            border-color: #740001 !important;
        }
        
        .light-theme .magic-select option {
            background: #f8f4e9 !important;
            color: #2c2c2c !important;
        }
        
        .light-theme .profession-card {
            background: rgba(116, 0, 1, 0.1) !important;
        }
        
        .light-theme .preference-hint {
            color: #740001 !important;
        }
        
        .light-theme .range-container {
            background: rgba(14, 26, 64, 0.05) !important;
        }
        
        .light-theme .range-label,
        .light-theme .range-value {
            color: #740001 !important;
        }
        
        .light-theme .image-placeholder,
        .light-theme .house-image-placeholder {
            background: rgba(14, 26, 64, 0.1) !important;
            border-color: #740001 !important;
            color: #740001 !important;
        }
        
        .light-theme .cta-content p,
        .light-theme .hero-subtitle,
        .light-theme .section-subtitle {
            color: #2c2c2c !important;
        }
        
        .light-theme footer {
            background: linear-gradient(135deg, #f0e6d2, #d4af37) !important;
            color: #740001 !important;
            border-top-color: #740001 !important;
        }
        
        .light-theme .footer-links a {
            color: #740001 !important;
        }
        
        .light-theme .footer-links a:hover {
            background: rgba(116, 0, 1, 0.1) !important;
        }
        
        .light-theme .footer-info p {
            color: rgba(116, 0, 1, 0.8) !important;
        }
        
        .light-theme .menu a {
            color: #2c2c2c !important;
        }
        
        .light-theme .menu a:hover {
            color: #740001 !important;
            background: rgba(116, 0, 1, 0.1) !important;
        }
        
        .light-theme .menu a.active {
            background: rgba(212, 175, 55, 0.2) !important;
            color: #740001 !important;
            border-color: #740001 !important;
        }
        
        .light-theme .submenu {
            background: #f8f4e9 !important;
            border-color: #740001 !important;
        }
        
        .light-theme .submenu a {
            color: #2c2c2c !important;
        }
        
        .light-theme .submenu a:hover {
            background: rgba(116, 0, 1, 0.1) !important;
            color: #740001 !important;
        }
        
        .light-theme header {
            background: linear-gradient(135deg, #f0e6d2, #d4af37) !important;
            border-bottom-color: #740001 !important;
        }
        
        .light-theme .logo h1,
        .light-theme .footer-logo h3 {
            color: #740001 !important;
        }
        
        .light-theme .logo-icon {
            color: #740001 !important;
            text-shadow: 0 0 10px rgba(116, 0, 1, 0.3) !important;
        }
        
        .light-theme .menu-toggle {
            color: #740001 !important;
        }
    `;

    const styleSheet = document.createElement('style');
    styleSheet.textContent = lightThemeStyles;
    document.head.appendChild(styleSheet);

    if (!sessionStorage.getItem('hpSiteVisited')) {
        const loader = document.createElement('div');
        loader.id = 'pageLoader';
        loader.style.position = 'fixed';
        loader.style.top = '0';
        loader.style.left = '0';
        loader.style.width = '100%';
        loader.style.height = '100%';
        loader.style.background = '#0e1a40';
        loader.style.display = 'flex';
        loader.style.flexDirection = 'column';
        loader.style.justifyContent = 'center';
        loader.style.alignItems = 'center';
        loader.style.zIndex = '99999';
        loader.style.transition = 'opacity 0.5s ease';

        const wand = document.createElement('div');
        wand.style.fontSize = '4rem';
        wand.style.color = '#d4af37';
        wand.style.animation = 'pulse 1s infinite';
        wand.innerHTML = '⚡';

        const loadingText = document.createElement('p');
        loadingText.textContent = 'Загрузка магии...';
        loadingText.style.color = '#d4af37';
        loadingText.style.marginTop = '20px';
        loadingText.style.fontSize = '1.5rem';
        loadingText.style.fontFamily = "'Cinzel', serif";

        loader.appendChild(wand);
        loader.appendChild(loadingText);
        document.body.appendChild(loader);

        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.remove();
            }, 500);
        }, 1500);

        sessionStorage.setItem('hpSiteVisited', 'true');
    }

    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('mouseenter', function () {
            const icon = this.querySelector('.logo-icon');
            icon.style.animation = 'pulse 0.5s infinite';

            setTimeout(() => {
                icon.style.animation = 'pulse 2s infinite';
            }, 1000);
        });

        logo.addEventListener('click', function () {
            const icon = this.querySelector('.logo-icon');
            icon.style.transform = 'scale(1.2) rotate(360deg)';
            icon.style.transition = 'transform 0.5s ease';

            setTimeout(() => {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }, 500);
        });
    }

    const pageLinks = document.querySelectorAll('a[href$=".html"]:not([href^="#"])');
    pageLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            if (this.href && this.href.includes(window.location.origin)) {
                e.preventDefault();

                const transitionOverlay = document.createElement('div');
                transitionOverlay.style.position = 'fixed';
                transitionOverlay.style.top = '0';
                transitionOverlay.style.left = '0';
                transitionOverlay.style.width = '100%';
                transitionOverlay.style.height = '100%';
                transitionOverlay.style.background = '#0e1a40';
                transitionOverlay.style.zIndex = '99998';
                transitionOverlay.style.opacity = '0';
                transitionOverlay.style.transition = 'opacity 0.3s ease';

                document.body.appendChild(transitionOverlay);

                setTimeout(() => {
                    transitionOverlay.style.opacity = '1';
                }, 10);

                setTimeout(() => {
                    window.location.href = this.href;
                }, 300);
            }
        });
    });

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.menu a[href$=".html"]');
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    console.log('✨ Магия Harry Potter World загружена успешно!');
});