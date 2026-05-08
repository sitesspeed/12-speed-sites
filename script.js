// script.js - Speed sites Landing Page

document.addEventListener('DOMContentLoaded', () => {
    // Smooth Scrolling para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Integração Form -> WhatsApp
function sendWhatsApp() {
    const nome = document.getElementById('c-name').value;
    const empresa = document.getElementById('c-empresa').value || 'Não informado';
    const objetivo = document.getElementById('c-objetivo').value;

    const telefone = "5561981410153";

    const mensagem = `Olá! Vim pelo site Speed sites.%0A%0A*Nome:* ${nome}%0A*Empresa:* ${empresa}%0A*Projeto:* ${objetivo}%0A%0AGostaria de uma proposta rápida!`;

    const url = `https://wa.me/${telefone}?text=${mensagem}`;
    window.open(url, '_blank');
}
