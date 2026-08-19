const list = document.querySelector("ul");
const buttonShowAll = document.querySelector(".show-all");
const buttonMapAll = document.querySelector(".map-all");
const buttonSumAll = document.querySelector(".sum-all");
const buttonShowVegan = document.querySelector(".show-vegan");

function formatCurrency(value) {
  const newValue = value.toLocaleString("pt-br", {
    style: "currency",
    currency: "BRL",
  });
  return newValue
}

function showAll(productsArray) {
  let myLi = "";
  productsArray.forEach((product) => {
    myLi += `
        <li>
            <img src=${product.src} />
            <p>${product.name}</p>
            <p class="item-price">R$ ${formatCurrency(product.price)}</p>
          </li>
    `;
    list.innerHTML = myLi;
  });
}

function giveDiscount() {
  const newPrices = menuOptions.map((product) => ({
    ...product, //Spread Operator - Vai espamar todos os elementos do array na tela
    price: product.price * 0.9,
  }));

  showAll(newPrices);
}

function sumAllItems() {
  const totalValue = menuOptions.reduce((acc, curr) => acc + curr.price, 0);

  list.innerHTML = `
        <li>
            <p>O valor total dos itens é R$ ${formatCurrency(totalValue)}</p>
        </li>
    `;
}

function showVeganItems() {
  const veganItems = menuOptions.filter((product) => product.vegan);

  showAll(veganItems);
}

buttonShowAll.addEventListener("click", () => showAll(menuOptions));
buttonMapAll.addEventListener("click", giveDiscount);
buttonSumAll.addEventListener("click", sumAllItems);
buttonShowVegan.addEventListener("click", showVeganItems);
