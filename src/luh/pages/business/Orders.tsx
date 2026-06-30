import { useMemo, useState } from "react";
import { CheckCircle2, Clock, CreditCard, Users } from "lucide-react";
import { PageTitle } from "../../components/common/PageTitle";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { useLuhStore } from "../../store/useLuhStore";
import type { Order } from "../../types";

type OrderStatusFilter = "All" | Order["status"];

const orderStatuses: OrderStatusFilter[] = [
  "All",
  "pending",
  "ready",
  "delivered",
  "overdue",
];

export function Orders() {
  const {
    orders,
    customers,
    designers,
    staffMembers,
    updateOrderStatus,
    assignOrderStaff,
  } = useLuhStore();
  const [statusFilter, setStatusFilter] = useState<OrderStatusFilter>("All");

  const filteredOrders = useMemo(
    () =>
      orders.filter((order) =>
        statusFilter === "All" ? true : order.status === statusFilter,
      ),
    [orders, statusFilter],
  );

  return (
    <div className="space-y-6">
      <PageTitle
        title="Orders"
        subtitle="Manage incoming requests, deliveries, staff assignments, and payment status."
        action={<Button variant="outline">Sync inventory</Button>}
      />
      <div className="flex flex-wrap gap-3">
        {orderStatuses.map((status) => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${statusFilter === status ? "border-gold bg-champagne/20 text-gold" : "border-line bg-white text-charcoal hover:bg-champagne/10"}`}
          >
            {status === "All"
              ? "All"
              : status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>
      <Card className="overflow-hidden">
        <div className="grid gap-3 border-b border-line bg-ivory px-5 py-4 text-sm font-semibold text-charcoal/70 md:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]">
          <span>Order</span>
          <span>Customer</span>
          <span>Boutique</span>
          <span>Due</span>
          <span>Staff</span>
        </div>
        <div className="divide-y divide-line">
          {filteredOrders.map((order) => {
            const customer = customers.find(
              (item) => item.id === order.customerId,
            );
            const boutique = designers.find(
              (item) => item.id === order.boutiqueId,
            );
            return (
              <div
                key={order.id}
                className="grid gap-3 px-5 py-4 text-sm text-charcoal md:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]"
              >
                <div>
                  <p className="font-semibold text-ink">{order.productName}</p>
                  <p className="mt-1 text-xs text-charcoal/65">
                    {order.orderDate} · Rs{" "}
                    {order.amount.toLocaleString("en-IN")}
                  </p>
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
                <div>
                  <p className="font-semibold">{customer?.name}</p>
                  <p className="text-xs text-charcoal/65">
                    {customer?.location}
                  </p>
                </div>
                <div>
                  <p className="font-semibold">{boutique?.name}</p>
                  <p className="text-xs text-charcoal/65">{boutique?.area}</p>
                </div>
                <div>
                  <Badge
                    className={
                      order.status === "overdue"
                        ? "bg-[#f8dfc0] text-amber-950"
                        : undefined
                    }
                  >
                    {order.status}
                  </Badge>
                  <p className="mt-2 text-xs text-charcoal/65">
                    Due in {order.dueDays}d
                  </p>
                </div>
                <div className="space-y-2">
                  <select
                    value={order.assignedStaffId}
                    onChange={(event) =>
                      assignOrderStaff(order.id, event.target.value)
                    }
                    className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm"
                  >
                    {staffMembers.map((staff) => (
                      <option key={staff.id} value={staff.id}>
                        {staff.name}
                      </option>
                    ))}
                  </select>
                  <select
                    value={order.status}
                    onChange={(event) =>
                      updateOrderStatus(
                        order.id,
                        event.target.value as Order["status"],
                      )
                    }
                    className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm"
                  >
                    {orderStatuses
                      .filter((value) => value !== "All")
                      .map((status) => (
                        <option key={status} value={status}>
                          {status.charAt(0).toUpperCase() + status.slice(1)}
                        </option>
                      ))}
                  </select>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
      <div className="grid gap-6 lg:grid-cols-2">
        <SummaryCard
          icon={<CreditCard size={20} />}
          label="Payments to process"
          value={`${orders.filter((order) => order.paymentStatus !== "paid").length}`}
        />
        <SummaryCard
          icon={<Clock size={20} />}
          label="Orders overdue"
          value={`${orders.filter((order) => order.status === "overdue").length}`}
        />
      </div>
    </div>
  );
}

function SummaryCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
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
      <p className="mt-5 text-4xl font-serif text-ink">{value}</p>
    </Card>
  );
}
