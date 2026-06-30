import { useState, type ReactNode } from "react";
import { Bell, Clock3, DollarSign, Mail } from "lucide-react";
import { PageTitle } from "../../components/common/PageTitle";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { useLuhStore } from "../../store/useLuhStore";

export function BusinessSettings() {
  const { businessSettings, updateBusinessSettings } = useLuhStore();
  const [draft, setDraft] = useState(businessSettings);

  function saveSettings() {
    updateBusinessSettings(draft);
  }

  return (
    <div className="space-y-6">
      <PageTitle
        title="Business settings"
        subtitle="Control boutique billing, timezone, and notifications."
        action={
          <Button variant="outline">
            <Clock3 size={16} /> Update preferences
          </Button>
        }
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <Card className="p-6">
          <div className="space-y-5">
            <div className="grid gap-4 md:grid-cols-2">
              <SettingItem
                icon={<DollarSign size={18} />}
                headline="Currency"
                description={draft.currency}
              />
              <SettingItem
                icon={<Clock3 size={18} />}
                headline="Timezone"
                description={draft.timezone}
              />
              <SettingItem
                icon={<Mail size={18} />}
                headline="Business email"
                description={draft.businessEmail}
              />
              <SettingItem
                icon={<Bell size={18} />}
                headline="Notifications"
                description={draft.notifications ? "Enabled" : "Disabled"}
              />
            </div>
            <p className="text-sm text-charcoal/70">
              These settings are used across boutique invoices, payment
              reminders, and internal operations notifications.
            </p>
          </div>
        </Card>
        <Card className="p-6">
          <h3 className="font-serif text-2xl">Update settings</h3>
          <div className="mt-5 space-y-4">
            <Field
              label="Tax ID"
              value={draft.taxId}
              onChange={(value) =>
                setDraft((prev) => ({ ...prev, taxId: value }))
              }
            />
            <Field
              label="Business email"
              value={draft.businessEmail}
              onChange={(value) =>
                setDraft((prev) => ({ ...prev, businessEmail: value }))
              }
            />
            <Field
              label="Phone"
              value={draft.phone}
              onChange={(value) =>
                setDraft((prev) => ({ ...prev, phone: value }))
              }
            />
            <Field
              label="Currency"
              value={draft.currency}
              onChange={(value) =>
                setDraft((prev) => ({ ...prev, currency: value }))
              }
            />
            <Field
              label="Timezone"
              value={draft.timezone}
              onChange={(value) =>
                setDraft((prev) => ({ ...prev, timezone: value }))
              }
            />
            <div className="flex items-center gap-3 rounded-3xl border border-line bg-ivory p-4">
              <input
                id="notifications"
                type="checkbox"
                checked={draft.notifications}
                onChange={(event) =>
                  setDraft((prev) => ({
                    ...prev,
                    notifications: event.target.checked,
                  }))
                }
                className="h-4 w-4 rounded border border-charcoal/30 bg-white"
              />
              <label htmlFor="notifications" className="text-sm text-charcoal">
                Receive boutique notifications and billing alerts.
              </label>
            </div>
          </div>
          <Button className="mt-6" onClick={saveSettings}>
            Save changes
          </Button>
        </Card>
      </div>
    </div>
  );
}

function SettingItem({
  icon,
  headline,
  description,
}: {
  icon: ReactNode;
  headline: string;
  description: string;
}) {
  return (
    <div className="rounded-3xl border border-line bg-ivory p-5">
      <div className="flex items-center gap-3 text-charcoal/70">
        {icon}
        <span className="text-sm font-semibold">{headline}</span>
      </div>
      <p className="mt-4 text-sm text-charcoal/80">{description}</p>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block text-sm font-semibold text-charcoal">
      {label}
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 h-11 w-full rounded-xl border border-line bg-white px-4 text-sm text-charcoal shadow-sm"
      />
    </label>
  );
}
