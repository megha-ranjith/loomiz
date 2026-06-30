import { Activity, CalendarDays, DollarSign, Users } from "lucide-react";
import { PageTitle } from "../../components/common/PageTitle";
import type { ReactNode } from "react";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { useLuhStore } from "../../store/useLuhStore";

const statusMap = {
  pending: "Pending",
  ready: "Ready",
  delivered: "Delivered",
  overdue: "Overdue",
} as const;

export function Dashboard() {
  const { orders, customers, appointments, payments, designers } =
    useLuhStore();
  const totalCustomers = customers.length;
  const pendingOrders = orders.filter(
    (order) => order.status === "pending",
  ).length;
  const overdueOrders = orders.filter(
    (order) => order.status === "overdue",
  ).length;
  const readyOrders = orders.filter((order) => order.status === "ready").length;
  const totalRevenue = payments
    .filter((payment) => payment.status === "paid")
    .reduce((sum, item) => sum + item.amount, 0);
  const nextAppointments = appointments.slice(0, 3);
  const dueOrders = orders
    .filter((order) => order.dueDays >= 0)
    .sort((a, b) => a.dueDays - b.dueDays)
    .slice(0, 4);

  return (
    <div className="space-y-6">
      <PageTitle
        title="Business Dashboard"
        subtitle="A luxury operations view for boutique management, orders, revenue, and customer relationships."
        action={<Button variant="outline">Export report</Button>}
      />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          icon={<Users size={20} />}
          label="Customers"
          value={totalCustomers.toString()}
        />
        <MetricCard
          icon={<Activity size={20} />}
          label="Pending Orders"
          value={pendingOrders.toString()}
          accent="bg-gold/15 text-gold"
        />
        <MetricCard
          icon={<CalendarDays size={20} />}
          label="Ready for delivery"
          value={readyOrders.toString()}
        />
        <MetricCard
          icon={<DollarSign size={20} />}
          label="Revenue"
          value={`Rs ${totalRevenue.toLocaleString("en-IN")}`}
          accent="bg-champagne/15 text-gold"
        />
      </div>
      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <Card className="p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="font-serif text-2xl">Orders due this week</h3>
              <p className="text-sm text-charcoal/70">
                Track high-priority deliveries and boutique assignments.
              </p>
            </div>
            <Button variant="outline">View all orders</Button>
          </div>
          <div className="space-y-4">
            {dueOrders.map((order) => (
              <div
                key={order.id}
                className="grid gap-3 rounded-3xl border border-line bg-ivory p-4 md:grid-cols-[1fr_auto]"
              >
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-charcoal/60">
                    {order.productName}
                  </p>
                  <p className="mt-1 font-semibold text-ink">
                    {order.orderDate} → {order.deliveryDate}
                  </p>
                  <p className="mt-2 text-sm text-charcoal/70">{order.notes}</p>
                </div>
                <div className="space-y-2 text-right">
                  <Badge
                    className={
                      order.status === "overdue"
                        ? "bg-[#f8dfc0] text-amber-900"
                        : undefined
                    }
                  >
                    {statusMap[order.status]}
                  </Badge>
                  <p className="text-sm text-charcoal/75">
                    Due in {order.dueDays} days
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-6">
          <h3 className="font-serif text-2xl">Upcoming appointments</h3>
          <div className="mt-5 space-y-4">
            {nextAppointments.map((appointment) => {
              const boutique = designers.find(
                (item) => item.id === appointment.boutiqueId,
              );
              return (
                <div
                  key={appointment.id}
                  className="rounded-3xl border border-line bg-white p-4"
                >
                  <p className="text-sm text-charcoal/60">
                    {appointment.date} · {appointment.time}
                  </p>
                  <p className="mt-2 font-semibold text-ink">
                    {appointment.service}
                  </p>
                  <p className="mt-2 text-sm text-charcoal/70">
                    {boutique?.name} · {appointment.status}
                  </p>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
      <Card className="p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h3 className="font-serif text-2xl">Recent orders</h3>
            <p className="text-sm text-charcoal/70">
              Review the most recent orders and confirm next steps.
            </p>
          </div>
          <Button variant="outline">Manage orders</Button>
        </div>
        <div className="grid gap-4">
          {orders.slice(0, 5).map((order) => (
            <div
              key={order.id}
              className="grid gap-4 rounded-3xl border border-line bg-pearl p-4 md:grid-cols-[1fr_auto]"
            >
              <div>
                <p className="font-semibold text-ink">{order.productName}</p>
                <p className="mt-1 text-sm text-charcoal/70">
                  Order {order.id} · {order.deliveryDate} · Rs{" "}
                  {order.amount.toLocaleString("en-IN")}
                </p>
              </div>
              <div className="flex flex-col items-start gap-2 md:items-end">
                <Badge>{statusMap[order.status]}</Badge>
                <Badge
                  className={
                    order.paymentStatus === "paid"
                      ? "bg-gold/15 text-gold"
                      : "bg-[#f3e2ba] text-amber-950"
                  }
                >
                  {order.paymentStatus}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function MetricCard({
  icon,
  label,
  value,
  accent,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  accent?: string;
}) {
  return (
    <Card className={`p-6 ${accent ?? ""}`}>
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
