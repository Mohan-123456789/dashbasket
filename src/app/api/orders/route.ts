import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { getDatabase, getProductById } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type OrderRequest = {
  customer?: { name?: unknown; phone?: unknown; address?: unknown };
  items?: unknown;
};

function cleanText(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ").slice(0, maxLength) : "";
}

export async function POST(request: Request) {
  let body: OrderRequest;
  try {
    body = await request.json() as OrderRequest;
  } catch {
    return NextResponse.json({ error: "Please send a valid order." }, { status: 400 });
  }

  const name = cleanText(body.customer?.name, 80);
  const phone = cleanText(body.customer?.phone, 20);
  const address = cleanText(body.customer?.address, 400);
  const phoneDigits = phone.replace(/\D/g, "");
  if (name.length < 2 || phoneDigits.length < 10 || phoneDigits.length > 13 || address.length < 10) {
    return NextResponse.json({ error: "Enter your name, a valid phone number, and a complete delivery address." }, { status: 400 });
  }
  if (!Array.isArray(body.items) || body.items.length < 1 || body.items.length > 40) {
    return NextResponse.json({ error: "Your basket is empty or has too many different items." }, { status: 400 });
  }

  const quantities = new Map<number, number>();
  for (const rawItem of body.items) {
    if (!rawItem || typeof rawItem !== "object") return NextResponse.json({ error: "One basket item is invalid." }, { status: 400 });
    const item = rawItem as { productId?: unknown; quantity?: unknown };
    const id = Number(item.productId);
    const quantity = Number(item.quantity);
    if (!Number.isSafeInteger(id) || id < 1 || !Number.isSafeInteger(quantity) || quantity < 1 || quantity > 30) {
      return NextResponse.json({ error: "Basket quantities must be between 1 and 30." }, { status: 400 });
    }
    quantities.set(id, (quantities.get(id) || 0) + quantity);
  }

  try {
    const lines = [...quantities.entries()].map(([id, quantity]) => {
      const product = getProductById(id);
      if (!product) throw new Error("PRODUCT_NOT_FOUND");
      if (product.stock < quantity) throw new Error(`OUT_OF_STOCK:${product.name}`);
      return { product, quantity, lineTotal: product.price * quantity };
    });
    const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0);
    const deliveryFee = subtotal >= 199 ? 0 : 25;
    const total = subtotal + deliveryFee;
    const orderCode = `DB-${Date.now().toString(36).toUpperCase()}-${randomBytes(2).toString("hex").toUpperCase()}`;
    const db = getDatabase();

    db.exec("BEGIN IMMEDIATE");
    try {
      const orderResult = db.prepare(`INSERT INTO orders (order_code, customer_name, phone, address, subtotal, delivery_fee, total)
        VALUES (?, ?, ?, ?, ?, ?, ?)`)
        .run(orderCode, name, phone, address, subtotal, deliveryFee, total);
      const orderId = Number(orderResult.lastInsertRowid);
      const insertItem = db.prepare(`INSERT INTO order_items (order_id, product_id, product_name, unit, unit_price, quantity, line_total)
        VALUES (?, ?, ?, ?, ?, ?, ?)`);
      const decreaseStock = db.prepare("UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?");
      for (const line of lines) {
        insertItem.run(orderId, line.product.id, line.product.name, line.product.unit, line.product.price, line.quantity, line.lineTotal);
        const result = decreaseStock.run(line.quantity, line.product.id, line.quantity);
        if (Number(result.changes) !== 1) throw new Error(`OUT_OF_STOCK:${line.product.name}`);
      }
      db.exec("COMMIT");
    } catch (error) {
      db.exec("ROLLBACK");
      throw error;
    }

    return NextResponse.json({ order: { code: orderCode, subtotal, deliveryFee, total, status: "received" } }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "PRODUCT_NOT_FOUND") return NextResponse.json({ error: "An item in your basket is no longer available. Refresh and try again." }, { status: 409 });
    if (error instanceof Error && error.message.startsWith("OUT_OF_STOCK:")) return NextResponse.json({ error: `${error.message.slice(13)} has only limited stock. Please update your basket.` }, { status: 409 });
    console.error("Order API error", error);
    return NextResponse.json({ error: "We could not place your order. Please try again." }, { status: 500 });
  }
}
