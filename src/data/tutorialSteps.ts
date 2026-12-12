export const TUTORIAL_STORAGE_KEY = "algometrics_tutorial_visto";

export type EtapaTutorial = {
  titulo: string;
  descricao: string;
  topicos: string[];
  dica: string;
  focoId?: string;
  focoPadding?: number;
  posicaoModal?: "right" | "bottom-center";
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
