
import type { Algoritmo } from "@/src/hooks/sortingConfig";

export const algorithmExplanations: Record<
  Algoritmo,
  {
    titulo: string;
    descricao: string;
    etapas: string[];
    conceito: string;
  }
> = {
  bubble: {
    titulo: "Bubble Sort",
    descricao:
      "Compara elementos vizinhos e troca suas posições quando estão fora de ordem. Esse processo se repete até que o vetor esteja ordenado.",
    etapas: [
      "Compara dois elementos vizinhos.",
      "Se o elemento da esquerda for maior, troca os dois de posição.",
      "Continua percorrendo o vetor, realizando novas comparações.",
      "Repete as passagens até finalizar a ordenação."
    ],
    conceito: "Ordenação por comparação e troca de elementos adjacentes."
  },

  selection: {
    titulo: "Selection Sort",
    descricao:
      "Procura o menor elemento da parte ainda não ordenada e o coloca na posição correta.",
    etapas: [
      "Considera o primeiro elemento como o menor.",
      "Percorre o restante do vetor procurando um valor menor.",
      "Troca o menor elemento encontrado com o primeiro da parte não ordenada.",
      "Repete o processo até ordenar o vetor."
    ],
    conceito: "Ordenação por seleção do menor elemento."
  },

  insertion: {
    titulo: "Insertion Sort",
    descricao:
      "Constrói o vetor ordenado gradualmente, inserindo cada elemento na posição correta entre os anteriores.",
    etapas: [
      "Começa pelo segundo elemento do vetor.",
      "Compara o elemento atual com os elementos anteriores.",
      "Desloca os elementos maiores uma posição para a direita.",
      "Insere o elemento atual na posição adequada."
    ],
    conceito: "Ordenação por inserção de elementos."
  },

  cocktail: {
    titulo: "Cocktail Sort",
    descricao:
      "É uma variação do Bubble Sort que percorre o vetor nos dois sentidos: da esquerda para a direita e depois da direita para a esquerda.",
    etapas: [
      "Percorre o vetor da esquerda para a direita, comparando vizinhos.",
      "Leva os maiores elementos para o final.",
      "Percorre o vetor no sentido contrário.",
      "Leva os menores elementos para o início e repete o processo."
    ],
    conceito: "Ordenação bidirecional por comparação e troca."
  },

  merge: {
    titulo: "Merge Sort",
    descricao:
      "Divide o vetor em partes menores, ordena essas partes e depois combina os resultados em um único vetor ordenado.",
    etapas: [
      "Divide o vetor em duas partes.",
      "Continua dividindo até chegar a partes com um único elemento.",
      "Compara e combina as partes em ordem crescente.",
      "Repete as combinações até reconstruir o vetor ordenado."
    ],
    conceito: "Estratégia de divisão e conquista."
  },

  quick: {
    titulo: "Quick Sort",
    descricao:
      "Escolhe um elemento chamado pivô e reorganiza o vetor colocando os menores à esquerda e os maiores à direita.",
    etapas: [
      "Escolhe o último elemento como pivô.",
      "Compara os demais elementos com o pivô.",
      "Posiciona os menores elementos à esquerda do pivô.",
      "Repete o processo nas partes à esquerda e à direita."
    ],
    conceito: "Divisão e conquista utilizando um pivô."
  },

  heap: {
    titulo: "Heap Sort",
    descricao:
      "Organiza os elementos em uma estrutura chamada Max-Heap, na qual o maior valor fica na raiz.",
    etapas: [
      "Constrói uma estrutura Max-Heap com os elementos.",
      "Coloca o maior elemento na última posição do vetor.",
      "Reduz o tamanho da estrutura considerada.",
      "Reorganiza a Heap e repete até ordenar todos os elementos."
    ],
    conceito: "Ordenação baseada em uma estrutura de árvore chamada Heap."
  },

  shell: {
    titulo: "Shell Sort",
    descricao:
      "Melhora o Insertion Sort comparando elementos que estão separados por determinadas distâncias, chamadas intervalos.",
    etapas: [
      "Define um intervalo inicial entre os elementos.",
      "Compara elementos separados por esse intervalo.",
      "Desloca os elementos para suas posições adequadas.",
      "Reduz o intervalo até chegar a 1 e finaliza a ordenação."
    ],
    conceito: "Ordenação por inserção com intervalos decrescentes."
  }
};
