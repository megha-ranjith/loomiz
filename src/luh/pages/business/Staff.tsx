import { useState } from "react";
import { DollarSign, HeartPulse, User } from "lucide-react";
import { PageTitle } from "../../components/common/PageTitle";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { useLuhStore } from "../../store/useLuhStore";

export function Staff() {
  const { staffMembers, payStaff } = useLuhStore();
  const [selectedStaffId, setSelectedStaffId] = useState("");

  return (
    <div className="space-y-6">
      <PageTitle
        title="Staff"
        subtitle="Manage boutique team members, schedules, attendance, and payroll."
        action={
          <Button variant="outline">
            <User size={16} /> Preview roster
          </Button>
        }
      />
      <div className="grid gap-6 lg:grid-cols-2">
        {staffMembers.map((staff) => (
          <Card key={staff.id} className="p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-serif text-2xl text-ink">{staff.name}</p>
                <p className="text-sm text-charcoal/70">{staff.role}</p>
              </div>
              <Badge>{staff.paymentStatus}</Badge>
            </div>
            <div className="mt-5 grid gap-3 text-sm text-charcoal/70">
              <p>
                <strong>Schedule:</strong> {staff.schedule}
              </p>
              <p>
                <strong>Hours:</strong> {staff.workingHours}
              </p>
              <p>
                <strong>Salary:</strong> Rs{" "}
                {staff.salary.toLocaleString("en-IN")}
              </p>
              <p>
                <strong>Task progress:</strong> {staff.taskProgress}%
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {staff.assignedTasks.map((task) => (
                <Badge key={task}>{task}</Badge>
              ))}
            </div>
            <div className="mt-5 flex items-center justify-between gap-3">
              <div className="rounded-3xl bg-ivory px-4 py-3 text-sm text-charcoal/75">
                Attendance:{" "}
                {
                  staff.attendance.filter((item) => item.status === "present")
                    .length
                }{" "}
                days
              </div>
              <Button
                variant="outline"
                onClick={() =>
                  payStaff(staff.id, {
                    orderId: "",
                    amount: staff.salary,
                    method: "UPI",
                    status: "paid",
                    date: new Date().toISOString().slice(0, 10),
                    reference: `PAY-${staff.id.slice(-4)}`,
                  })
                }
              >
                <DollarSign size={16} /> Mark paid
              </Button>
            </div>
          </Card>
        ))}
      </div>
      <Card className="p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="font-serif text-2xl">Team performance</h3>
            <p className="text-sm text-charcoal/70">
              Review staff support levels and payroll status at a glance.
            </p>
          </div>
          <select
            value={selectedStaffId}
            onChange={(event) => setSelectedStaffId(event.target.value)}
            className="h-11 rounded-full border border-line bg-white px-4 text-sm text-charcoal"
          >
            <option value="">Select team member</option>
            {staffMembers.map((staff) => (
              <option key={staff.id} value={staff.id}>
                {staff.name}
              </option>
            ))}
          </select>
        </div>
        {selectedStaffId && (
          <div className="mt-6 rounded-3xl border border-line bg-ivory p-5">
            <p className="font-semibold text-ink">
              Performance details for{" "}
              {staffMembers.find((staff) => staff.id === selectedStaffId)?.name}
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl bg-white p-4 text-sm">
                Attendance{" "}
                <strong className="block mt-2 text-2xl text-ink">
                  {
                    staffMembers.find((staff) => staff.id === selectedStaffId)
                      ?.attendance.length
                  }
                </strong>
              </div>
              <div className="rounded-3xl bg-white p-4 text-sm">
                Sick leave{" "}
                <strong className="block mt-2 text-2xl text-ink">
                  {
                    staffMembers.find((staff) => staff.id === selectedStaffId)
                      ?.sickLeave
                  }
                </strong>
              </div>
              <div className="rounded-3xl bg-white p-4 text-sm">
                Progress{" "}
                <strong className="block mt-2 text-2xl text-ink">
                  {
                    staffMembers.find((staff) => staff.id === selectedStaffId)
                      ?.taskProgress
                  }
                  %
                </strong>
              </div>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
