import db from "../db.js";

// Cria o item na tabela `items` (ou atualiza se já existir um com o mesmo nome)
const upsertItemStmt = db.prepare(`
  INSERT INTO items (name, price, quantity)
  VALUES (?, ?, ?)
  ON CONFLICT(name) DO UPDATE SET
    price = excluded.price,
    quantity = excluded.quantity
  RETURNING id, name, price, quantity
`);

export default async function createItem(name, price, quantity) {
  const row = upsertItemStmt.get(name, price, quantity);

  return {
    id: row.id,
    name: row.name,
    price: row.price,
    quantity: row.quantity,
  };
}