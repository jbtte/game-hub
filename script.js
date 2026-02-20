import { meusJogos } from './jogos.js';

const usuarioGithub = 'jbtte';

function gerarFallbackSVG(letra) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect width="100" height="100" fill="#1e1e1e"/><text x="50" y="67" font-size="52" text-anchor="middle" fill="#bb86fc" font-family="sans-serif">${letra}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function carregarGrid() {
  const grid = document.getElementById('gameGrid');

  meusJogos.forEach((jogo) => {
    const card = document.createElement('a');
    card.href = `https://${usuarioGithub}.github.io/${jogo.id}/`;
    card.className = 'game-card';

    const wrapper = document.createElement('div');
    wrapper.className = 'icon-wrapper';

    const img = document.createElement('img');
    img.src = `icons/${jogo.id}.png`;
    img.alt = jogo.titulo;
    img.loading = 'lazy';
    img.onerror = function () {
      this.onerror = null;
      this.src = gerarFallbackSVG(jogo.titulo.charAt(0).toUpperCase());
    };

    const span = document.createElement('span');
    span.textContent = jogo.titulo;

    wrapper.appendChild(img);
    card.appendChild(wrapper);
    card.appendChild(span);
    grid.appendChild(card);
  });
}
// Iniciar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', carregarGrid);

// Registro do Service Worker (mantendo o que já tínhamos)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js');
  });
}
