# 📶 AlgoMetrics

O AlgoMetrics é um visualizador interativo desenvolvido em Next.js, TypeScript e Tailwind CSS que transforma a lógica abstrata de algoritmos de ordenação em animações gráficas em tempo real. Ele é projetado para ajudar estudantes e entusiastas de programação a entenderem melhor como os algoritmos de ordenação funcionam, proporcionando uma experiência visual imersiva.

## 📸 Screenshots
![Preview do AlgoMetrics](./public//images//home-ordenacao.png)
![Preview do AlgoMetrics](./public//images//home-ordenando.png)
![Preview do AlgoMetrics](./public//images//curvas-teoricas.png)

## 🚀 Funcionalidades
- **Modo Único:** visualização em tempo real com destaque das comparações, controle de velocidade (`10ms` a `200ms`), tamanho de amostra (`5` a `36`), pausar/parar, resetar, cartões de métricas e explicação por etapas de cada algoritmo.
- **Modo Comparação:** execução simultânea de dois algoritmos sobre a mesma entrada, com relatório comparativo (tempo, comparações, trocas, esforço total e vencedor).
- **Cenários de entrada:** embaralhamento e geração nos modos *Aleatório*, *Ordenado* e *Reverso*.
- **Análise Experimental (`/algorithm-analysis`):** benchmarks com curvas de esforço operacional (`comparações + movimentações`), gráficos individuais, escalas *Linear* e *Logarítmica* e tabela resumo.
- **Curvas Teóricas (`/theoretical-curves`):** comparação assintótica interativa para `O(1)`, `O(log n)`, `O(n)`, `O(n log n)`, `O(n²)` e `O(2ⁿ)`.
- **Tutoriais guiados e Autores (`/authors`):** passo a passo interativo em cada tela e página com a equipe e orientação do projeto.

## 🛠️ Tecnologias Utilizadas
- **Next.js** (`16.2.7`)
- **React** (`19.2.4`)
- **TypeScript** (`^5`)
- **Tailwind CSS** (`^4` + `@tailwindcss/postcss`)
- **ESLint** (`eslint-config-next`)
- **Docker / Docker Compose**


## 📚 Algoritmos de Ordenação & Complexidade Big O
### 🔹 Algoritmos Simples
- **Bubble Sort** — Melhor: $O(n)$ | Médio/Pior: $O(n^2)$ | Espaço: $O(1)$
- **Selection Sort** — Melhor/Médio/Pior: $O(n^2)$ | Espaço: $O(1)$
- **Insertion Sort** — Melhor: $O(n)$ | Médio/Pior: $O(n^2)$ | Espaço: $O(1)$
- **Cocktail Sort** — Melhor: $O(n)$ | Médio/Pior: $O(n^2)$ | Espaço: $O(1)$

### 🔸 Algoritmos Avançados
- **Merge Sort** — Melhor/Médio/Pior: $O(n \log n)$ | Espaço: $O(n)$
- **Quick Sort** — Melhor/Médio: $O(n \log n)$ | Pior: $O(n^2)$ | Espaço: $O(\log n)$ médio / $O(n)$ pior caso
- **Heap Sort** — Melhor/Médio/Pior: $O(n \log n)$ | Espaço: $O(1)$
- **Shell Sort** — Melhor: $O(n \log n)^*$ | Médio: $O(n^{1.5})^*$ | Pior: $O(n^2)^*$ | Espaço: $O(1)$

## 📂 Estrutura do Projeto
```
algometrics/
├── app/
│   ├── algorithm-analysis/
│   │   └── page.tsx
│   ├── authors/
│   │   └── page.tsx
│   ├── theoretical-curves/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── public/
│   └── images/
│
├── src/
│   ├── algoritms/
│   │   ├── types/
│   │   │   └── SortingContext.ts
│   │   ├── bubbleSort.ts
│   │   ├── cocktailSort.ts
│   │   ├── heapSort.ts
│   │   ├── insertionSort.ts
│   │   ├── mergeSort.ts
│   │   ├── quickSort.ts
│   │   ├── selectionSort.ts
│   │   └── shellSort.ts
|   |
│   ├── analysis/
│   │   ├── analysisRunner.ts
│   │   ├── benchmark.ts
│   │   ├── theoreticalCurves.ts
│   │   └── types.ts
|   |
│   ├── components/
│   │   ├── algorithm-analysis/
│   │   │   ├── algorithmAnalysis.config.ts
│   │   │   ├── AlgorithmAnalysisView.tsx
│   │   │   ├── AlgorithmSelector.tsx
│   │   │   ├── AnalysisControls.tsx
│   │   │   ├── ComparativeEffortChart.tsx
│   │   │   └── IndividualAlgorithmCard.tsx
│   │   ├── authors/
│   │   │   └── AuthorCard.tsx
│   │   ├── comparison-mode/
│   │   │   ├── ComparisonModeView.tsx
│   │   │   └── ComparisonSummary.tsx
│   │   ├── single-mode/
│   │   │   └── SingleModeView.tsx
│   │   ├── theoretical-curves/
│   │   │   ├── ComplexitySelector.tsx
│   │   │   ├── TheoreticalChart.tsx
│   │   │   ├── TheoreticalChartPanel.tsx
│   │   │   ├── TheoreticalControls.tsx
│   │   │   ├── theoreticalCurves.config.ts
│   │   │   └── TheoreticalCurvesView.tsx
│   │   ├── AlgoMetricsLogo.tsx
│   │   ├── AlgorithmInfo.tsx
│   │   ├── AnalysisHeader.tsx
│   │   ├── BackToHomeButton.tsx
│   │   ├── Button.tsx
│   │   ├── ComparisonPanel.tsx
│   │   ├── ComparisonStats.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── MetricsCard.tsx
│   │   ├── SortingVisualizer.tsx
│   │   └── WelcomeTutorial.tsx
│   │
│   ├── data/
│   │   ├── algorithmExplanations.ts
│   │   └── tutorialSteps.ts
|   |
│   ├── hooks
│   │   ├── sortingConfig.ts
│   │   ├── useSorting.ts
│   │   ├── useSortingArray.ts
│   │   ├── useSortingTimer.ts
│   │   └── useWelcomeTutorial.ts
|   |
│   ├── mocks/
│   │   └── authors.ts
|   |
│   └── utils
|       ├── comparisonMetrics.ts
│       └── executarAlgoritmo.ts
│
├── .dockerignore
├── docker-compose.yml
├── Dockerfile
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
└── README.md
```

## 💻 Como Rodar o Projeto (Getting Started)

### **Pré-requisitos:**
- Node.js e npm (para execução local)
- Docker e Docker Compose (para execução via container)

### Opção 1: Executando Localmente
1. Clone o repositório:
   ```bash
   git clone https://github.com/Gabb83/algometrics.git
    ```
2. Navegue até o diretório do projeto:
    ```bash
    cd algometrics
    ```
3. Instale as dependências (certifique-se de ter o Node.js instalado):
    ```bash
    npm install
    ```
4. Inicie o servidor de desenvolvimento:
    ```bash
    npm run dev
    ```
5. Abra o navegador e acesse  para ver o aplicativo em ação.
    ```
    http://localhost:3000
    ```
### Opção 2: Executando via Docker
1. Certifique-se de ter o Docker e o Docker Compose instalados.
2. Clone o repositório:
   ```bash
   git clone https://github.com/Gabb83/algometrics.git
    ```
3. Navegue até o diretório do projeto:
    ```bash
    cd algometrics
    ```
4. Construa a imagem Docker:
    ```bash
    docker-compose up --build
    ```
5. Abra o navegador e acesse  para ver o aplicativo em ação.
    ```
    http://localhost:3000
    ```