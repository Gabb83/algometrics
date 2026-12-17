export const TUTORIAL_STORAGE_KEY = "algometrics_tutorial_visto";
export const EXPERIMENTAL_TUTORIAL_STORAGE_KEY =
  "algometrics_tutorial_experimental_visto";
export const THEORETICAL_TUTORIAL_STORAGE_KEY =
  "algometrics_tutorial_teorico_visto";

export type EtapaTutorial = {
  titulo: string;
  descricao: string;
  topicos: string[];
  dica: string;
  focoId?: string;
  focoPadding?: number;
  posicaoModal?: "right" | "left" | "bottom-center" | "right-edge";
};

export const tutorialSteps: EtapaTutorial[] = [
  {
    titulo: "Bem-vindo ao AlgoMetrics",
    descricao:
      "O AlgoMetrics é um visualizador interativo desenvolvido para ajudar no ensino e na compreensão de algoritmos de ordenação e complexidade Big O em tempo real.",
    topicos: [
      "Acompanhe visualmente como cada algoritmo organiza os elementos do vetor.",
      "Relacione a animação prática com métricas reais e complexidade assintótica.",
    ],
    dica: "Você pode abrir este tutorial novamente quando quiser pelo botão Tutorial no topo da tela.",
  },
  {
    titulo: "Escolha um algoritmo",
    focoId: "tutorial-menu-algoritmos",
    focoPadding: 10,
    posicaoModal: "right",
    descricao:
      "No menu lateral esquerdo, os algoritmos estão divididos entre Simples e Avançados. Clique em qualquer opção para iniciar a ordenação do vetor atual.",
    topicos: [
      "Algoritmos Simples: Bubble, Selection, Insertion e Cocktail Sort.",
      "Algoritmos Avançados: Merge, Quick, Heap e Shell Sort.",
    ],
    dica: "Ao selecionar um algoritmo, consulte o painel abaixo do gráfico para ver sua explicação e etapas de funcionamento.",
  },
  {
    titulo: "Visualização e métricas em tempo real",
    focoId: "tutorial-visualizacao-metricas",
    focoPadding: 8,
    posicaoModal: "bottom-center",
    descricao:
      "Durante a execução, as barras em destaque rosa mostram os elementos que estão sendo comparados naquele momento, enquanto os cartões superiores atualizam as métricas.",
    topicos: [
      "Veja a complexidade de Pior Caso, Melhor Caso e Espaço do algoritmo escolhido.",
      "Acompanhe o número de Comparações e Trocas (Swaps) em tempo real.",
    ],
    dica: "Antes de iniciar, peça aos estudantes para estimarem qual algoritmo fará menos comparações.",
  },
  {
    titulo: "Controles e Modo Comparação",
    focoId: "tutorial-controles-cabecalho",
    focoPadding: 6,
    descricao:
      "Use os controles no cabeçalho para ajustar a velocidade e o tamanho da amostra, embaralhar o vetor, parar (durante a execução) ou resetar e comparar dois algoritmos simultaneamente.",
    topicos: [
      "Velocidade (10ms a 200ms): diminua o ritmo para explicar cada etapa com calma.",
      "Amostra (5 a 36): altere a quantidade de elementos para observar como o desempenho de cada algoritmo varia conforme o tamanho da entrada.",
      "Modo Comparar: execute dois algoritmos lado a lado sobre o mesmo conjunto de dados.",
    ],
    dica: "Compare Bubble Sort com Merge Sort variando a amostra no Modo Comparação para demonstrar a diferença entre O(n²) e O(n log n).",
  },
  {
    titulo: "Análises e navegação",
    focoId: "tutorial-menu-analises",
    focoPadding: 10,
    posicaoModal: "right",
    descricao:
      "No menu lateral também é possível acessar a Análise Experimental e as Curvas Teóricas para explorar o crescimento assintótico das classes de complexidade.",
    topicos: [
      "Análise Experimental: gráficos de esforço operacional em diferentes cenários de entrada.",
      "Ícone de voltar: use a seta no canto superior esquerdo para retornar à página inicial.",
    ],
    dica: "Clique em Concluir para começar a usar a aplicação.",
  },
];

export const experimentalTutorialSteps: EtapaTutorial[] = [
  {
    titulo: "Configure o experimento",
    focoId: "tutorial-exp-controles",
    focoPadding: 8,
    posicaoModal: "bottom-center",
    descricao:
      "Ajuste os controles no topo para definir o tamanho da lista, a quantidade de pontos medidos, a ordem inicial dos dados e a escala do gráfico.",
    topicos: [
      "Cenário da entrada: teste com números aleatórios, já ordenados ou em ordem inversa para ver como cada algoritmo reage.",
      "Escala Linear e Logarítmica: use a escala logarítmica quando uma curva crescer muito mais rápido que as outras.",
    ],
    dica: "Clique em Nova amostra no card de cenário sempre que quiser gerar uma nova lista aleatória.",
  },
  {
    titulo: "Escolha os algoritmos",
    focoId: "tutorial-exp-algoritmos",
    focoPadding: 8,
    posicaoModal: "left",
    descricao:
      "A página inicia sem seleções para você montar sua comparação. Marque no painel à direita quais algoritmos deseja exibir no gráfico.",
    topicos: [
      "Selecione poucos algoritmos por vez para visualizar melhor a diferença entre as linhas.",
      "Use Selecionar todos ou Limpar para alternar rapidamente.",
    ],
    dica: "Experimente marcar Bubble Sort e Merge Sort juntos para ver a diferença entre eles conforme a lista cresce.",
  },
  {
    titulo: "Acompanhe os resultados",
    focoId: "tutorial-exp-grafico",
    focoPadding: 8,
    posicaoModal: "right-edge",
    descricao:
      "O gráfico mostra o total de operações feitas por cada algoritmo (somando comparações e trocas) em cada tamanho de lista.",
    topicos: [
      "Passe o mouse sobre os pontos do gráfico para ver os valores exatos.",
      "Role a página após selecionar os algoritmos para conferir os gráficos individuais e a tabela de resumo.",
    ],
    dica: "Compare os valores da tabela final para ver qual algoritmo fez menos comparações e menos trocas.",
  },
  {
    titulo: "Alterne entre as análises",
    focoId: "tutorial-analise-navegacao",
    focoPadding: 6,
    descricao:
      "Use o seletor no canto superior direito para trocar rapidamente entre a Análise Experimental e as Curvas Teóricas sem precisar voltar à página inicial.",
    topicos: [
      "Análise Experimental: mede o total real de operações feitas por cada algoritmo.",
      "Curvas Teóricas: mostra o comportamento esperado de cada classe de complexidade.",
    ],
    dica: "Você pode alternar entre as duas análises sempre que quiser comparar teoria e prática.",
  },
  {
    titulo: "Volte para a página inicial",
    focoId: "tutorial-analise-voltar",
    focoPadding: 6,
    descricao:
      "Quando quiser retornar ao visualizador de ordenação, basta clicar no botão de seta no canto superior esquerdo.",
    topicos: [
      "Seta de voltar: leva você direto para o Modo Único e Modo Comparação.",
      "Você também pode clicar na logo AlgoMetrics ao lado para retornar à página inicial.",
    ],
    dica: "Clique em Concluir para começar a explorar os experimentos.",
  },
];

export const theoreticalTutorialSteps: EtapaTutorial[] = [
  {
    titulo: "Ajuste o tamanho da entrada",
    focoId: "tutorial-teo-controles",
    focoPadding: 8,
    posicaoModal: "bottom-center",
    descricao:
      "Defina o tamanho máximo da lista (n) e alterne entre as escalas Linear e Logarítmica para observar como o custo cresce conforme os dados aumentam.",
    topicos: [
      "Aumente o valor de n para ver como algumas curvas sobem muito mais rápido que as demais.",
      "Use a escala Logarítmica para visualizar no mesmo gráfico curvas muito rápidas e muito lentas.",
    ],
    dica: "Com poucos elementos as curvas parecem próximas — a diferença fica evidente quando n aumenta.",
  },
  {
    titulo: "Escolha as curvas para comparar",
    focoId: "tutorial-teo-complexidades",
    focoPadding: 8,
    posicaoModal: "left",
    descricao:
      "Selecione no painel à direita quais curvas de complexidade você deseja colocar lado a lado no gráfico.",
    topicos: [
      "Compare desde opções mais rápidas, como O(1) e O(log n), até as que crescem mais rápido, como O(n²) e O(2ⁿ).",
      "Cada cartão mostra o nível de eficiência e exemplos comuns de uso.",
    ],
    dica: "Marque O(n log n) junto com O(n²) para relacionar com os resultados da Análise Experimental.",
  },
  {
    titulo: "Explore o gráfico de crescimento",
    focoId: "tutorial-teo-grafico",
    focoPadding: 8,
    posicaoModal: "right-edge",
    descricao:
      "O gráfico mostra o ritmo de crescimento de cada curva conforme o tamanho da lista aumenta, facilitando comparar a eficiência entre elas.",
    topicos: [
      "Passe o mouse sobre o gráfico para comparar os valores de cada curva em um mesmo n.",
      "Compare visualmente quais curvas crescem mais devagar conforme a lista aumenta.",
    ],
    dica: "Observe o contraste entre O(n log n) e O(n²) para entender o ganho de algoritmos mais eficientes.",
  },
  {
    titulo: "Alterne entre as análises",
    focoId: "tutorial-analise-navegacao",
    focoPadding: 6,
    descricao:
      "Use o seletor no canto superior direito para trocar rapidamente entre as Curvas Teóricas e a Análise Experimental sem precisar voltar à página inicial.",
    topicos: [
      "Curvas Teóricas: compara o ritmo esperado de crescimento de cada classe.",
      "Análise Experimental: testa os algoritmos reais em diferentes listas para contrastar teoria e prática.",
    ],
    dica: "Você pode alternar entre as duas análises sempre que quiser comparar teoria e prática.",
  },
  {
    titulo: "Volte para a página inicial",
    focoId: "tutorial-analise-voltar",
    focoPadding: 6,
    descricao:
      "Quando quiser retornar ao visualizador de ordenação, basta clicar no botão de seta no canto superior esquerdo.",
    topicos: [
      "Seta de voltar: leva você direto para o Modo Único e Modo Comparação.",
      "Você também pode clicar na logo AlgoMetrics ao lado para retornar à página inicial.",
    ],
    dica: "Clique em Concluir e selecione as curvas à direita para começar.",
  },
];
