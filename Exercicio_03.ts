// Exercício 1.1: Inferência vs. Anotação Explícita


const nomeCompleto = "Ivo Reis";
let idadeFutura: number = 35;
const estudanteTS: boolean = true;

// Erro: nomeCompleto = 123

// Exercício 1.2: Tipos Especiais (void, null, undefined)


function logarTempo (mensagem: string): void {
    console.log(mensagem);
}

const valorNulo: null = null;
const naoDefinido: undefined = undefined;

// Exercício 1.3: Tuplos (Tuples)


type Coordenada2D = [number, number]; 

const pontoInicial: Coordenada2D = [10, 5];

// Erro: pontoInicial.push("teste"); 

// Exercício 2.1: Arrays Multidimensionais e Leitura

let matrizPontos2: number [][];

const matrizPontos: number [][] = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];  

console.log (matrizPontos [1]?.[2]);

// Exercício 2.2: Função com Arrays como Argumentos


function calcularMedia(numeros: number[]): number {
  const soma = numeros.reduce((total, n) => total + n, 0);
  return soma / numeros.length;
}

console.log(calcularMedia([10, 20, 30, 40, 50]));

// Exercício 2.3: Função com Parâmetros Opcionais


function configurarUtilizador(username: string, tema: string = 'claro'): string {
    return `Utilizador: ${username}, Tema: ${tema}`;
}

// Exercício 3.1: Union Types e narrowing


function mostrarTamanho(item: string | number[]): number {
  if (typeof item === "string") {
  return item.length;
  }
  return item.length;
}

const testeString = mostrarTamanho("TypeScript");
console.log(testeString);

const testeArray = mostrarTamanho([1, 2, 3, 4]);
console.log(testeArray); 

// Exercício 3.2: Literal Types


type Acao = "salvar" | "carregar" | "apagar";

function executarAcao(acao: Acao): void {
  console.log(`Ação a executar: ${acao}`);
}

executarAcao("salvar");
executarAcao("carregar");
executarAcao("apagar");

// Exercício 3.3: Interface com Propriedades de Função


interface ServicoLog {
  escrever: (mensagem: string) => void;
}

const consoleLogger: ServicoLog = {
  escrever: (mensagem: string): void => {
    console.log(mensagem);
  }
};

consoleLogger.escrever("Isto é uma mensagem de log.");

// Exercício 4.1: Type Aliases para Objetos Anónimos


type DetalhesContacto = {
  telefone: string;
  email: string;
};

const meuContacto: DetalhesContacto = {
  telefone: "912345678",
  email: "exemplo@email.com"
};

console.log(meuContacto);

// Exercício 4.2: Interfaces para Funções (Call Signatures)


interface Formatador {  
  (valor: number): string;  
}

const formatarEuro: Formatador = (num) => {
  return num.toFixed(2).replace(".", ",") + " €";
};

console.log(formatarEuro(100));   

// Exercício 4.3: Extensão de Interfaces (Herança Básica)


interface ItemBase {
  id: number;
}

interface Documento extends ItemBase {
  titulo: string;
  dataCriacao: Date; 
}

const relatorioMensal: Documento = {
  id: 1,
  titulo: "Relatório Mensal - Janeiro",
  dataCriacao: new Date()
};

console.log(relatorioMensal);

// Exercício 4.4: Type vs Interface (Revisão)


type IDdoSistema = number | string;

interface Pedido {
  data: string;
  status: "pendente" | "enviado";
}

const pedido1: Pedido = {
  data: "2030-01-10",
  status: "pendente"
};

const idPedido: IDdoSistema = 12345; 

console.log(pedido1, idPedido);