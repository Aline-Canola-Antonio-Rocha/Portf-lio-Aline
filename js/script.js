/* =======================================================
   1️⃣ MENSAGEM DE TESTE NO CONSOLE
   Apenas para confirmar que o arquivo JS está funcionando
======================================================= */
console.log("Olá, Aline! Seu portfólio está funcionando.");


/* =======================================================
   2️⃣ SCROLL SUAVE PARA OS LINKS DO MENU
   Quando o usuário clica em um item do menu, a página
   rola suavemente até a seção correspondente
======================================================= */

// Seleciona todos os links dentro do menu de navegação
const links = document.querySelectorAll('nav ul li a');

// Para cada link, adiciona um evento de clique
links.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault(); // Evita que o navegador pule imediatamente para a seção

        // Pega o id da seção correspondente ao link (remove o #)
        const targetId = this.getAttribute('href').substring(1);

        // Seleciona a seção usando o id
        const targetSection = document.getElementById(targetId);

        // Faz o scroll suave até a seção
        targetSection.scrollIntoView({ behavior: 'smooth' });
    });
});


/* =======================================================
   3️⃣ EFEITO DE DESTAQUE NAS SEÇÕES AO ROLAR A PÁGINA
   Cada seção aparece com animação suave ao entrar na tela
======================================================= */

// Seleciona todas as seções da página
const sections = document.querySelectorAll('section');

// Função que verifica a visibilidade das seções na tela
function checkSectionVisibility() {
    // Define a posição da "linha de gatilho" (85% da altura da tela)
    const triggerBottom = window.innerHeight * 0.85;

    // Para cada seção, verifica se ela entrou na tela
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top; // posição da seção em relação à tela

        if (sectionTop < triggerBottom) {
            // Se a seção está visível, aplica estilo para destacar
            section.style.opacity = 1;               // torna totalmente visível
            section.style.transform = 'translateY(0)'; // remove deslocamento vertical
            section.style.transition = 'all 0.6s ease-out'; // animação suave
        } else {
            // Se a seção ainda não entrou na tela, mantém parcialmente invisível
            section.style.opacity = 0.6;
            section.style.transform = 'translateY(20px)'; // leve deslocamento para efeito de movimento
        }
    });
}

// Executa a função quando a página é rolada
window.addEventListener('scroll', checkSectionVisibility);

// Executa a função também quando a página é carregada
window.addEventListener('load', checkSectionVisibility);
