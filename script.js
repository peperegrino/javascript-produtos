// const nums = document.getElementById("lista-de-numeros");

// const numeros =["1 ", "2", " 3"];

// const numero1 = numeros[0];
// const numero2 = numeros[1];
// const numero3 = numeros[2];

// nums.innerHTML = `;
// <h2>mostre os elementos da lista</h2>;
// <p>primeiro numero:  ${numero1}</p>;
// <p>segundo numero: ${numero2}</p>;
// <p>terceiro numero: ${numero3}</p>;
// `

const prods = document.getElementById("produtos-mercado");

const lista = ["cafe", "leite", "sucrilhos", "agua"]

const compras = lista[0]
const compras1 = lista[1]
const compras2 = lista[2]
const compras3 = lista[3]
prods.innerHTML = `
<h2> mostre a lista do mercadinho </h2> 
<P>${compras}</p> 
<p>${compras1}</p>
<p>${compras2}</p>
<p>${compras3}</p>    
`
if(lista.hasOwnProperty(key)) {
  const produto = lista[key]

  const produtoDiv =document.createElement('div');
  produtoDiv.classList

  const nomeH3 =  document.createElement('h3')

  nomeH3.textContent = prods.nome

  const precoP = document.createElement('p')

  precoP.textContent = prods.preço

  disponibilidadeP = document.createElement('p')
  
  disponibilidadeP.textContent = "disponibilidade"


 const disponibilidadeSpam = createElement('spam')

  disponibilidadeSpam.textContent = prods.disponivel : "DISPONIVEL" : "INDISPONIVEL"

  disponibilidadeSpam.classList.add(prods.disponibilidadeP)

}