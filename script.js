const botaoTema = document.getElementById('theme-toggle');
const corpoPagina = document.body;

// Verifica se o usuário já havia escolhido o modo escuro antes
const temaSalvo = localStorage.getItem('tema');
if (temaSalvo === 'escuro') {
    corpoPagina.classList.add('dark-mode');
    botaoTema.textContent = '☀️';
}

// Escuta o clique no botão para trocar o tema
botaoTema.addEventListener('click', () => {
    corpoPagina.classList.toggle('dark-mode');
    
    // Atualiza o ícone e salva a preferência
    if (corpoPagina.classList.contains('dark-mode')) {
        botaoTema.textContent = '☀️';
        localStorage.setItem('tema', 'escuro');
    } else {
        botaoTema.textContent = '🌙';
        localStorage.setItem('tema', 'claro');
    }
});