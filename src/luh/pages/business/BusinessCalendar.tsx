import { useMemo } from "react";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { PageTitle } from "../../components/common/PageTitle";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { useLuhStore } from "../../store/useLuhStore";

export function BusinessCalendar() {
  const { appointments, orders, designers } = useLuhStore();

  const upcomingEvents = useMemo(
    () =>
      [
        ...appointments.map((appointment) => ({
          id: appointment.id,
          type: "appointment" as const,
          date: appointment.date,
          time: appointment.time,
          subject: appointment.service,
          boutiqueId: appointment.boutiqueId,
          detail: appointment.status,
        })),
        ...orders.map((order) => ({
          id: order.id,
          type: "delivery" as const,
          date: order.deliveryDate,
          time: "End of day",
          subject: order.productName,
          boutiqueId: order.boutiqueId,
          detail: `${order.status} · Rs ${order.amount.toLocaleString("en-IN")}`,
        })),
      ]
        .sort(
          (a, b) =>
            new Date(
              `${a.date}T${a.time === "End of day" ? "23:59:59" : a.time}`,
            ).getTime() -
            new Date(
              `${b.date}T${b.time === "End of day" ? "23:59:59" : b.time}`,
            ).getTime(),
        )
        .slice(0, 10),
    [appointments, orders],
  );

  return (
    <div className="space-y-6">
      <PageTitle
        title="Smart calendar"
        subtitle="Plan appointments, deliveries, and boutique service windows in one place."
      />
      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <Card className="p-6">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div>
              <h3 className="font-serif text-2xl">Upcoming schedule</h3>
              <p className="text-sm text-charcoal/70">
                A consolidated view of the next boutique commitments.
              </p>
            </div>
            <Badge className="bg-gold/15 text-gold">
              {upcomingEvents.length} items
            </Badge>
          </div>
          <div className="space-y-4">
            {upcomingEvents.map((event) => {
              const boutique = designers.find(
                (item) => item.id === event.boutiqueId,
              );
              return (
                <div
                  key={event.id}
                  className="rounded-3xl border border-line bg-ivory p-5"
                >
                  <div className="flex items-center justify-between gap-3 text-sm text-charcoal/70">
                    <span>{event.date}</span>
                    <Badge>
                      {event.type === "appointment"
                        ? "Appointment"
                        : "Delivery"}
                    </Badge>
                  </div>
                  <p className="mt-3 text-xl font-semibold text-ink">
                    {event.subject}
                  </p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2 text-sm text-charcoal/75">
                    <span className="inline-flex items-center gap-2">
                      <Clock size={16} />
                      {event.time}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <MapPin size={16} />
                      {boutique?.name}
                    </span>
                  </div>
                  <p className="mt-4 text-sm text-charcoal/70">
                    {event.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center gap-3 text-charcoal/70">
            <CalendarDays size={18} />
            <div>
              <p className="text-sm uppercase tracking-[0.24em]">Today</p>
              <p className="font-semibold text-ink">
                {new Date().toLocaleDateString("en-IN", {
                  weekday: "long",
                  month: "short",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>
          <div className="mt-6 space-y-4">
            <div className="rounded-3xl border border-line bg-white p-4">
              <p className="text-sm text-charcoal/70">Focus item</p>
              <p className="mt-2 text-lg font-semibold text-ink">
                Confirm the delivery schedule for your priority orders and guest
                fittings.
              </p>
            </div>
            <div className="rounded-3xl border border-line bg-ivory p-4">
              <p className="text-sm text-charcoal/70">Tip</p>
              <p className="mt-2 text-sm text-charcoal/80">
                Use the Staff page to assign a team member before the next
                appointment and keep delivery status on track.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
