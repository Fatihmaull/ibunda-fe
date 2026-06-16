import { json } from "@remix-run/node";
import type { ActionFunctionArgs, MetaFunction } from "@remix-run/node";
import { useActionData } from "@remix-run/react";

import { SiteShell } from "~/components/layout/site-shell";
import { CheckoutView } from "~/components/checkout/checkout-view";

export const meta: MetaFunction = () => [
  { title: "Checkout — Ibunda.id" },
  { name: "description", content: "Selesaikan pemesanan sesi konselingmu." },
];

export interface CheckoutSuccess {
  ok: true;
  reference: string;
  psychologistName: string;
  day: string;
  time: string;
}

export async function action({ request }: ActionFunctionArgs) {
  const form = await request.formData();
  const psychologistName = String(form.get("psychologistName") ?? "");
  const day = String(form.get("day") ?? "");
  const time = String(form.get("time") ?? "");
  const paymentMethod = String(form.get("paymentMethod") ?? "");

  if (!psychologistName || !day || !time) {
    return json(
      { ok: false as const, error: "Data pemesanan belum lengkap." },
      { status: 400 },
    );
  }
  if (!paymentMethod) {
    return json(
      { ok: false as const, error: "Pilih metode pembayaran terlebih dahulu." },
      { status: 400 },
    );
  }

  const reference =
    "IBD-" + Math.random().toString(36).slice(2, 8).toUpperCase();

  return json<CheckoutSuccess>({
    ok: true,
    reference,
    psychologistName,
    day,
    time,
  });
}

export default function Checkout() {
  const actionData = useActionData<typeof action>();
  return (
    <SiteShell>
      <CheckoutView
        success={actionData && actionData.ok ? actionData : null}
        error={actionData && !actionData.ok ? actionData.error : null}
      />
    </SiteShell>
  );
}
