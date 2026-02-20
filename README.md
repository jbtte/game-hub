# 🎮 Game Hub PWA

Um portal centralizado e responsivo para acessar meus jogos hospedados no GitHub Pages. Desenvolvido com uma arquitetura leve (HTML/CSS/JS) e configurado como um **Progressive Web App (PWA)** para uma experiência nativa no celular.

## 🚀 Funcionalidades

- **PWA Ready:** Instale na tela inicial do seu smartphone.
- **Arquitetura Modular:** Dados dos jogos separados da lógica de renderização.
- **Grid Responsivo:** Interface otimizada para diferentes tamanhos de tela.
- **Fallback de Ícones:** Caso um ícone local não seja encontrado, o sistema gera um placeholder dinâmico.

## 🛠️ Tecnologias

- HTML5 / CSS3 (Grid Layout & Custom Properties)
- JavaScript (ES6 Modules)
- Service Workers & Web App Manifest

## 📂 Estrutura do Projeto

```text
├── icons/            # Ícones dos jogos (id-do-jogo.png) e ícones do PWA
├── index.html        # Estrutura principal
├── style.css         # Estilização (Dark Mode e Grid)
├── script.js         # Lógica de renderização do Grid
├── jogos.js          # Lista de dados (Inventário de jogos)
├── sw.js             # Service Worker (Cache Offline)
└── manifest.json     # Configurações de instalação PWA
```
