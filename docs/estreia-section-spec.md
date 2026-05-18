ESPECIFICAÇÃO TÉCNICA DA SEÇÃO ESTRÉIA / CONTADOR
Análise de Layout e Engenharia de Componentes

1. OBJETIVO DA SEÇÃO
Prover uma seção de fechamento de alto impacto cinematográfico para engajamento do usuário, apresentando um contador regressivo (countdown) preciso em tempo real visando a data de lançamento do filme nos cinemas. O componente deve evocar uma atmosfera cósmica imersiva alinhada à identidade visual de Super Mario Galaxy, utilizando microinterações contínuas e sutis sem poluição visual.

2. INVENTÁRIO DE ELEMENTOS MAPEADOS
A estrutura da seção é composta estritamente pelos seguintes elementos visíveis em tela:

Camada de Fundo Cósmico (Background Layer): Composição de textura espacial escura com estrelas difusas e elementos gráficos (nebulosas rosa, roxa e uma galáxia espiral no canto inferior direito).

Elementos Decorativos (Assets): Cinco estrelas amarelas estilizadas com olhos distribuídas assimetricamente nas extremidades.

Controle de Paginação Superior: Barra escura contendo uma seta para a esquerda, três bullets (o segundo ativo em tom verde/azul) e uma seta para a direita.

Bloco de Texto Principal (Hero Text): Título principal em duas linhas com palavras em destaque colorido, seguido por um subtítulo institucional em caixa alta posicionado logo abaixo.

Chamada do Contador (Eyebrow): Microcopy em caixa alta centralizado servindo de introdução para o painel.

Painel do Contador (Countdown Wrapper): Bloco retangular centralizado com cantos arredondados, borda fina e fundo escuro contendo quatro blocos numéricos separados pelo caractere de dois pontos.

Unidades do Contador: Quatro pares compostos por número e etiqueta (label) inferior para: Dias, Horas, Minutos e Segundos.

Data de Referência: Linha de texto simples exibindo explicitamente o dia estipulado para a estreia.

Rodapé (Footer): Duas linhas de texto reduzido com créditos do projeto conceitual e isenção de responsabilidade de marca.

3. COMPOSIÇÃO DE CAMADAS (Z-INDEX)
Para garantir o efeito de profundidade espacial e o isolamento correto dos blocos, a sobreposição deve seguir a seguinte hierarquia de empilhamento:

Z-Index 0 (Base): Camada de fundo absoluto contendo o espaço profundo, nebulosas e a galáxia espiral.

Z-Index 1 (Intermediário): As cinco estrelas amarelas flutuantes, posicionadas de forma absoluta em relação às bordas da seção.

Z-Index 10 (Topo): Container de fluxo principal que abriga os textos, os controles de paginação, o painel do contador e o rodapé institucional.

4. MAPEAMENTO DE TOKENS DE ESTILO
A estilização deve utilizar exclusivamente a infraestrutura de design mapeada:

Cores de Fundo e Superfícies: Fundo base global mapeado pelo token de profundidade cósmica; fundo do painel do contador utilizando o token de superfície cósmica com borda sutil translúcida.

Tipografia e Cores de Texto: Família tipográfica padrão aplicada a todos os elementos. O título principal adota a cor primária estelar, com destaques específicos utilizando os tokens rosa cósmico (para a palavra "estrela") e ouro/estrela ativa (para a palavra "agora").

Elementos de Leitura e Suporte: Subtítulo, chamada e labels do contador em caixa alta com espaçamento entre letras, utilizando o token de texto suavizado. O rodapé adota o token de texto de menor opacidade da paleta.

Efeitos Visuais: Os dígitos do contador recebem o destaque principal de contraste com efeito de reflexo baseado no token ciano cósmico.

5. ARQUITETURA ESTRUTURAL DO COMPONENTE
A montagem estrutural do documento deve seguir a hierarquia descrita abaixo, utilizando elementos semânticos nativos:

Container Principal (Section): Encapsula toda a área da estreia.

Elemento de Background: Divisão isolada para renderização do fundo espacial (ocultada para leitores de tela).

Elementos Decorativos: Cinco marcações isoladas para as estrelas periféricas (ocultadas para leitores de tela).

Bloco de Conteúdo (Centralizado):

Grupo de Paginação: Um elemento de navegação contendo os botões direcionais (anterior/próximo) e uma lista ordenada/não-ordenada para os indicadores de páginas (bullets).

Grupo de Cabeçalho: Estrutura de cabeçalho contendo o título principal em nível dois (com quebra de linha manual após a palavra "historia.") e o subtítulo institucional.

Grupo do Contador: Container do painel regressivo contendo o parágrafo de chamada, o bloco mestre do contador (com os quatro sub-blocos internos de tempo e seus respectivos caracteres separadores) e o parágrafo da data de referência.

Grupo de Rodapé: Estrutura de encerramento da página contendo os parágrafos de identificação da marca e a nota legal de isenção de responsabilidade.

6. DIRETRIZES DE RESPONSIVIDADE
Desktop (> 1024px): Alinhamento centralizado estrito. O painel do contador se expande horizontalmente, mantendo espaçamento interno generoso para os dígitos. As estrelas decorativas ocupam as margens externas vazias do layout.

Tablet (768px a 1023px): Redução proporcional do tamanho de fonte do título principal através de funções de dimensionamento fluido. As estrelas periféricas sofrem recuo para evitar sobreposição com o bloco de texto central.

Mobile (< 768px): Colapso obrigatório para coluna única, conforme diretriz global. O painel do contador deve se ajustar mantendo os quatro blocos na horizontal através de redução dimensional dos dígitos, ou quebrar em grade de duas colunas por duas linhas de forma harmônica para mitigar qualquer risco de transbordamento horizontal. As estrelas decorativas das bordas devem ter sua exibição suprimida para priorizar o foco na leitura.

7. CONTRATO DA INTERFACE JAVASCRIPT (COUNTDOWN ENGINE)
A integração com o script de contagem regressiva é governada estritamente por atributos de dados, garantindo independência total da estilização visual:

Atributo de Destino (Target): O contêiner mestre do painel do contador deve expor um atributo de dado específico para receber a string com a data e hora exatas da estreia no formato padrão de tempo.

Atributos de Unidade (Mapeamento): Os elementos de texto internos destinados a exibir os números devem ser identificados individualmente por atributos de dados que mapeiem explicitamente as quatro unidades: dias, horas, minutos e segundos.

Estado Inicial do Nó: No carregamento inicial do documento, os campos numéricos identificados pelos atributos de unidade devem exibir o valor textual padrão inicial zerado.

Regra de Formatação: O motor lógico do script deve garantir que a saída de texto de todas as unidades possua sempre o preenchimento mínimo de dois dígitos, aplicando formatação de preenchimento à esquerda para valores menores que dez.

8. SUPOSIÇÕES E COMPORTAMENTOS ESPERADOS
Movimento (Motion): As cinco estrelas decorativas amarelas devem possuir uma animação de ciclo contínuo e suave de flutuação vertical, utilizando a curva elástica definida no sistema de movimento. A atualização dos números do contador deve ocorrer de forma fluida a cada segundo, preferencialmente acompanhada de uma microinteração de opacidade na virada de cada dígito.

Correção Textual: O mockup apresenta o termo "historia" sem a devida acentuação gráfica. Fica estipulada a correção ortográfica automática para "história" no momento da transcrição do texto para a interface.

Espiramento do Prazo: Caso o relógio do sistema atinja ou ultrapasse a data contida no atributo de destino, o contador deve estagnar exibindo todas as unidades zeradas e disparar uma classe utilitária de estado para controle interno da aplicação.

9. CRITÉRIOS DE ACEITE E CHECKLIST DE VALIDAÇÃO
Validação de Cores: Garantir que nenhum tom fora da especificação oficial (como brancos ou cinzas puros) foi introduzido no layout.

Consistência Tipográfica: Verificação de que a fonte padrão e seus respectivos pesos de hierarquia foram respeitados em todos os elementos de texto.

Isolamento de Código: Certificar de que a estrutura do contador utiliza marcação semântica limpa e moderna, livre de layouts legados baseados em tabelas.

Conformidade do Contrato: Garantir a presença dos atributos de dados de destino e das quatro unidades de tempo com o valor inicial zerado.

Garantia de Margens: Testar o comportamento em resoluções extremas de smartphones (largura de 320px) para assegurar a ausência de barras de rolagem horizontal ou quebras abruptas de layout.

Acessibilidade de Elementos: Confirmar que todos os elementos puramente visuais (estrelas, nebulosas e caracteres separadores de dois pontos) foram devidamente ocultados das tecnologias assistivas e leitores de tela.