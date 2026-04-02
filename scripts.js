const list = document.querySelector('ul');
const buttonShowAll = document.querySelector('.show-all');
const buttonMapAll = document.querySelector('.map-all');
const buttonSumAll = document.querySelector('.sum-all');
const buttonFilterAll = document.querySelector('.filter-all');
let myLi = '';

function formatCurrency(value) {
    const newValue =  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
    return newValue;
}

function showAll(productsArray) {
    myLi = '';// Limpando a variável para evitar que os itens sejam duplicados

    productsArray.forEach(product => {
        myLi += `<li>
         <img src="${product.src}">
        <p> ${product.name} </p>
         <p class="item-price">  ${formatCurrency(product.price)}</p>
     </li>`

    })
    list.innerHTML = myLi
}
function mapAll() {
    const mappedProducts = menuOptions.map(product => ({
        ...product, // Spread operator para copiar as propriedades do produto original
        price: (product.price * 0.9) // Modificando a propriedade price para incluir o símbolo de moeda
    }));
    showAll(mappedProducts) // Chamando a função showAll para exibir os produtos mapeados
}
function sumAll() {
    
    const totalPrice = menuOptions.reduce((accumulator, product) => accumulator + product.price, 0);
    list.innerHTML = `<li>
        <p>O preço total de todos os produtos é:  ${formatCurrency(totalPrice)}</p>
    </li>`
}
function filterAll() {
    const filteredProducts = menuOptions.filter(product => product.vegan); // Filtrando os produtos veganos do array menuOptions    
    showAll(filteredProducts) // Chamando a função showAll para exibir os produtos filtrados
}

buttonShowAll.addEventListener('click',() => showAll(menuOptions))
buttonMapAll.addEventListener('click', mapAll)
buttonSumAll.addEventListener('click', sumAll)
buttonFilterAll.addEventListener('click', filterAll)



