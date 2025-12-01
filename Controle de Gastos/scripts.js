/*
    1. Pegar o valor informado;
    2. Pegar a categoria informada;
    3. Evitar números negativos;
    4. Atualizar o valor conforme "adicionar";
        4.1 Criar variáveis para adicionar e armazenar os valores de cada categoria;
    5. Atualizar interface;
    6. Limpar campos.
*/
alert("Bem-vindos ao Controle de Gastos! Por favor, nos avalie no Github :)")

const matrizGastos = [
    ["alimentação", 0],
    ["transporte", 0],
    ["lazer", 0],
    ["outros", 0],
    ["total", 0],
]
/*
    Funções úteis
*/
const obterElemento = (id) => document.getElementById (id);
const valorNegativo = (valor) => valor < 0;
const somaValor = (total, valor) => total + valor;
const limparCampos = () => obterElemento("valor").value = " ";
const casaVirgula = (valor) => valor.toFixed(2).replace(".", ",");

/*
    Obter valores e categorias informados no formulário
*/
const obterValorInformado = () => parseFloat(obterElemento("valor").value);
const obterCategoriaInformada = () => obterElemento("categoria").value;

/*
    Obter categorias da matriz
*/
const obterCategoria = (matriz, nomeCategoria) => matriz.find((item) => item[0] === nomeCategoria);

/*
    Atualizar valores
*/
const atualizarValorCategoria = (categoria, valor) => categoria[1] = somaValor(categoria[1], valor);

/*
    Atualizar interface
*/
const atualizarInterface = () => {
   
    matrizGastos.forEach(([nome, valor]) =>{
    const elemento = obterElemento(nome);
    elemento.textContent = `${nome}: R$ ${formataMoeda(valor)}`
    })
     
}

/*
    Funções
*/

function adicionarGasto() {

const valorInformado = obterValorInformado();
const categoriaInformada = obterCategoriaInformada();

if(valorNegativo(valorInformado)){
    alert("Valor Inválido!");
    return;
}

const categoria = obterCategoria(matrizGastos, categoriaInformada);
const total = obterCategoria(matrizGastos, "total");

atualizarValorCategoria(categoria, valorInformado);
atualizarValorCategoria(total, valorInformado);
atualizarInterface();
limparCampos();

}