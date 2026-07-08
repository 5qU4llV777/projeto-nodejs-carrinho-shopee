import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";

const rl = readline.createInterface({ input, output });

// Catálogo de produtos disponíveis para escolher
const catalog = [
  { name: "hotwheels ferrari", price: 20.99 },
  { name: "hotwheels lamborghini", price: 39.99 },
  { name: "hotwheels bugatti", price: 45.5 },
  { name: "hotwheels mustang", price: 18.75 },
];

const myCart = [];

function showCatalog() {
  console.log("\n📦 Catálogo disponível:");
  catalog.forEach((item, i) => {
    console.log(`  ${i + 1}. ${item.name} — R$ ${item.price.toFixed(2)}`);
  });
}

function showMenu() {
  console.log(`
===== 🛒 Shopee Cart =====
1. Ver catálogo
2. Adicionar item ao carrinho
3. Remover 1 unidade de um item
4. Remover item completamente
5. Ver carrinho
6. Ver total
0. Sair
===========================`);
}

async function chooseItemFromCatalog() {
  showCatalog();
  const answer = await rl.question("Digite o número do item: ");
  const index = parseInt(answer, 10) - 1;

  if (isNaN(index) || index < 0 || index >= catalog.length) {
    console.log("⚠️  Opção inválida.");
    return null;
  }

  return catalog[index];
}

async function handleAddItem() {
  const chosen = await chooseItemFromCatalog();
  if (!chosen) return;

  const qtyAnswer = await rl.question("Quantidade: ");
  const quantity = parseInt(qtyAnswer, 10);

  if (isNaN(quantity) || quantity <= 0) {
    console.log("⚠️  Quantidade inválida.");
    return;
  }

  const item = await createItem(chosen.name, chosen.price, quantity);
  await cartService.addItem(myCart, item);
}

async function handleRemoveOne() {
  if (myCart.length === 0) {
    console.log("⚠️  Carrinho vazio.");
    return;
  }

  console.log("\nItens no carrinho:");
  myCart.forEach((item, i) => console.log(`  ${i + 1}. ${item.name}`));

  const answer = await rl.question(
    "Qual item deseja remover uma unidade? (número): "
  );
  const index = parseInt(answer, 10) - 1;

  if (isNaN(index) || index < 0 || index >= myCart.length) {
    console.log("⚠️  Opção inválida.");
    return;
  }

  await cartService.removeItem(myCart, myCart[index]);
}

async function handleDeleteItem() {
  if (myCart.length === 0) {
    console.log("⚠️  Carrinho vazio.");
    return;
  }

  console.log("\nItens no carrinho:");
  myCart.forEach((item, i) => console.log(`  ${i + 1}. ${item.name}`));

  const answer = await rl.question(
    "Qual item deseja remover completamente? (número): "
  );
  const index = parseInt(answer, 10) - 1;

  if (isNaN(index) || index < 0 || index >= myCart.length) {
    console.log("⚠️  Opção inválida.");
    return;
  }

  await cartService.deleteItem(myCart, myCart[index].name);
}

async function main() {
  console.log("Welcome to the your Shopee Cart!");

  let running = true;
  while (running) {
    showMenu();
    const choice = await rl.question("Escolha uma opção: ");

    switch (choice.trim()) {
      case "1":
        showCatalog();
        break;
      case "2":
        await handleAddItem();
        break;
      case "3":
        await handleRemoveOne();
        break;
      case "4":
        await handleDeleteItem();
        break;
      case "5":
        await cartService.displaycart(myCart);
        break;
      case "6":
        await cartService.calculateTotal(myCart);
        break;
      case "0":
        running = false;
        break;
      default:
        console.log("⚠️  Opção inválida.");
    }
  }

  console.log("\nObrigado por usar o Shopee Cart! 👋");
  rl.close();
}

main();