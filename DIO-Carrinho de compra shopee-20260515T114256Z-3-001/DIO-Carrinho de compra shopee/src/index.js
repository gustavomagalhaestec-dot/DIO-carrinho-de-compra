import * as cartService from './services/cart.js';
import createItem from './services/item.js';

const mycart = [];

console.log("Welcome to your Shopee Cart!");

// criação dos itens
const item1 = await createItem("hotwheels ferrari", 20.99, 1);
const item2 = await createItem("hotwheels lamborghini", 39.99, 3);

// adicionando itens ao carrinho
await cartService.addItem(mycart, item1);
await cartService.addItem(mycart, item2);

// mostrando subtotal do item2
console.log("Subtotal item2:", item2.subtotal());

// calculando total do carrinho
const total = await cartService.calculateTotal(mycart);
console.log("Total do carrinho:", total);
