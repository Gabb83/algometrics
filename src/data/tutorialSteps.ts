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
    titulo: "Bem-vindo ao AlgoMetrics!",
    descricao:
      "Aqui você vai ver, na prática e em tempo real, como os algoritmos de ordenação organizam uma lista bagunçada — do menor para o maior — e entender por que alguns são muito mais rápidos do que outros.",
    topicos: [
      "Veja cada comparação e troca acontecendo passo a passo, sem precisar imaginar tudo de cabeça.",
      "Entenda na prática o famoso Big O: um jeito simples de medir o quanto um algoritmo trabalha conforme a lista cresce.",
    ],
    dica: "Se esquecer alguma coisa depois, é só clicar no botão Tutorial no topo da tela para rever este guia quando quiser.",
  },
  {
    titulo: "Escolha um algoritmo para testar",
    focoId: "tutorial-menu-algoritmos",
    focoPadding: 10,
    posicaoModal: "right",
    descricao:
      "No menu à esquerda, os algoritmos estão separados entre Simples e Avançados. É só clicar em qualquer um deles para ver a lista atual sendo organizada na hora.",
    topicos: [
      "Simples (Bubble, Selection, Insertion e Cocktail Sort): ótimos para começar, pois seguem ideias bem diretas e fáceis de acompanhar.",
      "Avançados (Merge, Quick, Heap e Shell Sort): usam estratégias mais espertas para ordenar listas maiores com muito menos esforço.",
    ],
    dica: "Assim que escolher um algoritmo, dê uma olhada no painel logo abaixo do gráfico: lá explicamos como ele pensa e o passo a passo que ele segue.",
  },
  {
    titulo: "Acompanhe o que acontece em tempo real",
    focoId: "tutorial-visualizacao-metricas",
    focoPadding: 8,
    posicaoModal: "bottom-center",
    descricao:
      "Cada barra representa um número da lista. Enquanto o algoritmo trabalha, as barras destacadas em rosa mostram quais elementos estão sendo comparados naquele instante, e os cartões lá em cima vão contando tudo para você.",
    topicos: [
      "Nos cartões de Pior Caso, Melhor Caso e Espaço, você vê o comportamento esperado do algoritmo em diferentes situações e quanta memória extra ele usa.",
      "Em Tempo, Comparações e Trocas (Swaps), você acompanha na prática quantos passos o algoritmo precisou dar para terminar.",
    ],
    dica: "Está em dúvida sobre o que algum cartão significa? Passe o mouse (ou toque) sobre ele para ver uma explicação rápida — e tente adivinhar antes de começar qual algoritmo vai fazer menos comparações!",
  },
  {
    titulo: "Teste no seu ritmo e faça comparações",
    focoId: "tutorial-controles-cabecalho",
    focoPadding: 6,
    descricao:
      "Use a barra no topo para controlar o experimento do seu jeito: desacelere a animação, mude a quantidade de barras, troque a ordem inicial da lista ou coloque dois algoritmos para competir lado a lado.",
    topicos: [
      "Velocidade (10ms a 200ms): valores maiores deixam a animação mais lenta — perfeito para acompanhar cada movimento com calma.",
      "Amostra (5 a 36) e Embaralhar: aumente ou diminua a lista e teste como o algoritmo reage com números aleatórios, já ordenados ou invertidos.",
      "Comparar, Parar e Resetar: coloque dois algoritmos frente a frente na mesma lista, interrompa a execução no meio ou comece de novo quando quiser.",
    ],
    dica: "Experimente colocar o Bubble Sort contra o Merge Sort no modo Comparar e aumente a amostra: você vai enxergar na hora a diferença entre O(n²) e O(n log n).",
  },
  {
    titulo: "Vá além com as páginas de Análise",
    focoId: "tutorial-menu-analises",
    focoPadding: 10,
    posicaoModal: "right",
    descricao:
      "Quando já estiver confortável com as animações, explore a Análise Experimental e as Curvas Teóricas no menu lateral para enxergar como o desempenho muda quando a lista fica muito maior.",
    topicos: [
      "Análise Experimental: mede o número real de passos que os algoritmos dão em listas maiores e em diferentes cenários.",
      "Curvas Teóricas: mostra, em um gráfico visual, o ritmo de crescimento de cada notação Big O.",
    ],
    dica: "Tudo pronto! Clique em Concluir para começar a explorar e fazer seus primeiros testes.",
  },
];

export const experimentalTutorialSteps: EtapaTutorial[] = [
  {
    titulo: "Monte o seu experimento",
    focoId: "tutorial-exp-controles",
    focoPadding: 8,
    posicaoModal: "bottom-center",
    descricao:
      "Aqui no topo você escolhe as condições do teste: até qual tamanho a lista vai crescer, quantos pontos serão medidos, como os números começam organizados e como o gráfico será exibido.",
    topicos: [
      "Cenário da entrada: teste com números aleatórios, já ordenados ou em ordem inversa — alguns algoritmos adoram listas quase prontas, enquanto outros sofrem muito no inverso.",
      "Escala Linear e Logarítmica: se uma linha disparar lá para cima e esmagar as outras no fundo do gráfico, mude para Logarítmica para conseguir enxergar todas juntas.",
    ],
    dica: "Quer testar com outra sequência bagunçada? Clique em Nova amostra no card de cenário para gerar números diferentes.",
  },
  {
    titulo: "Escolha quem entra no gráfico",
    focoId: "tutorial-exp-algoritmos",
    focoPadding: 8,
    posicaoModal: "left",
    descricao:
      "A tela começa limpa para você montar a comparação que quiser. Marque no painel à direita os algoritmos que deseja colocar em disputa.",
    topicos: [
      "Comece selecionando 2 ou 3 algoritmos por vez: assim fica muito mais fácil enxergar e entender a diferença entre as linhas.",
      "Se quiser ver todo mundo junto ou recomeçar do zero, use os botões Selecionar todos e Limpar.",
    ],
    dica: "Uma ótima primeira comparação é marcar Bubble Sort e Merge Sort juntos e observar como a distância entre eles cresce rápido.",
  },
  {
    titulo: "Leia os resultados no gráfico",
    focoId: "tutorial-exp-grafico",
    focoPadding: 8,
    posicaoModal: "right-edge",
    descricao:
      "Cada linha mostra o total de trabalho que o algoritmo fez — somando todas as comparações e trocas — conforme a lista foi ficando maior. Quanto mais baixa a linha, menos esforço ele precisou fazer.",
    topicos: [
      "Passe o mouse sobre qualquer ponto das linhas para ver os números exatos daquele tamanho de lista.",
      "Role a página para baixo depois de selecionar os algoritmos para ver gráficos individuais e uma tabela resumindo tudo.",
    ],
    dica: "Dê uma olhada na tabela final para descobrir quem venceu em menos comparações e quem fez menos trocas.",
  },
  {
    titulo: "Compare prática e teoria rapidinho",
    focoId: "tutorial-analise-navegacao",
    focoPadding: 6,
    descricao:
      "Pelo seletor no canto superior direito, você alterna direto entre a Análise Experimental e as Curvas Teóricas, sem precisar voltar para a tela inicial.",
    topicos: [
      "Análise Experimental: mostra os números reais medidos quando os algoritmos rodam de verdade.",
      "Curvas Teóricas: mostra o desenho esperado pela matemática para cada nível de eficiência.",
    ],
    dica: "Vale muito a pena alternar entre as duas telas para perceber como o gráfico da prática lembra o formato das curvas da teoria.",
  },
  {
    titulo: "Quer voltar para as animações?",
    focoId: "tutorial-analise-voltar",
    focoPadding: 6,
    descricao:
      "Sempre que quiser rever os algoritmos ordenando as barras passo a passo, é só clicar na seta no canto superior esquerdo.",
    topicos: [
      "A seta leva você direto de volta ao visualizador principal, com o Modo Único e o Modo Comparação.",
      "Clicar na logo do AlgoMetrics logo ao lado também faz o mesmo caminho.",
    ],
    dica: "Clique em Concluir e escolha seus primeiros algoritmos à direita para começar os testes.",
  },
];

export const theoreticalTutorialSteps: EtapaTutorial[] = [
  {
    titulo: "Veja o que acontece quando a lista cresce",
    focoId: "tutorial-teo-controles",
    focoPadding: 8,
    posicaoModal: "bottom-center",
    descricao:
      "Use os controles no topo para aumentar o tamanho da lista (chamado de n) e trocar entre a escala Linear e a Logarítmica. Assim você enxerga com clareza como o custo muda conforme chegam mais dados.",
    topicos: [
      "Arraste o valor de n para a direita e repare como algumas curvas sobem devagarzinho, enquanto outras disparam quase na vertical.",
      "Use a escala Logarítmica quando quiser ver, no mesmo gráfico, curvas super rápidas ao lado das mais lentas sem que elas fiquem esmagadas.",
    ],
    dica: "Quando n é pequeno, quase todas as curvas parecem parecidas — é quando a lista cresce que a diferença fica gigante.",
  },
  {
    titulo: "Escolha quais curvas comparar",
    focoId: "tutorial-teo-complexidades",
    focoPadding: 8,
    posicaoModal: "left",
    descricao:
      "No painel à direita, selecione as notações Big O que você quer colocar lado a lado no gráfico para entender o ritmo de crescimento de cada uma.",
    topicos: [
      "Você pode comparar desde curvas bem rápidas, como O(1) e O(log n), até curvas que crescem muito depressa, como O(n²) e O(2ⁿ).",
      "Cada cartão já traz o nível de eficiência e exemplos do dia a dia de onde aquela curva aparece.",
    ],
    dica: "Marque O(n log n) junto com O(n²) — são exatamente as duas curvas mais famosas nos algoritmos de ordenação que você viu na outra página.",
  },
  {
    titulo: "Entenda o gráfico de crescimento",
    focoId: "tutorial-teo-grafico",
    focoPadding: 8,
    posicaoModal: "right-edge",
    descricao:
      "Aqui você enxerga o formato de cada curva conforme o tamanho da entrada aumenta. Quanto mais próxima do chão a linha continuar, mais eficiente é aquele algoritmo para listas grandes.",
    topicos: [
      "Passe o mouse sobre o gráfico para comparar, no mesmo valor de n, quanto cada curva já cresceu.",
      "Observe quais linhas sobem suavemente e quais disparam rápido: isso ajuda a entender por que escolher bem o algoritmo faz tanta diferença.",
    ],
    dica: "Compare O(n log n) com O(n²) para visualizar por que algoritmos como Merge Sort e Quick Sort vencem com folga quando há muitos dados.",
  },
  {
    titulo: "Alterne entre teoria e prática",
    focoId: "tutorial-analise-navegacao",
    focoPadding: 6,
    descricao:
      "Use o seletor no canto superior direito para ir direto para a Análise Experimental quando quiser testar os algoritmos de verdade, sem precisar voltar ao início.",
    topicos: [
      "Curvas Teóricas: ajuda a visualizar o comportamento matemático esperado para cada Big O.",
      "Análise Experimental: coloca algoritmos reais para rodar e mostra se a prática acompanha a teoria.",
    ],
    dica: "Alternar entre as duas abas é um ótimo jeito de fixar a ligação entre as fórmulas e o código rodando.",
  },
  {
    titulo: "Volte para o visualizador quando quiser",
    focoId: "tutorial-analise-voltar",
    focoPadding: 6,
    descricao:
      "Para retornar às animações de ordenação, basta clicar no botão de seta no canto superior esquerdo.",
    topicos: [
      "A seta leva você de volta ao Modo Único e ao Modo Comparação.",
      "Você também pode clicar na logo do AlgoMetrics ao lado para retornar à página inicial.",
    ],
    dica: "Clique em Concluir e marque algumas curvas no painel à direita para começar a explorar.",
  },
];
