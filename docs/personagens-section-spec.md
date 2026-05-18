# Especificação Técnica de Componente: Seção Personagens

## 1. Objetivo
Esta especificação detalha a implementação da seção de personagens para o projeto Super Mario Galaxy, espelhando com fidelidade absoluta o layout fornecido no print de referência (`desktop-print-personagens.jpg`) e respeitando estritamente as diretrizes, paleta de cores e regras tipográficas do `DESIGN.md`. A seção tem como propósito apresentar o elenco através de uma composição espacial fluida e assimétrica (efeito "flutuando no espaço" com gravidade zero), evitando estruturas de grids rígidas ou cards padronizados.

## 2. Inventário Visual Completo
Apenas os elementos listados abaixo estão homologados para renderização em tela. É expressamente proibida a adição de quaisquer botões, CTAs, links, ícones decorativos, contadores ou textos adicionais.

### 2.1 Cabeçalho Centralizado (Top)
1. **Eyebrow Label (Microcopy):** Texto `"CONHEÇA O ELENCO"` em caixa alta.
2. **Título Principal (H2):** Texto `"Personagens"` com peso tipográfico máximo.
3. **Subtítulo Descritivo:** Texto `"OS HERÓIS E VILÕES DESTA AVENTURA GALÁCTICA"` em caixa alta.

### 2.2 Grid de Personagens Livres (Composição Espacial de 6 Itens)
Cada item é composto estritamente por um asset gráfico de imagem (`<img>`) e um rótulo de texto inferior centrado correspondente:
1. **Composição Mario:** Imagem do Mario voando/braços abertos + Rótulo `"Mario"`.
2. **Composição Luigi:** Imagem do Luigi de ponta-cabeça + Rótulo `"Luigi"`.
3. **Composição Peach:** Imagem da Peach com guarda-sol + Rótulo `"Peach"`.
4. **Composição Yoshi:** Imagem do Yoshi carregando o Bowser + Rótulo `"Yoshi"`.
5. **Composição Bowser Jr.:** Imagem do Bowser Jr. no Clown Car + Rótulo `"Bowser Jr."`.
6. **Composição Rosalina:** Imagem da Rosalina com varinha + Rótulo `"Rosalina"`.

## 3. Estrutura HTML Habilitada (DOM Tree)
A estrutura semântica deve mapear de forma fidedigna e enxuta o inventário visual estabelecido:

## 4. Camadas Visuais (Layering Stack)
A renderização e ordenação de profundidade devem ser estruturadas da seguinte maneira através do CSS:

* **Camada 1: Fundo (Z-Index: 0):** Preenchimento de background utilizando o token `--bg-mid` (`#0a0a1a`), criando a transição contínua com a seção anterior sem quebras abruptas de cor.
* **Camada 2: Universo de Personagens (Z-Index: 10):** Espaço livre (`position: relative`) onde cada `.personagem-node` assume posicionamento absoluto coordenado por coordenadas de `top`, `left`, `right` e `bottom`. Cada nó deve possuir escalas distintas de `width` ou `transform: scale()` para forçar a profundidade em perspectiva tridimensional de voo.
* **Camada 3: Textos e Rótulos (Z-Index: 20):** Tipografia posicionada acima de qualquer efeito atmosférico de fundo, assegurando contraste AAA.

## 5. Mapeamento de Design Tokens
Abaixo estão os tokens canônicos do `DESIGN.md` que devem reger as regras CSS desta folha de estilos:

### Cores & Estilos
- **Fundo da Seção:** `--bg-mid` (`#0a0a1a`)
- **Texto do Eyebrow:** `--accent-star` (`#ffd23f`)
- **Texto do Título Principal:** `--text-primary` (`#f5f0e8`)
- **Texto do Subtítulo:** `--text-muted` (`rgba(245, 240, 232, 0.72)`)
- **Rótulos dos Personagens:** `--text-primary` (`#f5f0e8`) com peso bold.

### Tipografia
- **Família de Fontes:** `--font-body` (`'Outfit', sans-serif`) para todos os elementos.
- **Hierarquia de Escala Prática Recomendada:**
    - Eyebrow: `11px - 13px`, letter-spacing largo (`0.15em`).
    - Título Principal (H2): `42px - 56px`, peso `800`.
    - Subtítulo: `13px - 15px`, letter-spacing suave.
    - Rótulo do Personagem: `15px - 17px`, peso `700`.

### Transições de Microinterações (Hover)
- **Easing Base:** `--ease-out-expo` (`cubic-bezier(0.16, 1, 0.3, 1)`) aplicado às transições do estado hover dos personagens.
- **Efeito Esperado:** Sutil flutuação vertical (`transform: translateY(-8px)`) combinada a uma transição elástica `--ease-spring` (`cubic-bezier(0.34, 1.56, 0.64, 1)`) nas imagens ao passar o cursor, sem glows externos agressivos artificiais.

## 6. Suposições a Confirmar
1. **Comportamento Interativo:** Assume-se que a seção opera de forma puramente contemplativa e informativa sobre o elenco. Detalhes de abertura de modais ou redirecionamentos ao clicar não estão descritos no print e, portanto, não devem ser desenvolvidos sem nova rodada de especificações.
2. **Exatidão das Coordenadas Espaciais:** As distâncias exatas em pixels (`top`/`left`) para cada um dos 6 nós flutuantes devem ser calibradas pelo desenvolvedor front-end para simular perfeitamente a assimetria orgânica da imagem, devendo passar pela homologação do Designer de UX.

## 7. Diretrizes de Responsividade (Adaptive Layout)
Como a composição original baseia-se em posições livres (freeform anti-grid), o comportamento de quebra deve ser estritamente controlado para evitar colisões de texto ou recortes de imagem:

* **Desktop Wide (>= 1200px):** Composição livre asfixiada e espalhada simulando perfeitamente a imagem de referência. Uso de posições em percentual (`%`) ou unidades de viewport equilibradas para acomodar as imagens.
* **Tablets (768px a 1199px):** Redução proporcional das escalas dos personagens (`transform: scale(0.85)`) e aproximação suave dos eixos para evitar que os elementos transbordem o limite visível da tela (`overflow-x`).
* **Mobile (< 768px):** Conforme regra explícita do `DESIGN.md` (item 5), as coordenadas absolutas de espalhamento livre devem ser revogadas. O comportamento colapsa obrigatoriamente para uma disposição em **coluna única centralizada** (`display: block` ou estrutura vertical linear centralizada), empilhando os personagens sequencialmente com margens verticais generosas para anular qualquer chance de sobreposição ou overflow horizontal.

## 8. Trilho de Scroll & Integração Parallax
A tag `<section id="personagens">` desempenha um papel de estabilização do fluxo espacial da página. Ela deve atuar como o alvo definitivo para o `extendedEndSelector` do sistema de parallax executado no componente Hero.
* **Dimensão Mínima:** Deve possuir uma restrição de altura de no mínimo `min-height: 100vh`.
* O preenchimento orgânico de respiro e a distribuição espacial dos 6 personagens flutuantes já devem nativamente ocupar a extensão da tela, impedindo zonas vazias artificiais.

## 9. Checklist de Implementação
- [ ] Criada a `<section>` com a ID correta `#personagens`.
- [ ] Implementado o cabeçalho idêntico ao print respeitando a hierarquia de tags (`span`, `h2`, `p`).
- [ ] Aplicados exclusivamente os assets homologados em formato `.webp` via tag `<img>`.
- [ ] Configurado o atributo `alt` e a propriedade `loading="lazy"` em todas as imagens de personagens.
- [ ] Banido o uso de `display: grid` ou tabelas regulares para a distribuição espacial do elenco.
- [ ] Posicionamento livre configurado via CSS individual por classe de personagem (Mario, Peach, Luigi, etc).
- [ ] Nenhuma cor de texto ou fundo gerada fora do mapeamento de tokens do `:root`.
- [ ] Comportamento de colapso para coluna única ativado estritamente abaixo de 768px.

## 10. Critérios de Aceitação Visuais e Anti-Regressão

### Anti-Regressão de Layout (Checks Binários Obrigatórios)
- [ ] **Não está em grid/cards:** A distribuição espacial descarta layouts rígidos, tabelas ou caixas com bordas idênticas de containers.
- [ ] **Personagens distribuídos em quadrantes diferentes:** A diagramação dispersa os elementos ao redor do cabeçalho de forma equilibrada e orgânica.
- [ ] **Há variação de escala perceptível:** Há pelo menos 3 variações de tamanhos de imagem distintas que dão a sensação de proximidade e distância no espaço profundo.
- [ ] **Há variação vertical:** Existe uma alternância clara de eixos de altura entre o topo, o meio e a base do espaço ocupado pelos personagens.
- [ ] **Composição geral bate com o print:** A sensação visual ao carregar a tela é de espalhamento fluído e harmônico, reproduzindo a atmosfera de gravidade zero do print de referência