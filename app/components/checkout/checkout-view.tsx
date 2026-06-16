import { Form, Link, useNavigation } from "@remix-run/react";
import { useEffect, useMemo, useState } from "react";

import { Container } from "~/components/layout/container";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Card, CardBody } from "~/components/ui/card";
import { Input } from "~/components/ui/input";
import {
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  TagIcon,
  VideoIcon,
} from "~/components/ui/icons";
import { Skeleton } from "~/components/ui/skeleton";
import { useBooking } from "~/context/booking-context";
import type { CheckoutSuccess } from "~/routes/checkout";
import { cn, formatIDR } from "~/lib/utils";

const ADMIN_FEE = 5000;
const VOUCHERS: Record<string, number> = { IBUNDA10: 0.1, PEJUANG15: 0.15 };

const PAYMENT_METHODS = [
  { id: "va-bca", group: "Virtual Account", name: "BCA Virtual Account" },
  { id: "va-mandiri", group: "Virtual Account", name: "Mandiri Virtual Account" },
  { id: "gopay", group: "E-Wallet", name: "GoPay" },
  { id: "ovo", group: "E-Wallet", name: "OVO" },
  { id: "dana", group: "E-Wallet", name: "DANA" },
  { id: "qris", group: "Lainnya", name: "QRIS" },
];

export function CheckoutView({
  success,
  error,
}: {
  success: CheckoutSuccess | null;
  error: string | null;
}) {
  const { selection, clearSelection } = useBooking();
  const navigation = useNavigation();
  const [mounted, setMounted] = useState(false);

  const [paymentMethod, setPaymentMethod] = useState("va-bca");
  const [voucherInput, setVoucherInput] = useState("");
  const [appliedVoucher, setAppliedVoucher] = useState<string | null>(null);
  const [voucherError, setVoucherError] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Clear the persisted selection once the booking is confirmed.
  useEffect(() => {
    if (success) clearSelection();
  }, [success, clearSelection]);

  const discountRate = appliedVoucher ? VOUCHERS[appliedVoucher] : 0;
  const subtotal = selection?.pricePerSession ?? 0;
  const discount = Math.round(subtotal * discountRate);
  const total = useMemo(
    () => Math.max(0, subtotal - discount + ADMIN_FEE),
    [subtotal, discount],
  );

  const isSubmitting = navigation.state === "submitting";

  function applyVoucher() {
    const code = voucherInput.trim().toUpperCase();
    if (!code) return;
    if (VOUCHERS[code]) {
      setAppliedVoucher(code);
      setVoucherError(null);
    } else {
      setAppliedVoucher(null);
      setVoucherError("Kode voucher tidak valid.");
    }
  }

  if (success) {
    return <ConfirmationScreen success={success} />;
  }

  if (!mounted) {
    return (
      <Container className="py-10">
        <Skeleton className="h-9 w-48" />
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
          <Skeleton className="h-96 rounded-2xl" />
          <Skeleton className="h-72 rounded-2xl" />
        </div>
      </Container>
    );
  }

  if (!selection) {
    return <NoSelection />;
  }

  return (
    <Container className="py-8 pb-28 lg:pb-12">
      <h1 className="text-3xl font-extrabold tracking-tight">Checkout</h1>
      <p className="mt-2 text-muted-foreground">
        Tinggal selangkah lagi menuju sesi konselingmu.
      </p>

      {error ? (
        <div
          role="alert"
          className="mt-6 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          {error}
        </div>
      ) : null}

      <Form method="post" className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        {/* Hidden fields carry the client selection into the server action */}
        <input type="hidden" name="psychologistName" value={selection.psychologistName} />
        <input type="hidden" name="day" value={selection.day} />
        <input type="hidden" name="time" value={selection.time} />
        <input type="hidden" name="sessionType" value={selection.sessionType} />
        <input type="hidden" name="paymentMethod" value={paymentMethod} />
        <input type="hidden" name="total" value={total} />

        <div className="space-y-6">
          {/* Psychologist + appointment summary */}
          <Card>
            <CardBody>
              <h2 className="text-lg font-bold">Ringkasan Janji Temu</h2>
              <div className="mt-4 flex items-center gap-4">
                <img
                  src={selection.psychologistAvatar}
                  alt={`Foto ${selection.psychologistName}`}
                  width={64}
                  height={64}
                  className="h-16 w-16 rounded-2xl border border-border bg-muted object-cover"
                />
                <div>
                  <Badge variant="accent">{selection.psychologistTitle}</Badge>
                  <p className="mt-1 font-bold">{selection.psychologistName}</p>
                </div>
              </div>

              <dl className="mt-5 grid gap-3 sm:grid-cols-3">
                <SummaryItem
                  icon={<VideoIcon className="h-4 w-4" />}
                  label="Jenis Sesi"
                  value={
                    selection.sessionType === "online"
                      ? "Online"
                      : "Tatap Muka"
                  }
                />
                <SummaryItem
                  icon={<CalendarIcon className="h-4 w-4" />}
                  label="Jadwal"
                  value={selection.day}
                />
                <SummaryItem
                  icon={<ClockIcon className="h-4 w-4" />}
                  label="Waktu"
                  value={`${selection.time} WIB`}
                />
              </dl>
              <p className="mt-4 text-sm text-muted-foreground">
                Durasi sesi: 60 menit. Tautan/lokasi sesi akan dikirim setelah
                pembayaran terkonfirmasi.
              </p>
            </CardBody>
          </Card>

          {/* Payment methods */}
          <Card>
            <CardBody>
              <h2 className="text-lg font-bold">Metode Pembayaran</h2>
              <fieldset className="mt-4">
                <legend className="sr-only">Pilih metode pembayaran</legend>
                <div className="space-y-2">
                  {PAYMENT_METHODS.map((method) => {
                    const checked = paymentMethod === method.id;
                    return (
                      <label
                        key={method.id}
                        className={cn(
                          "flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition-colors",
                          checked
                            ? "border-primary bg-primary-soft/50"
                            : "border-border hover:bg-muted",
                        )}
                      >
                        <input
                          type="radio"
                          name="paymentMethodChoice"
                          value={method.id}
                          checked={checked}
                          onChange={() => setPaymentMethod(method.id)}
                          className="h-4 w-4 accent-[var(--color-primary)]"
                        />
                        <span className="flex-1">
                          <span className="block font-medium">
                            {method.name}
                          </span>
                          <span className="block text-xs text-muted-foreground">
                            {method.group}
                          </span>
                        </span>
                        {checked ? (
                          <CheckIcon className="h-5 w-5 text-primary" />
                        ) : null}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            </CardBody>
          </Card>

          {/* Voucher */}
          <Card>
            <CardBody>
              <h2 className="flex items-center gap-2 text-lg font-bold">
                <TagIcon className="h-5 w-5 text-accent" /> Punya Voucher?
              </h2>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <label htmlFor="voucher" className="sr-only">
                  Kode voucher
                </label>
                <Input
                  id="voucher"
                  value={voucherInput}
                  onChange={(e) => setVoucherInput(e.target.value)}
                  placeholder="Masukkan kode (coba: IBUNDA10)"
                  aria-describedby="voucher-status"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={applyVoucher}
                  className="sm:w-auto"
                >
                  Terapkan
                </Button>
              </div>
              <p id="voucher-status" aria-live="polite" className="mt-2 text-sm">
                {appliedVoucher ? (
                  <span className="text-success">
                    Voucher {appliedVoucher} diterapkan (
                    {Math.round(discountRate * 100)}% off).
                  </span>
                ) : voucherError ? (
                  <span className="text-destructive">{voucherError}</span>
                ) : null}
              </p>
            </CardBody>
          </Card>
        </div>

        {/* Payment summary (sticky on desktop) */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Card>
            <CardBody>
              <h2 className="text-lg font-bold">Rincian Pembayaran</h2>
              <dl className="mt-4 space-y-3 text-sm">
                <Row label="Biaya sesi" value={formatIDR(subtotal)} />
                {discount > 0 ? (
                  <Row
                    label={`Diskon (${appliedVoucher})`}
                    value={`- ${formatIDR(discount)}`}
                    accent
                  />
                ) : null}
                <Row label="Biaya layanan" value={formatIDR(ADMIN_FEE)} />
                <div className="border-t border-border pt-3">
                  <Row label="Total" value={formatIDR(total)} emphasize />
                </div>
              </dl>

              <Button
                type="submit"
                variant="accent"
                size="lg"
                className="mt-6 hidden w-full lg:inline-flex"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Memproses..." : "Konfirmasi & Bayar"}
              </Button>
              <p className="mt-3 hidden text-center text-xs text-muted-foreground lg:block">
                Dengan melanjutkan, kamu menyetujui syarat &amp; ketentuan
                Ibunda.id.
              </p>
            </CardBody>
          </Card>
        </aside>

        {/* Mobile sticky confirm bar */}
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-4 backdrop-blur lg:hidden">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
            <div>
              <p className="text-xs text-muted-foreground">Total</p>
              <p className="text-lg font-bold text-primary">
                {formatIDR(total)}
              </p>
            </div>
            <Button
              type="submit"
              variant="accent"
              size="lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Memproses..." : "Konfirmasi & Bayar"}
            </Button>
          </div>
        </div>
      </Form>
    </Container>
  );
}

function SummaryItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-muted/60 p-3">
      <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <span className="text-primary">{icon}</span>
        {label}
      </dt>
      <dd className="mt-1 font-semibold">{value}</dd>
    </div>
  );
}

function Row({
  label,
  value,
  emphasize,
  accent,
}: {
  label: string;
  value: string;
  emphasize?: boolean;
  accent?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <dt
        className={cn(
          emphasize ? "text-base font-bold" : "text-muted-foreground",
        )}
      >
        {label}
      </dt>
      <dd
        className={cn(
          emphasize && "text-lg font-extrabold text-primary",
          accent && "text-success",
        )}
      >
        {value}
      </dd>
    </div>
  );
}

function ConfirmationScreen({ success }: { success: CheckoutSuccess }) {
  return (
    <Container className="grid min-h-[60vh] place-items-center py-16">
      <Card className="w-full max-w-md text-center">
        <CardBody>
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-success/15 text-success">
            <CheckIcon className="h-8 w-8" />
          </span>
          <h1 className="mt-5 text-2xl font-extrabold">Pemesanan Berhasil!</h1>
          <p className="mt-2 text-muted-foreground">
            Sesi konselingmu bersama{" "}
            <span className="font-semibold text-foreground">
              {success.psychologistName}
            </span>{" "}
            pada {success.day}, {success.time} WIB telah dikonfirmasi.
          </p>
          <div className="mt-5 rounded-xl bg-muted/60 p-4">
            <p className="text-xs text-muted-foreground">Kode Pemesanan</p>
            <p className="text-xl font-bold tracking-wider text-primary">
              {success.reference}
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button asChild variant="outline">
              <Link to="/psikolog">Cari Psikolog Lain</Link>
            </Button>
            <Button asChild>
              <Link to="/">Kembali ke Beranda</Link>
            </Button>
          </div>
        </CardBody>
      </Card>
    </Container>
  );
}

function NoSelection() {
  return (
    <Container className="grid min-h-[60vh] place-items-center py-16">
      <div className="max-w-md text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-muted text-muted-foreground">
          <CalendarIcon className="h-8 w-8" />
        </span>
        <h1 className="mt-5 text-2xl font-bold">Belum ada sesi dipilih</h1>
        <p className="mt-2 text-muted-foreground">
          Pilih psikolog dan jadwal terlebih dahulu untuk melanjutkan ke
          pembayaran.
        </p>
        <Button asChild className="mt-6">
          <Link to="/psikolog">Cari Psikolog</Link>
        </Button>
      </div>
    </Container>
  );
}
