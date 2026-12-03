"use client";

import { FormEvent, useState } from "react";

type Status = "received" | "confirmed" | "packing" | "out_for_delivery" | "delivered" | "cancelled";
type Order = {
  id: number; code: string; customerName: string; phone: string; address: string;
  subtotal: number; deliveryFee: number; total: number; paymentMethod: string;
  status: Status; createdAt: string;
  items: Array<{ name: string; unit: string; quantity: number; unitPrice: number; lineTotal: number }>;
};
const labels: Record<Status, string> = {
  received: "New order", confirmed: "Confirmed", packing: "Packing",
  out_for_delivery: "Out for delivery", delivered: "Delivered", cancelled: "Cancelled",
};
const nextAction: Partial<Record<Status, { status: Status; label: string }>> = {
  received: { status: "confirmed", label: "Confirm order" },
  confirmed: { status: "packing", label: "Start packing" },
  packing: { status: "out_for_delivery", label: "Send for delivery" },
  out_for_delivery: { status: "delivered", label: "Mark delivered" },
};
const money = (value: number) => `₹${value.toLocaleString("en-IN")}`;

export default function AdminOrders() {
  const [key, setKey] = useState("");
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [busyCode, setBusyCode] = useState("");
  const [connected, setConnected] = useState(false);

  async function loadOrders(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/admin/orders", { headers: { "x-admin-key": key }, cache: "no-store" });
      const data = await response.json() as { orders?: Order[]; error?: string };
      if (!response.ok) throw new Error(data.error || "Could not load orders.");
      setOrders(data.orders || []);
      setConnected(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not connect to the order service.");
      setConnected(false);
    } finally { setLoading(false); }
  }

  async function changeStatus(code: string, status: Status) {
    setBusyCode(code);
    setError("");
    try {
      const response = await fetch("/api/admin/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json", "x-admin-key": key },
        body: JSON.stringify({ code, status }),
      });
      const data = await response.json() as { order?: Order; error?: string };
      if (!response.ok || !data.order) throw new Error(data.error || "Could not update this order.");
      setOrders(current => current.map(order => order.code === code ? data.order! : order));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not update this order.");
    } finally { setBusyCode(""); }
  }

  return <main className="admin-page">
    <header className="admin-header"><a className="admin-brand" href="/">dash<span>basket</span></a><a href="/">← Back to shop</a></header>
    <section className="admin-intro"><span className="eyebrow">DASHBASKET STORE TOOLS</span><h1>Order desk<span>.</span></h1><p>Review new baskets and move each order through picking and delivery.</p></section>
    <form className="admin-access" onSubmit={loadOrders}>
      <label htmlFor="admin-key">Store admin key</label>
      <input id="admin-key" type="password" autoComplete="current-password" value={key} onChange={event => setKey(event.target.value)} placeholder="Set ADMIN_API_KEY in your deployment" required/>
      <button type="submit" disabled={loading || !key}>{loading ? "Connecting…" : connected ? "Refresh orders" : "Open order desk"}</button>
      {connected && <button className="admin-logout" type="button" onClick={() => { setKey(""); setOrders([]); setConnected(false); }}>Log out</button>}
    </form>
    {error && <p className="admin-error" role="alert">{error}</p>}
    {connected && <section className="admin-orders"><div className="admin-list-heading"><h2>Orders</h2><span>{orders.length} recent</span></div>
      {orders.length === 0 ? <div className="admin-empty"><b>No orders yet</b><p>New customer checkouts will appear here.</p></div> : orders.map(order => <article className="admin-order" key={order.code}>
        <div className="admin-order-top"><div><span className="eyebrow">{order.code}</span><h3>{order.customerName}</h3><small>{new Date(order.createdAt).toLocaleString()}</small></div><span className={`admin-status status-${order.status}`}>{labels[order.status]}</span></div>
        <div className="admin-customer"><a href={`tel:${order.phone}`}>{order.phone}</a><span>{order.address}</span></div>
        <ul className="admin-items">{order.items.map((item, index) => <li key={`${order.code}-${index}`}><span>{item.quantity} × {item.name} <small>({item.unit})</small></span><b>{money(item.lineTotal)}</b></li>)}</ul>
        <div className="admin-order-bottom"><span>{order.paymentMethod === "cash_on_delivery" ? "Cash on delivery" : order.paymentMethod}</span><b>{money(order.total)}</b></div>
        <div className="admin-actions">{nextAction[order.status] && <button disabled={busyCode === order.code} onClick={() => changeStatus(order.code, nextAction[order.status]!.status)}>{busyCode === order.code ? "Saving…" : nextAction[order.status]!.label}</button>}{["received", "confirmed", "packing"].includes(order.status) && <button className="cancel-order" disabled={busyCode === order.code} onClick={() => changeStatus(order.code, "cancelled")}>Cancel &amp; restock</button>}</div>
      </article>)}
    </section>}
    <p className="admin-safety">Customer names, phone numbers, and delivery addresses are visible in this private store tool. Keep the admin key secret.</p>
  </main>;
}
