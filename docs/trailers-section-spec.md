# docs/trailers-section-spec.md

## 1. Objetivo
Criar a seção "Trailers oficiais", apresentando um carrossel interativo de vídeos (incorporados via YouTube) com foco em alto impacto visual, utilizando uma estética de imersão espacial e espacialidade cinematográfica, de acordo com o Design System do Super Mario Galaxy.

## 2. Inventário de Elementos
Com base no mapeamento visual, a interface é composta por:
1.  **Plano de Fundo:** Gradiente fluido transitando entre tons de ciano/azul e roxo.
2.  **Marca d'água:** Texto tipográfico gigante em background ("TRAILERS", com a sílaba "LERS" visível à direita).
3.  **Header da Seção:**
    * Eyebrow (Texto de contexto): "ASSISTA AGORA".
    * Título Principal: "Trailers oficiais".
    * Subtítulo: "CLIPES DA AVENTURA NO ESPAÇO".
4.  **Carrossel de Vídeo (Container Principal):**
    * Borda decorativa com gradiente multicor fino.
    * Reprodutor de vídeo (iframe do YouTube).
5.  **Controles de Paginação:**
    * Seta de navegação esquerda (Anterior).
    * Indicadores de página (Dots), com destaque para o ativo.
    * Seta de navegação direita (Próximo), com anel de foco/seleção.

## 3. Estrutura HTML (Modelo Semântico e BEM)
A estrutura deve seguir as convenções de acessibilidade e BEM (Block, Element, Modifier). *Não gerar código fonte diretamente na implementação, usar esta árvore como guia:*

* `section.trailers`
    * `div.trailers__watermark` (Aria-hidden: true)
    * `header.trailers__header`
        * `span.trailers__eyebrow`
        * `h2.trailers__title`
        * `p.trailers__subtitle`
    * `div.trailers__carousel`
        * `div.trailers__card-wrapper` (Elemento responsável pela borda gradiente)
            * `iframe.trailers__video`
                * Atributos obrigatórios: `src="[TRAILER_URL_1]"`, `loading="lazy"`, `title="The Super Mario Bros. Movie | Official Trailer"`, `allow="autoplay; encrypted-media; picture-in-picture"`, `allowfullscreen`.
        * `nav.trailers__pagination`
            * `button.trailers__nav-btn.trailers__nav-btn--prev` (Aria-label: Trailer anterior)
            * `ul.trailers__dots` -> `li.trailers__dot` (Ativo usa modificador `--active`)
            * `button.trailers__nav-btn.trailers__nav-btn--next` (Aria-label: Próximo trailer)

## 4. Camadas (Z-Index) e Stacking Context
* **Z-Index 0:** Fundo em gradiente base da seção (`.trailers`).
* **Z-Index 1:** Marca d'água tipográfica cortada na borda direita (`.trailers__watermark`).
* **Z-Index 10:** Header da seção (textos).
* **Z-Index 20:** Container do carrossel, incluindo o iframe e a borda decorativa.
* **Z-Index 30:** Controles de navegação (setas e paginação).

## 5. Design Tokens e Estilização (Baseado no DESIGN.md)
* **Cores e Fundos:**
    * Background principal: Gradiente combinando tokens do sistema (ex: `--cosmic-cyan` e `--cosmic-purple` misturados ao `--bg-mid` ou usando valores estendidos do `style.css` para criar o efeito aurora/espaço).
    * Borda do player: Gradiente linear abrangendo múltiplas cores.
    * Marca d'água: `--text-faint` ou opacidade muito baixa do `--text-muted`.
* **Tipografia (`--font-body`):**
    * Eyebrow ("ASSISTA AGORA"): `--accent-star`, caixa alta, letter-spacing largo (referência: `.personagens__eyebrow`).
    * Título ("Trailers oficiais"): `--text-primary`, peso 800/900.
    * Subtítulo ("CLIPES..."): `--text-muted`, caixa alta, letter-spacing largo.
* **Dimensões (Aproximadas):**
    * Player de vídeo: Aspect ratio `16:9`. Max-width equivalente a ~60-70% do container em desktop (clamp/max-width).
* **Animações:** Utilizar `--ease-out-expo` para interações de hover nos controles.

## 6. Suposições e Lógica Visual
* **Marca d'água:** Assume-se que a palavra "LERS" cortada seja parte da palavra "TRAILERS", que deve fluir responsivamente (overflow-x hidden) sem causar rolagem horizontal.
* **Vídeos:** Assume-se que a UI do próprio YouTube (título, avatar, botão de assistir) será renderizada internamente pelo iframe. O escopo local cuida apenas do *container* e sua borda externa.
* **Carrossel:** A interface atual exibe um vídeo por vez. A paginação indica 4 vídeos totais.

## 7. Responsividade
* **Mobile (< 768px):**
    * O container do player de vídeo deve expandir para ocupar a largura total útil da tela (respeitando padding de borda `var(--space-md)`).
    * O texto da marca d'água deve ser oculto (`display: none`) para evitar poluição visual.
    * Redução da escala tipográfica do título principal usando `clamp()`.
* **Tablet (768px - 1199px):**
    * Ajuste da largura do iframe para 80% do viewport.
* **Desktop (>= 1200px):**
    * Dimensões e alinhamentos conforme mapeamento visual original.

## 8. Estados dos Componentes
* **Paginação (Dots):**
    * *Default:* Ponto pequeno, cor transparente com borda discreta ou opacidade baixa da cor do texto.
    * *Active:* Ponto ligeiramente maior, preenchimento sólido em ciano/branco (token a definir, possível `--text-primary` ou `--cosmic-cyan`).
* **Botões de Navegação (Setas):**
    * *Default:* Seta discreta com baixa opacidade.
    * *Focus/Hover:* Aumento de opacidade, leve scale-up (`transform: scale(1.1)`) e aparecimento do anel de foco circular (conforme visto na seta da direita do print).
    * *Disabled:* Opacidade em 20%, `pointer-events: none` (caso seja o primeiro ou último trailer e o carrossel não seja infinito).

## 9. Checklist de Implementação
- [ ] Marcação semântica com classes BEM criada.
- [ ] Embed do YouTube configurado com `[TRAILER_URL_X]`, `loading="lazy"` e `title` acessível.
- [ ] Gradiente de fundo implementado respeitando a atmosfera do projeto.
- [ ] Borda multicor ao redor do player configurada (via pseudo-elemento com padding ou background-image gradient).
- [ ] Tipografia mapeada corretamente para as variáveis `--font-body`, `--text-primary`, `--accent-star` e `--text-muted`.
- [ ] Elemento tipográfico de fundo ("TRAILERS") posicionado em absolute com overflow seguro.
- [ ] Componente de paginação montado refletindo o estado "ativo" do segundo item.

## 10. Critérios de Aceite
* A seção não gera barra de rolagem horizontal em nenhuma resolução.
* Os tokens de cores utilizados são estritamente os presentes no arquivo `DESIGN.md` ou declarados nativamente em `style.css`, sem hexadecimal hardcoded nos estilos CSS novos.
* O iframe é responsivo e mantém rigorosamente o aspect ratio de 16:9 (via CSS `aspect-ratio: 16/9` ou truque de padding).
* O documento HTML final para esta seção não exibe erros no validador W3C e pontua adequadamente no Lighthouse (graças ao lazy loading do iframe).