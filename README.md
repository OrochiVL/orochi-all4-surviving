# OROCHI: ALL 4 SURVIVING
## Protótipo Web — Capítulo 01: Rato de Bunker

Este pacote contém uma primeira fatia jogável em 3D para navegador, inspirada no roteiro fornecido. É um protótipo de desenvolvimento, não o jogo completo nem uma produção final.

### Executar
1. Extrai o ZIP.
2. Abre um terminal na pasta do projecto.
3. Inicia um servidor HTTP local:
   - Python: `python3 -m http.server 8000`
   - ou Node: `npx serve .`
4. Abre `http://localhost:8000` num navegador moderno.
5. É necessária ligação à Internet para carregar Three.js e as fontes externas.

Não abras `index.html` directamente com `file://`; os módulos ES podem ser bloqueados pelo navegador.

### Controlos
**Computador**
- `W A S D`: mover
- rato: olhar à volta (clica no jogo para activar)
- `E`: interagir / recolher
- `Espaço`: disparar
- `F`: Fúria Neon (consome vida)

**Telemóvel**
- joystick no canto inferior esquerdo: mover
- botões à direita: interagir, atacar e Fúria Neon

### O que já está implementado
- cenário 3D original de ruínas urbanas inspirado no Kinaxixi;
- câmara de terceira pessoa;
- movimento para teclado e controlos tácteis;
- inimigos com perseguição e dano;
- munições limitadas e recolha de mantimentos;
- Fúria Neon com custo de vida;
- objectivo e condição de conclusão da missão;
- HUD e ecrãs de início/fim.

### Limitações conhecidas
- inimigos e cenário usam geometria provisória; faltam modelos, animações e áudio profissionais;
- a missão é uma demonstração curta, não os cinco actos do roteiro;
- não existe ainda backend, contas, gravação de progresso, modo cooperativo ou integração Twitch;
- o multiplayer e as interacções com audiência devem ser implementados numa fase própria, depois de estabilizar o núcleo do jogo.

### Estrutura
- `index.html` — interface e carregamento
- `style.css` — HUD, menus e adaptação mobile
- `game.js` — mundo 3D, jogador, inimigos, interacções e ciclo de jogo
- `docs/GAME_DESIGN.md` — visão e decisões de produto
- `docs/ROADMAP.md` — fases seguintes

### Princípios de produção
- manter o cânone narrativo do roteiro;
- não apresentar dados fictícios como factos reais;
- separar sistemas de jogo, interface, conteúdo narrativo e serviços online à medida que o projecto crescer;
- nunca adicionar monetização pay-to-win.