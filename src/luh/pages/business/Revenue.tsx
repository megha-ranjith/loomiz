import { CreditCard, TrendingUp } from "lucide-react";
import { PageTitle } from "../../components/common/PageTitle";
import type { ReactNode } from "react";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { useLuhStore } from "../../store/useLuhStore";

export function Revenue() {
  const { payments, orders } = useLuhStore();
  const totalRevenue = payments
    .filter((payment) => payment.status === "paid")
    .reduce((sum, payment) => sum + payment.amount, 0);
  const pendingRevenue = orders
    .filter((order) => order.paymentStatus !== "paid")
    .reduce((sum, order) => sum + order.amount, 0);
  const averageOrder = orders.length
    ? Math.round(totalRevenue / orders.length)
    : 0;
  const recentPayments = payments.slice(0, 5);

  return (
    <div className="space-y-6">
      <PageTitle
        title="Revenue"
        subtitle="Track boutique cashflow, payout status, and recent transactions."
        action={<Button variant="outline">Download ledger</Button>}
      />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <FinanceCard
          icon={<TrendingUp size={20} />}
          label="Total revenue"
          value={`Rs ${totalRevenue.toLocaleString("en-IN")}`}
        />
        <FinanceCard
          icon={<CreditCard size={20} />}
          label="Pending revenue"
          value={`Rs ${pendingRevenue.toLocaleString("en-IN")}`}
        />
        <FinanceCard
          icon={<TrendingUp size={20} />}
          label="Avg order"
          value={`Rs ${averageOrder.toLocaleString("en-IN")}`}
        />
      </div>
      <Card className="p-6">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h3 className="font-serif text-2xl">Recent transactions</h3>
            <p className="text-sm text-charcoal/70">
              Latest payments from boutique orders and booking flows.
            </p>
          </div>
          <Button variant="outline">View all</Button>
        </div>
        <div className="space-y-4">
          {recentPayments.map((payment) => (
            <div
              key={payment.id}
              className="grid gap-4 rounded-3xl border border-line bg-ivory p-4 md:grid-cols-[1fr_auto]"
            >
              <div>
                <p className="font-semibold text-ink">{payment.reference}</p>
                <p className="mt-1 text-sm text-charcoal/70">
                  {payment.method} · {payment.date}
                </p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-ink">
                  Rs {payment.amount.toLocaleString("en-IN")}
                </p>
                <p className="text-sm text-charcoal/70">{payment.status}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function FinanceCard({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <Card className="p-6">
      <div className="flex items-center gap-3 text-charcoal/70">
        {icon}
        <span className="text-sm uppercase tracking-[0.2em] text-charcoal/60">
          {label}
        </span>
      </div>
      <p className="mt-6 text-4xl font-serif text-ink">{value}</p>
    </Card>
  );
}
