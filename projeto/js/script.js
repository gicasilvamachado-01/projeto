// 1. Inicializa a biblioteca AOS (Animate On Scroll)
AOS.init({
    duration: 750,
    once: true
});

// 2. Controle de Tema Claro / Escuro
const btnTema = document.getElementById('btn-tema');
const htmlTag = document.documentElement;

function atualizarBotaoTema(tema) {
    if (!btnTema) return;
    btnTema.textContent = tema === 'dark' ? '☀️ Modo Claro' : '🌙 Modo Escuro';
}

const temaSalvo = localStorage.getItem('temaGatos');
if (temaSalvo) {
    htmlTag.setAttribute('data-bs-theme', temaSalvo);
    atualizarBotaoTema(temaSalvo);
}

if (btnTema) {
    btnTema.addEventListener('click', () => {
        const temaAtual = htmlTag.getAttribute('data-bs-theme');
        const novoTema = temaAtual === 'light' ? 'dark' : 'light';

        htmlTag.setAttribute('data-bs-theme', novoTema);
        atualizarBotaoTema(novoTema);
        localStorage.setItem('temaGatos', novoTema);
    });
}

// 3. Controle de Cookies
const cookieBanner = document.getElementById('cookie-banner');
const btnAceitar = document.getElementById('aceitar-cookies');
const btnRecusar = document.getElementById('recusar-cookies');

if (cookieBanner && !document.cookie.includes('cookies_gatos=')) {
    cookieBanner.style.display = 'block';
}

if (btnAceitar) {
    btnAceitar.addEventListener('click', () => {
        document.cookie = 'cookies_gatos=aceito; max-age=' + (30 * 24 * 60 * 60) + '; path=/';
        cookieBanner.style.display = 'none';
    });
}

if (btnRecusar) {
    btnRecusar.addEventListener('click', () => {
        document.cookie = 'cookies_gatos=recusado; path=/';
        cookieBanner.style.display = 'none';
    });
}

// 4. Formulário de Interesse em Adoção (na página cuidados.html)
const formAdocao = document.getElementById('form-adocao');
if (formAdocao) {
    formAdocao.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Obrigado pelo interesse! Em breve enviaremos dicas e contatos de ONGs parceiras.');
        formAdocao.reset();
    });
}