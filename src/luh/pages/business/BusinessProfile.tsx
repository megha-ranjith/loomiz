import { useState, type ReactNode } from "react";
import { Edit3, Globe2, Mail, MapPin, Phone } from "lucide-react";
import { PageTitle } from "../../components/common/PageTitle";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { useLuhStore } from "../../store/useLuhStore";

export function BusinessProfile() {
  const { businessProfile, updateBusinessProfile } = useLuhStore();
  const [draft, setDraft] = useState(businessProfile);

  function save() {
    updateBusinessProfile(draft);
  }

  return (
    <div className="space-y-6">
      <PageTitle
        title="Business profile"
        subtitle="Refine your boutique brand story, contact details, and boutique credentials."
        action={
          <Button variant="outline">
            <Edit3 size={16} /> Edit profile
          </Button>
        }
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <Card className="p-6">
          <div className="space-y-5">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-charcoal/60">
                Brand story
              </p>
              <h3 className="mt-3 font-serif text-2xl text-ink">
                {businessProfile.name}
              </h3>
              <p className="mt-3 text-sm leading-7 text-charcoal/75">
                {businessProfile.description}
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <InfoTile
                icon={<MapPin size={18} />}
                label="Address"
                value={businessProfile.address}
              />
              <InfoTile
                icon={<Phone size={18} />}
                label="Phone"
                value={businessProfile.phone}
              />
              <InfoTile
                icon={<Mail size={18} />}
                label="Email"
                value={businessProfile.email}
              />
              <InfoTile
                icon={<Globe2 size={18} />}
                label="Website"
                value={businessProfile.website}
              />
            </div>
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.24em] text-charcoal/60">
                Social links
              </p>
              <div className="flex flex-wrap gap-3">
                {businessProfile.socialLinks.map((link) => (
                  <span
                    key={link}
                    className="rounded-full border border-line bg-ivory px-3 py-2 text-sm text-charcoal"
                  >
                    {link}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <h3 className="font-serif text-2xl">Edit boutique details</h3>
          <div className="mt-5 space-y-4">
            <Field
              label="Name"
              value={draft.name}
              onChange={(value) =>
                setDraft((prev) => ({ ...prev, name: value }))
              }
            />
            <Field
              label="Tagline"
              value={draft.tagline}
              onChange={(value) =>
                setDraft((prev) => ({ ...prev, tagline: value }))
              }
            />
            <Field
              label="Email"
              value={draft.email}
              onChange={(value) =>
                setDraft((prev) => ({ ...prev, email: value }))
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
              label="Website"
              value={draft.website}
              onChange={(value) =>
                setDraft((prev) => ({ ...prev, website: value }))
              }
            />
            <Field
              label="Address"
              value={draft.address}
              onChange={(value) =>
                setDraft((prev) => ({ ...prev, address: value }))
              }
              textarea
            />
          </div>
          <Button className="mt-6" onClick={save}>
            Save changes
          </Button>
        </Card>
      </div>
    </div>
  );
}

function InfoTile({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-3xl border border-line bg-ivory p-4">
      <div className="flex items-center gap-3 text-charcoal/70">
        {icon}
        <span className="text-xs uppercase tracking-[0.24em]">{label}</span>
      </div>
      <p className="mt-3 text-sm text-charcoal/80">{value}</p>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  textarea,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  textarea?: boolean;
}) {
  return (
    <label className="block text-sm font-semibold text-charcoal">
      {label}
      {textarea ? (
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="mt-2 h-24 w-full rounded-xl border border-line bg-white p-3 text-sm text-charcoal shadow-sm"
        />
      ) : (
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="mt-2 h-11 w-full rounded-xl border border-line bg-white px-4 text-sm text-charcoal shadow-sm"
        />
      )}
    </label>
  );
}
