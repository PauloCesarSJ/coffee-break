// ==========================
// ELEMENTOS GLOBAIS
// ==========================
const backToTopBtn = document.getElementById('back-to-top');
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
const form = document.querySelector('.form-contato');
const menuCarousel = document.getElementById('menuCarousel');
const menuIndicators = document.getElementById('menuIndicators');
const prevMenuBtn = document.getElementById('prevMenu');
const nextMenuBtn = document.getElementById('nextMenu');

// ==========================
// DADOS DO CARDÁPIO (DINÂMICO)
// ==========================
let menuItems = []; // Receberá os dados do JSON

async function loadMenuData() {
    try {
        const response = await fetch("menu.json"); // caminho local
        const data = await response.json();
        menuItems = data.menuItems || [];
    } catch (error) {
        console.error("Erro ao carregar menu.json:", error);
    }
}

// ==========================
// CONFIGURAÇÕES DO CARROSSEL
// ==========================
let currentMenuSlide = 0;
const itemsPerSlide = 3;

// ==========================
// INICIALIZAÇÃO
// ==========================
document.addEventListener('DOMContentLoaded', async () => {
    await loadMenuData();      // Carrega o JSON
    initMenuCarousel();        // Inicializa o carrossel com os dados
    setupEventListeners();     // Configura eventos globais
    setupFormValidation();     // Inicializa a validação do formulário
});

// ==========================
// FUNÇÕES DE NAVEGAÇÃO
// ==========================
function setupEventListeners() {
    // Botão voltar ao topo
    window.addEventListener('scroll', handleScroll);
    backToTopBtn.addEventListener('click', scrollToTop);

    // Menu mobile
    menuToggle.addEventListener('click', toggleMenu);
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Fechar menu ao clicar fora
    document.addEventListener('click', closeMenuOnClickOutside);

    // Scroll suave para âncoras
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', smoothScroll);
    });

    // Header com sombra ao rolar
    window.addEventListener('scroll', handleHeaderShadow);

    // Controles do carrossel
    prevMenuBtn.addEventListener('click', showPrevSlide);
    nextMenuBtn.addEventListener('click', showNextSlide);

    // Redimensionamento da janela
    window.addEventListener('resize', handleResize);
}

function handleScroll() {
    if (window.scrollY > 300) {
        backToTopBtn.style.display = 'flex';
    } else {
        backToTopBtn.style.display = 'none';
    }

    const currentScroll = window.scrollY;
    const header = document.querySelector("header");

    if (currentScroll > 80) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMenu() {
    navLinks.classList.toggle('active');
    const expanded = navLinks.classList.contains('active');
    menuToggle.setAttribute('aria-expanded', expanded);
    document.body.style.overflow = expanded ? 'hidden' : '';
}

function closeMenu() {
    navLinks.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', false);
    document.body.style.overflow = '';
}

function closeMenuOnClickOutside(e) {
    if (!navLinks.contains(e.target) && !menuToggle.contains(e.target) && navLinks.classList.contains('active')) {
        closeMenu();
    }
}

function smoothScroll(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
        const headerHeight = document.querySelector('header').offsetHeight;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;

        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

function handleHeaderShadow() {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = 'none';
    }
}

// ==========================
// CARROSSEL DO CARDÁPIO
// ==========================
function initMenuCarousel() {
    if (!menuItems.length) {
        menuCarousel.innerHTML = "<p style='text-align:center;'>Cardápio indisponível no momento.</p>";
        return;
    }

    const totalSlides = Math.ceil(menuItems.length / itemsPerSlide);

    menuCarousel.innerHTML = '';
    menuIndicators.innerHTML = '';

    for (let i = 0; i < totalSlides; i++) {
        const slide = document.createElement('div');
        slide.className = 'menu-grid';
        slide.style.minWidth = '100%';

        const startIndex = i * itemsPerSlide;
        const endIndex = startIndex + itemsPerSlide;
        const slideItems = menuItems.slice(startIndex, endIndex);

        slideItems.forEach(item => {
            const menuItem = document.createElement('div');
            menuItem.className = 'menu-item';
            menuItem.innerHTML = `
                <div class="menu-info">
                    <div class="menu-title">${item.title}</div>
                    <div class="menu-description">${item.description}</div>
                </div>
                <div class="menu-price">${item.price}</div>
            `;
            slide.appendChild(menuItem);
        });

        menuCarousel.appendChild(slide);

        const indicator = document.createElement('div');
        indicator.className = 'menu-indicator';
        if (i === 0) indicator.classList.add('active');
        indicator.addEventListener('click', () => goToMenuSlide(i));
        menuIndicators.appendChild(indicator);
    }

    goToMenuSlide(0);
    updateMenuControls();
}

function goToMenuSlide(slideIndex) {
    const totalSlides = Math.ceil(menuItems.length / itemsPerSlide);
    if (slideIndex < 0 || slideIndex >= totalSlides) return;

    currentMenuSlide = slideIndex;
    menuCarousel.style.transform = `translateX(-${currentMenuSlide * 100}%)`;

    document.querySelectorAll('.menu-indicator').forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentMenuSlide);
    });

    updateMenuControls();
}

function updateMenuControls() {
    const totalSlides = Math.ceil(menuItems.length / itemsPerSlide);
    prevMenuBtn.classList.toggle('disabled', currentMenuSlide === 0);
    nextMenuBtn.classList.toggle('disabled', currentMenuSlide === totalSlides - 1);
}

function showPrevSlide() {
    if (currentMenuSlide > 0) {
        goToMenuSlide(currentMenuSlide - 1);
    }
}

function showNextSlide() {
    const totalSlides = Math.ceil(menuItems.length / itemsPerSlide);
    if (currentMenuSlide < totalSlides - 1) {
        goToMenuSlide(currentMenuSlide + 1);
    }
}

function handleResize() {
    initMenuCarousel();
    goToMenuSlide(currentMenuSlide);
}

// ==========================
// FORMULÁRIO DE CONTATO
// ==========================
function setupFormValidation() {
    form.addEventListener('submit', handleFormSubmit);

    const telefoneInput = document.getElementById('telefone');
    if (telefoneInput) {
        telefoneInput.addEventListener('input', formatPhoneNumber);
    }
}

function handleFormSubmit(e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();
    const eventType = document.getElementById('event-type').value;
    const date = document.getElementById('date').value;

    if (!nome || !email || !telefone || !eventType || !date) {
        showFormAlert('Por favor, preencha todos os campos obrigatórios.', 'error');
        return;
    }

    if (!validateEmail(email)) {
        showFormAlert('Por favor, insira um email válido.', 'error');
        return;
    }

    showFormAlert('Solicitação de reserva enviada com sucesso! Entraremos em contato em breve.', 'success');
    form.reset();
}

function formatPhoneNumber(e) {
    let value = e.target.value.replace(/\D/g, '');

    if (value.length > 11) value = value.slice(0, 11);

    if (value.length > 10) {
        value = value.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
    } else if (value.length > 6) {
        value = value.replace(/^(\d{2})(\d{4})(\d{0,4})$/, '($1) $2-$3');
    } else if (value.length > 2) {
        value = value.replace(/^(\d{2})(\d{0,5})$/, '($1) $2');
    }

    e.target.value = value;
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showFormAlert(message, type) {
    const existingAlert = document.querySelector('.form-alert');
    if (existingAlert) existingAlert.remove();

    const alert = document.createElement('div');
    alert.className = `form-alert form-alert-${type}`;
    alert.textContent = message;

    form.insertBefore(alert, form.firstChild);

    setTimeout(() => {
        alert.remove();
    }, 5000);
}
