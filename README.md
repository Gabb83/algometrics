# 📶 AlgoMetrics

O AlgoMetrics é um visualizador interativo desenvolvido em Next.js, TypeScript e Tailwind CSS que transforma a lógica abstrata de algoritmos de ordenação em animações gráficas em tempo real. Ele é projetado para ajudar estudantes e entusiastas de programação a entenderem melhor como os algoritmos de ordenação funcionam, proporcionando uma experiência visual imersiva.

A aplicação permite que estudantes e desenvolvedores controlem a velocidade da execução, embaralhem dados instantaneamente e analisem o comportamento visual de cada método. Ao integrar tabelas dinâmicas de complexidade Big O, ele serve como uma ferramenta educacional poderosa para compreender a eficiência de tempo e espaço de estruturas de dados.

## 📸 Screenshots
![Preview do AlgoMetrics](./public//images//dashboard-lightmode.png)
![Preview do AlgoMetrics](./public//images//dashboard-darkmode.png)
![Preview do AlgoMetrics](./public//images//dashboard-execucao.png)

## 🚀 Funcionalidades
- Visualização interativa de algoritmos de ordenação.
- Controle de velocidade de execução.
- Embaralhamento instantâneo de dados.
- Tabelas dinâmicas de complexidade Big O.
- Interface intuitiva e responsiva.

## 🛠️ Tecnologias Utilizadas
  - Next.js 
  - TypeScript
  - Tailwind CSS
  - React


## 📚 Algoritmos de Ordenação & Complexidade Big O
🔹 Algoritmos Simples
- Bubble Sort - Complexidade de Tempo (Pior/Médio Caso): $O(n^2)$
- Selection Sort - Complexidade de Tempo (Pior/Médio Caso): $O(n^2)$
- Insertion Sort - Complexidade de Tempo (Pior/Médio Caso): $O(n^2)$
- Cocktail Sort (Bubble Sort Bidirecional) - Complexidade de Tempo (Pior/Médio Caso): $O(n^2)$

<br>

🔸 Algoritmos Avançados
- Merge Sort - Complexidade de Tempo (Todos os Casos): $O(n \log n)$ | Espaço: $O(n)$
- Quick Sort - Complexidade de Tempo (Médio Caso): $O(n \log n)$ | Pior Caso: $O(n^2)$ | Espaço: $O(\log n)$ médio e $O(n)$ no pior caso
- Heap Sort - Complexidade de Tempo (Todos os Casos): $O(n \log n)$ | Espaço: $O(1)$
- Shell Sort - Complexidade de Tempo (Pior Caso): $O(n^2)$ | Espaço: $O(1)$

## 📂 Estrutura do Projeto
```
├── app
│   ├── theoretical-curves
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── public
│   └── images
│
├── src
│   ├── algoritms
│   │   ├── types
│   │   │   └── SortingContext.ts
│   │   ├── bubbleSort.ts
│   │   ├── cocktailSort.ts
│   │   ├── heapSort.ts
│   │   ├── insertionSort.ts
│   │   ├── mergeSort.ts
│   │   ├── quickSort.ts
│   │   ├── selectionSort.ts
│   │   └── shellSort.ts
│   │
│   ├── analysis
│   │   ├── analysisRunner.ts
│   │   ├── benchmark.ts
│   │   ├── theoreticalCurves.ts
│   │   └── types.ts
│   │
│   ├── components
│   │   ├── comparison-mode
│   │   │   └── ComparisonModeView.tsx
│   │   ├── single-mode
│   │   │   └── SingleModeView.tsx
│   │   ├── theoretical-curves
│   │   │   ├── ComplexitySelector.tsx
│   │   │   ├── TheoreticalChart.tsx
│   │   │   ├── TheoreticalChartPanel.tsx
│   │   │   ├── TheoreticalControls.tsx
│   │   │   ├── TheoreticalCurvesView.tsx
│   │   │   └── theoreticalCurves.config.ts
│   │   ├── Button.tsx
│   │   ├── ComparisonPanel.tsx
│   │   ├── ComparisonStats.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── MetricsCard.tsx
│   │   └── SortingVisualizer.tsx
│   │
│   ├── hooks
│   │   ├── sortingConfig.ts
│   │   ├── useSorting.ts
│   │   ├── useSortingArray.ts
│   │   └── useSortingTimer.ts
│   │
│   └── utils
│       └── executarAlgoritmo.ts
│
├── .dockerignore
├── .gitignore
├── docker-compose.yml
├── Dockerfile
├── package.json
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