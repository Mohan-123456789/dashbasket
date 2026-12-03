import { NextResponse } from "next/server";
import { getProducts } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category")?.trim();
  const query = searchParams.get("q")?.trim().slice(0, 80);
  try {
    return NextResponse.json({ products: await getProducts({ category, query }) }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Product API error", error);
    return NextResponse.json({ error: "Products could not be loaded." }, { status: 500 });
  }
}
