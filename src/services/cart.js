import db from "../db.js";

const findItemIdByNameStmt = db.prepare(`
  SELECT id FROM items WHERE name = ?
`);

const findCartItemStmt = db.prepare(`
  SELECT id, quantity FROM cart_items WHERE item_id = ?
`);

const insertCartItemStmt = db.prepare(`
  INSERT INTO cart_items (item_id, quantity) VALUES (?, ?)
`);

const updateCartItemQtyStmt = db.prepare(`
  UPDATE cart_items SET quantity = ? WHERE id = ?
`);

const deleteCartItemByIdStmt = db.prepare(`
  DELETE FROM cart_items WHERE id = ?
`);

const deleteCartItemsByItemIdStmt = db.prepare(`
  DELETE FROM cart_items WHERE item_id = ?
`);

const selectCartStmt = db.prepare(`
  SELECT ci.id AS cart_id, ci.quantity AS cart_quantity,
         i.id AS item_id, i.name, i.price
  FROM cart_items ci
  JOIN items i ON i.id = ci.item_id
  ORDER BY ci.id
`);

export async function addItem(cart, item) {
  const existing = findCartItemStmt.get(item.id);

  if (existing) {
    updateCartItemQtyStmt.run(existing.quantity + item.quantity, existing.id);
  } else {
    insertCartItemStmt.run(item.id, item.quantity);
  }

  cart.push(item);
  console.log(`🛒 ${item.name} adicionado ao carrinho!`);
}

export async function removeItem(cart, item) {
  const existing = findCartItemStmt.get(item.id);

  if (!existing) {
    console.log(`⚠️  ${item.name} não está no carrinho.`);
    return;
  }

  if (existing.quantity <= 1) {
    deleteCartItemByIdStmt.run(existing.id);
  } else {
    updateCartItemQtyStmt.run(existing.quantity - 1, existing.id);
  }

  const indexInMemory = cart.findIndex((i) => i.name === item.name);
  if (indexInMemory !== -1) cart.splice(indexInMemory, 1);

  console.log(`➖ Uma unidade de ${item.name} removida do carrinho.`);
}

export async function deleteItem(cart, itemName) {
  const itemRow = findItemIdByNameStmt.get(itemName);

  if (itemRow) {
    deleteCartItemsByItemIdStmt.run(itemRow.id);
  }

  for (let i = cart.length - 1; i >= 0; i--) {
    if (cart[i].name === itemName) cart.splice(i, 1);
  }

  console.log(`🗑️  ${itemName} removido completamente do carrinho.`);
}

export async function displaycart(cart) {
  const rows = selectCartStmt.all();

  console.log("\n🛍️  Seu carrinho (dados vindos do banco SQLite):");
  if (rows.length === 0) {
    console.log("  (vazio)");
  } else {
    for (const row of rows) {
      console.log(
        `  - ${row.name} | qtd: ${row.cart_quantity} | preço unit: R$ ${row.price.toFixed(2)}`
      );
    }
  }
}

export async function calculateTotal(cart) {
  const rows = selectCartStmt.all();
  const total = rows.reduce(
    (sum, row) => sum + row.price * row.cart_quantity,
    0
  );

  console.log(`\n💰 Total do carrinho: R$ ${total.toFixed(2)}`);
  return total;
}