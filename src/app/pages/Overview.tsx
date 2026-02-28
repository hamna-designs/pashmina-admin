import { Calendar, UserCheck, Users, DollarSign, Plus, Eye } from "lucide-react";
import { Button } from "../components/ui/button";
import { useNavigate } from "react-router";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "../components/ui/dialog";

// Mock data for recent appointments
const recentAppointments = [
  {
    id: 1,
    dateTime: "Feb 27, 2026 - 10:00 AM",
    user: "Sarah Johnson",
    service: "Facial Treatment",
    status: "Confirmed",
  },
  {
    id: 2,
    dateTime: "Feb 27, 2026 - 11:30 AM",
    user: "Emma Williams",
    service: "Laser Hair Removal",
    status: "Pending",
  },
  {
    id: 3,
    dateTime: "Feb 27, 2026 - 02:00 PM",
    user: "Olivia Brown",
    service: "Microneedling",
    status: "Confirmed",
  },
  {
    id: 4,
    dateTime: "Feb 27, 2026 - 03:30 PM",
    user: "Ava Davis",
    service: "Chemical Peel",
    status: "Confirmed",
  },
  {
    id: 5,
    dateTime: "Feb 27, 2026 - 04:45 PM",
    user: "Isabella Martinez",
    service: "Botox Consultation",
    status: "Pending",
  },
  {
    id: 6,
    dateTime: "Feb 28, 2026 - 09:00 AM",
    user: "Mia Garcia",
    service: "Hydrafacial",
    status: "Confirmed",
  },
  {
    id: 7,
    dateTime: "Feb 28, 2026 - 10:30 AM",
    user: "Charlotte Rodriguez",
    service: "LED Light Therapy",
    status: "Confirmed",
  },
  {
    id: 8,
    dateTime: "Feb 28, 2026 - 01:00 PM",
    user: "Amelia Wilson",
    service: "Dermaplaning",
    status: "Pending",
  },
  {
    id: 9,
    dateTime: "Feb 28, 2026 - 02:30 PM",
    user: "Harper Anderson",
    service: "Facial Treatment",
    status: "Confirmed",
  },
  {
    id: 10,
    dateTime: "Feb 28, 2026 - 04:00 PM",
    user: "Evelyn Taylor",
    service: "Body Contouring",
    status: "Confirmed",
  },
];

const kpiData = [
  {
    title: "Today's Appointments",
    value: "12",
    icon: Calendar,
    change: "+3 from yesterday",
  },
  {
    title: "Pending Confirmations",
    value: "5",
    icon: UserCheck,
    change: "Needs attention",
  },
  {
    title: "Total Users",
    value: "1,248",
    icon: Users,
    change: "+24 this week",
  },
  {
    title: "Orders / Payments Today",
    value: "$3,420",
    icon: DollarSign,
    change: "+15% from avg",
  },
];

const quickActions = [
  { label: "Create Appointment", icon: Plus },
  { label: "Add New Service", icon: Plus },
  { label: "Add New Product", icon: Plus },
  { label: "View Pending Approvals", icon: Eye },
];

export function Overview() {
  const navigate = useNavigate();
  const [selectedAppointment, setSelectedAppointment] = useState<typeof recentAppointments[0] | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);

  const handleQuickAction = (action: string) => {
    switch (action) {
      case "Create Appointment":
        navigate("/appointments");
        break;
      case "Add New Service":
        navigate("/services");
        break;
      case "Add New Product":
        navigate("/products");
        break;
      case "View Pending Approvals":
        navigate("/appointments");
        break;
      default:
        console.log(`${action} clicked`);
    }
  };

  const handleViewAppointment = (appointment: typeof recentAppointments[0]) => {
    setSelectedAppointment(appointment);
    setIsViewDialogOpen(true);
  };

  const handleEditAppointment = (appointment: typeof recentAppointments[0]) => {
    // Navigate to appointments page - in a real app, this would open the edit dialog
    navigate("/appointments");
  };

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1>Dashboard Overview</h1>
        <p className="text-muted-foreground mt-1">Welcome back, Admin. Here's what's happening today.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {kpiData.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <div
              key={index}
              className="rounded-xl border border-border backdrop-blur-xl p-6 bg-card/60"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-muted-foreground">{kpi.title}</p>
                  <h3 className="mt-2">{kpi.value}</h3>
                  <p className="mt-2 text-sm text-foreground">{kpi.change}</p>
                </div>
                <div className="rounded-lg bg-primary/20 p-3">
                  <Icon className="h-6 w-6 text-accent" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div
        className="rounded-xl border border-border backdrop-blur-xl p-6 bg-card/60"
      >
        <h2 className="mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Button
                key={index}
                onClick={() => handleQuickAction(action.label)}
                className="bg-primary hover:bg-accent text-primary-foreground"
              >
                <Icon className="mr-2 h-4 w-4" />
                {action.label}
              </Button>
            );
          })}
        </div>
      </div>

      {/* Recent Appointments Table */}
      <div
        className="rounded-xl border border-border backdrop-blur-xl overflow-hidden bg-card/60"
      >
        <div className="p-4 sm:p-6 border-b border-border">
          <h2>Recent Appointments</h2>
          <p className="text-muted-foreground mt-1">Latest 10 upcoming appointments</p>
        </div>
        
        <div className="overflow-x-auto overflow-y-visible">
          <table className="w-full min-w-[560px]">
            <thead>
              <tr className="border-b border-border">
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base">Date / Time</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base">User</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base">Service</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base">Status</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base">Actions</th>
              </tr>
            </thead>
            <tbody>
              {recentAppointments.map((appointment) => (
                <tr
                  key={appointment.id}
                  className="border-b border-border/50 hover:bg-primary/5 transition-colors"
                >
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-foreground text-sm sm:text-base">{appointment.dateTime}</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-foreground text-sm sm:text-base">{appointment.user}</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-foreground text-sm sm:text-base">{appointment.service}</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 ${
                        appointment.status === "Confirmed"
                          ? "bg-primary/20 text-accent"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {appointment.status}
                    </span>
                  </td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4">
                    <div className="flex flex-wrap gap-1 sm:gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleViewAppointment(appointment)}
                        className="text-accent hover:text-heading hover:bg-primary/20"
                      >
                        View
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEditAppointment(appointment)}
                        className="text-primary hover:text-heading hover:bg-primary/20"
                      >
                        Edit
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Appointment Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Appointment Details</DialogTitle>
            <DialogDescription>
              View the details of the selected appointment.
            </DialogDescription>
          </DialogHeader>
          {selectedAppointment && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-muted-foreground">Date / Time</p>
                <p className="text-foreground">{selectedAppointment.dateTime}</p>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-muted-foreground">User</p>
                <p className="text-foreground">{selectedAppointment.user}</p>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-muted-foreground">Service</p>
                <p className="text-foreground">{selectedAppointment.service}</p>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-muted-foreground">Status</p>
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 ${
                    selectedAppointment.status === "Confirmed"
                      ? "bg-primary/20 text-accent"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {selectedAppointment.status}
                </span>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}