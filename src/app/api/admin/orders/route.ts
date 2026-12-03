import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { getAdminOrders, orderStatuses, updateOrderStatus } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function authorized(request: Request) {
  const expected = process.env.ADMIN_API_KEY;
  const supplied = request.headers.get("x-admin-key") || "";
  if (!expected || !supplied) return false;
  const expectedBytes = Buffer.from(expected);
  const suppliedBytes = Buffer.from(supplied);
  return expectedBytes.length === suppliedBytes.length && timingSafeEqual(expectedBytes, suppliedBytes);
}

export async function GET(request: Request) {
  if (!process.env.ADMIN_API_KEY) return NextResponse.json({ error: "The order dashboard is not configured." }, { status: 503 });
  if (!authorized(request)) return NextResponse.json({ error: "Enter the store admin key to view orders." }, { status: 401 });
  try {
    return NextResponse.json({ orders: await getAdminOrders() }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Admin orders error", error);
    return NextResponse.json({ error: "Orders could not be loaded." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  if (!process.env.ADMIN_API_KEY) return NextResponse.json({ error: "The order dashboard is not configured." }, { status: 503 });
  if (!authorized(request)) return NextResponse.json({ error: "Enter the store admin key to update orders." }, { status: 401 });
  try {
    const body = await request.json() as { code?: unknown; status?: unknown };
    const code = typeof body.code === "string" ? body.code.trim().slice(0, 40) : "";
    const status = typeof body.status === "string" ? body.status : "";
    if (!code || !orderStatuses.includes(status as typeof orderStatuses[number])) {
      return NextResponse.json({ error: "Choose a valid order and status." }, { status: 400 });
    }
    const order = await updateOrderStatus(code, status as typeof orderStatuses[number]);
    return NextResponse.json({ order });
  } catch (error) {
    if (error instanceof Error && error.message === "ORDER_NOT_FOUND") return NextResponse.json({ error: "Order not found." }, { status: 404 });
    if (error instanceof Error && error.message === "INVALID_STATUS_TRANSITION") return NextResponse.json({ error: "That order status change is not allowed." }, { status: 409 });
    console.error("Admin order update error", error);
    return NextResponse.json({ error: "Order status could not be updated." }, { status: 500 });
  }
}
