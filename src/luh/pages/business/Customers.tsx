import { FormEvent, useState } from "react";
import { PlusSquare, UserPlus } from "lucide-react";
import { PageTitle } from "../../components/common/PageTitle";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { useLuhStore } from "../../store/useLuhStore";

export function Customers() {
  const { customers, addCustomer } = useLuhStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!name.trim() || !email.trim()) return;

    addCustomer({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim() || "Unknown",
      location: location.trim() || "Bangalore, India",
      notes: "Added via business customer flow.",
    });
    setName("");
    setEmail("");
    setPhone("");
    setLocation("");
  }

  return (
    <div className="space-y-6">
      <PageTitle
        title="Customers"
        subtitle="Customer profiles, order histories, preferences, and ongoing service relationships."
        action={
          <Button variant="outline">
            <UserPlus size={16} /> New customer
          </Button>
        }
      />
      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <Card className="p-6">
          <h3 className="font-serif text-2xl">Add a customer</h3>
          <form onSubmit={submit} className="mt-5 grid gap-4">
            <label className="block text-sm font-semibold">
              Name
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-2 h-11 w-full rounded-lg border border-line px-4"
              />
            </label>
            <label className="block text-sm font-semibold">
              Email
              <input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-2 h-11 w-full rounded-lg border border-line px-4"
              />
            </label>
            <label className="block text-sm font-semibold">
              Phone
              <input
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className="mt-2 h-11 w-full rounded-lg border border-line px-4"
              />
            </label>
            <label className="block text-sm font-semibold">
              Location
              <input
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                className="mt-2 h-11 w-full rounded-lg border border-line px-4"
              />
            </label>
            <Button type="submit" className="w-full">
              <PlusSquare size={16} /> Add customer
            </Button>
          </form>
        </Card>
        <Card className="overflow-hidden">
          <div className="border-b border-line px-5 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-charcoal/70">
            Customer list
          </div>
          <div className="divide-y divide-line">
            {customers.map((customer) => (
              <div key={customer.id} className="flex flex-col gap-2 px-5 py-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-ink">{customer.name}</p>
                    <p className="text-sm text-charcoal/65">{customer.email}</p>
                  </div>
                  <Badge>{customer.totalOrders} orders</Badge>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-sm text-charcoal/65">
                  <span>{customer.location}</span>
                  <span>
                    Spent Rs {customer.totalSpent.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
