import * as cartService from './services/cart.js';
import createItem from './services/item.js';


const myCart = [];
const wishList = [];

console.log("Welcome to your shopping cart!");

// criando um item da loja
const item1 = await createItem("Stanley Cup", 119.90, 2);
const item2 = await createItem("Purse", 39.99, 4);
const item3 = await createItem("Black Shoe", 89.90, 2);
const item4 = await createItem("Silk Tie", 45.90, 3);

// adiconando um item ao carrinho de compras
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);
await cartService.addItem(myCart, item3);

// adicionando um item à minha lista de desejos
await cartService.addItem(wishList, item4);

// removendo uma unidade do item adicionado
await cartService.removeItem(myCart, item2);
await cartService.removeItem(myCart, item2);

// mostrando os itens do carrinho
await cartService.displayCart(myCart);

// deletando todo o item do carrinho
// await cartService.deleteItem(myCart, item2.name)

// calculando o total do carrinho
cartService.calculateTotal(myCart);