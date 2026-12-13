"use client";

import { Suspense, useSyncExternalStore } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

const subscribe = () => () => {};
const format = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

function Receipt() {
  const id = useSearchParams().get("id");
  const raw = useSyncExternalStore(subscribe, () => {
    try { return id ? localStorage.getItem(`demo-receipt:${id}`) : null; }
    catch { return null; }
  }, () => null);
  let receipt;
  try { receipt = JSON.parse(raw ?? "null"); } catch { receipt = null; }
  if (!receipt || !Array.isArray(receipt.lines) ||
      ![receipt.subtotal, receipt.shipping, receipt.tax, receipt.total].every(Number.isFinite) ||
      !receipt.lines.every((line: Line) => line && typeof line.name === "string" &&
        Number.isInteger(line.quantity) && Number.isFinite(line.amount))) {
    return <p>No saved demo receipt was found on this device.</p>;
  }
  return <>
    <h1 className="text-2xl font-medium">Demo receipt</h1>
    <p>Reference: {id}</p>
    <ul>{receipt.lines.map((line: Line, index: number) =>
      <li key={index}>{line.quantity} × {line.name} · {format(line.amount)}</li>
    )}</ul>
    <p>Subtotal {format(receipt.subtotal)} · Sample shipping {format(receipt.shipping)} · Estimated tax {format(receipt.tax)}</p>
    <p className="font-medium">Demo total {format(receipt.total)}</p>
    <p>No payment or shipment was created.</p>
  </>;
}
type Line = { name: string; quantity: number; amount: number };

export default function ConfirmationPage() {
  return <main className="container mx-auto pt-32 pb-16 px-4 space-y-5">
    <Suspense fallback={<p>Loading receipt…</p>}><Receipt /></Suspense>
    <Link href="/shop" className="btn-primary">Continue shopping</Link>
  </main>;
}
