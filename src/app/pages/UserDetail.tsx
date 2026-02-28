import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft, Edit, Ban, Key, LogOut } from "lucide-react";
import { Button } from "../components/ui/button";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Switch } from "../components/ui/switch";
import { toast } from "sonner";

type User = {
  id: string;
  name: string;
  phone: string;
  email: string;
  verified: boolean;
  totalAppointments: number;
  totalOrders: number;
  status: "Active" | "Blocked";
  dateJoined: string;
  lastLogin: string;
  address?: string;
  dateOfBirth?: string;
  emergencyContact?: string;
};

type Appointment = {
  id: string;
  serviceName: string;
  date: string;
  time: string;
  status: string;
};

type TreatmentPlan = {
  id: number;
  planName: string;
  startDate: string;
  duration: number;
  progress: number;
  notes: string;
};

type Payment = {
  id: string;
  date: string;
  description: string;
  amount: number;
  status: "Paid" | "Pending" | "Refunded";
  receiptId: string;
};

type InternalNote = {
  id: string;
  date: string;
  author: string;
  content: string;
};

// Mock data - in real app, this would come from API/state management
const mockUsers: User[] = [
  {
    id: "USR-001",
    name: "Sarah Johnson",
    phone: "(555) 123-4567",
    email: "sarah.j@example.com",
    verified: true,
    totalAppointments: 12,
    totalOrders: 8,
    status: "Active",
    dateJoined: "2023-06-15",
    lastLogin: "2024-03-10 09:30 AM",
    address: "123 Main St, New York, NY 10001",
    dateOfBirth: "1990-05-12",
    emergencyContact: "(555) 987-6543",
  },
  {
    id: "USR-002",
    name: "Emma Williams",
    phone: "(555) 234-5678",
    email: "emma.w@example.com",
    verified: true,
    totalAppointments: 8,
    totalOrders: 5,
    status: "Active",
    dateJoined: "2023-08-22",
    lastLogin: "2024-03-08 02:15 PM",
    address: "456 Oak Ave, Brooklyn, NY 11201",
  },
  {
    id: "USR-003",
    name: "Olivia Brown",
    phone: "(555) 345-6789",
    email: "olivia.b@example.com",
    verified: false,
    totalAppointments: 3,
    totalOrders: 2,
    status: "Active",
    dateJoined: "2024-01-10",
    lastLogin: "2024-03-05 11:20 AM",
  },
  {
    id: "USR-004",
    name: "Ava Davis",
    phone: "(555) 456-7890",
    email: "ava.d@example.com",
    verified: true,
    totalAppointments: 15,
    totalOrders: 12,
    status: "Blocked",
    dateJoined: "2023-04-03",
    lastLogin: "2024-02-28 04:45 PM",
  },
];

const mockAppointments: Appointment[] = [
  { id: "APT-001", serviceName: "Hydrafacial Treatment", date: "2024-03-15", time: "10:00 AM", status: "Confirmed" },
  { id: "APT-002", serviceName: "Chemical Peel", date: "2024-02-20", time: "2:00 PM", status: "Completed" },
  { id: "APT-003", serviceName: "Laser Hair Removal", date: "2024-01-10", time: "11:30 AM", status: "Completed" },
];

const mockTreatmentPlans: TreatmentPlan[] = [
  {
    id: 1,
    planName: "Complete Acne Solution",
    startDate: "2024-01-15",
    duration: 12,
    progress: 45,
    notes: "Client showing good progress. Continue current routine.",
  },
];

const mockPayments: Payment[] = [
  { id: "PAY-001", date: "2024-03-10", description: "Hydrafacial Treatment - Deposit", amount: 75, status: "Paid", receiptId: "RCP-001234" },
  { id: "PAY-002", date: "2024-02-20", description: "Chemical Peel - Full Payment", amount: 120, status: "Paid", receiptId: "RCP-001189" },
  { id: "PAY-003", date: "2024-01-10", description: "Laser Hair Removal", amount: 250, status: "Paid", receiptId: "RCP-001067" },
];

const mockInternalNotes: InternalNote[] = [
  {
    id: "NOTE-001",
    date: "2024-03-10",
    author: "Dr. Lisa Anderson",
    content: "Client mentioned sensitivity to retinol. Adjusted treatment plan accordingly.",
  },
  {
    id: "NOTE-002",
    date: "2024-02-15",
    author: "Emma Thompson",
    content: "Very satisfied with results. Interested in monthly maintenance plan.",
  },
];

export function UserDetail() {
  const navigate = useNavigate();
  const { userId } = useParams();
  const [activeTab, setActiveTab] = useState<"profile" | "appointments" | "treatment" | "payments" | "notes">("profile");
  const [newNote, setNewNote] = useState("");

  // Find user by ID
  const user = mockUsers.find(u => u.id === userId);
  const [currentUser, setCurrentUser] = useState<User | undefined>(user);

  if (!currentUser) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={() => navigate("/users")}
            className="text-muted-foreground hover:text-heading"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Users
          </Button>
        </div>
        <div className="text-center py-12">
          <h2 className="text-heading text-xl">User not found</h2>
          <p className="text-muted-foreground mt-2">The user you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  const handleToggleBlock = () => {
    const newStatus = currentUser.status === "Active" ? "Blocked" : "Active";
    setCurrentUser({ ...currentUser, status: newStatus });
    toast.success(`User ${newStatus === "Blocked" ? "blocked" : "unblocked"}`);
  };

  const handleResetPassword = () => {
    toast.success("Password reset link sent to user's email");
  };

  const handleForceLogout = () => {
    toast.success("User logged out from all devices");
  };

  const handleToggleVerification = () => {
    const newVerified = !currentUser.verified;
    setCurrentUser({ ...currentUser, verified: newVerified });
    toast.success(`User ${newVerified ? "verified" : "unverified"}`);
  };

  const handleAddNote = () => {
    if (newNote.trim()) {
      toast.success("Internal note added");
      setNewNote("");
    }
  };

  const handleEditProfile = () => {
    navigate(`/users/${userId}/edit`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={() => navigate("/users")}
            className="text-muted-foreground hover:text-heading"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Users
          </Button>
        </div>
      </div>

      {/* User Header */}
      <div className="rounded-xl border border-border backdrop-blur-xl p-4 sm:p-6 bg-card/60">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div>
            <h1 className="text-heading">{currentUser.name}</h1>
            <p className="text-muted-foreground mt-1">{currentUser.id}</p>
          </div>
          <span
            className={`inline-flex items-center rounded-full px-4 py-2 ${
              currentUser.status === "Active"
                ? "bg-primary/20 text-accent"
                : "bg-muted text-muted-foreground"
            }`}
          >
            {currentUser.status}
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="rounded-xl border border-border backdrop-blur-xl bg-card/60">
        <div className="border-b border-border px-6">
          <div className="flex gap-6">
            {[
              { id: "profile", label: "Profile" },
              { id: "appointments", label: "Appointments" },
              { id: "treatment", label: "Treatment Plan" },
              { id: "payments", label: "Orders / Payments" },
              { id: "notes", label: "Internal Notes" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`pb-4 pt-6 text-sm transition-colors border-b-2 ${
                  activeTab === tab.id
                    ? "border-accent text-accent"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6">
          {/* Profile Tab */}
          {activeTab === "profile" && (
            <div className="space-y-6">
              {/* Basic Info */}
              <div className="p-4 rounded-lg border border-border bg-[var(--input-background)]">
                <h3 className="text-heading mb-4">Basic Information</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Name</p>
                    <p className="text-foreground">{currentUser.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Email</p>
                    <p className="text-foreground">{currentUser.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Phone</p>
                    <p className="text-foreground">{currentUser.phone}</p>
                  </div>
                  {currentUser.dateOfBirth && (
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Date of Birth</p>
                      <p className="text-foreground">{new Date(currentUser.dateOfBirth).toLocaleDateString()}</p>
                    </div>
                  )}
                  {currentUser.address && (
                    <div className="col-span-2">
                      <p className="text-sm text-muted-foreground mb-1">Address</p>
                      <p className="text-foreground">{currentUser.address}</p>
                    </div>
                  )}
                  {currentUser.emergencyContact && (
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Emergency Contact</p>
                      <p className="text-foreground">{currentUser.emergencyContact}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Account Info */}
              <div className="p-4 rounded-lg border border-border bg-[var(--input-background)]">
                <h3 className="text-heading mb-4">Account Information</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Date Joined</p>
                    <p className="text-foreground">{new Date(currentUser.dateJoined).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Last Login</p>
                    <p className="text-foreground">{currentUser.lastLogin}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Appointments</p>
                    <p className="text-foreground">{currentUser.totalAppointments}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Orders</p>
                    <p className="text-foreground">{currentUser.totalOrders}</p>
                  </div>
                </div>
              </div>

              {/* Verification Status */}
              <div className="p-4 rounded-lg border border-border bg-[var(--input-background)]">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h3 className="text-heading mb-1">Email Verification</h3>
                    <p className="text-sm text-muted-foreground">
                      {currentUser.verified ? "Email address verified" : "Email not verified"}
                    </p>
                  </div>
                  <Switch
                    checked={currentUser.verified}
                    onCheckedChange={handleToggleVerification}
                  />
                </div>
              </div>

              {/* Account Actions */}
              <div className="p-4 rounded-lg border border-border bg-[var(--input-background)]">
                <h3 className="text-heading mb-4">Account Actions</h3>
                <div className="flex flex-wrap gap-3">
                  <Button
                    onClick={handleEditProfile}
                    className="bg-primary hover:bg-accent text-primary-foreground"
                  >
                    <Edit className="mr-2 h-4 w-4" />
                    Edit Profile
                  </Button>
                  <Button
                    onClick={handleToggleBlock}
                    className={currentUser.status === "Active" 
                      ? "bg-muted hover:bg-muted/80 text-heading"
                      : "bg-primary hover:bg-accent text-primary-foreground"
                    }
                  >
                    <Ban className="mr-2 h-4 w-4" />
                    {currentUser.status === "Active" ? "Block User" : "Unblock User"}
                  </Button>
                  <Button
                    onClick={handleResetPassword}
                    className="bg-secondary hover:bg-muted text-heading border border-border"
                  >
                    <Key className="mr-2 h-4 w-4" />
                    Reset Password
                  </Button>
                  <Button
                    onClick={handleForceLogout}
                    className="bg-secondary hover:bg-muted text-heading border border-border"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Force Logout
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Appointments Tab */}
          {activeTab === "appointments" && (
            <div className="space-y-4">
              <h3 className="text-heading">Appointment History</h3>
              <div className="rounded-lg border border-border overflow-hidden">
                <table className="w-full">
                  <thead className="bg-[var(--input-background)]">
                    <tr>
                      <th className="px-4 py-3 text-left text-muted-foreground text-sm">ID</th>
                      <th className="px-4 py-3 text-left text-muted-foreground text-sm">Service</th>
                      <th className="px-4 py-3 text-left text-muted-foreground text-sm">Date & Time</th>
                      <th className="px-4 py-3 text-left text-muted-foreground text-sm">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockAppointments.map((apt) => (
                      <tr key={apt.id} className="border-t border-border">
                        <td className="px-4 py-3 text-foreground font-mono text-sm">{apt.id}</td>
                        <td className="px-4 py-3 text-foreground">{apt.serviceName}</td>
                        <td className="px-4 py-3 text-foreground">
                          {new Date(apt.date).toLocaleDateString()} {apt.time}
                        </td>
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center rounded-full px-3 py-1 text-sm bg-primary/20 text-accent">
                            {apt.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Treatment Plan Tab */}
          {activeTab === "treatment" && (
            <div className="space-y-4">
              <h3 className="text-heading">Assigned Treatment Plan</h3>
              {mockTreatmentPlans.map((plan) => (
                <div key={plan.id} className="p-4 rounded-lg border border-border bg-[var(--input-background)] space-y-4">
                  <div>
                    <h4 className="text-heading mb-2">{plan.planName}</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Start Date</p>
                        <p className="text-foreground">{new Date(plan.startDate).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Duration</p>
                        <p className="text-foreground">{plan.duration} weeks</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <Label className="text-muted-foreground">Progress</Label>
                      <span className="text-foreground">{plan.progress}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full transition-all"
                        style={{ width: `${plan.progress}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="text-muted-foreground mb-2 block">Progress Notes</Label>
                    <Textarea
                      defaultValue={plan.notes}
                      className="bg-background border-border text-foreground min-h-[100px]"
                      placeholder="Add progress tracking notes..."
                    />
                  </div>

                  <Button className="bg-primary hover:bg-accent text-primary-foreground">
                    Update Progress
                  </Button>
                </div>
              ))}
            </div>
          )}

          {/* Payments Tab */}
          {activeTab === "payments" && (
            <div className="space-y-4">
              <h3 className="text-heading">Payment History</h3>
              <div className="rounded-lg border border-border overflow-hidden">
                <table className="w-full">
                  <thead className="bg-[var(--input-background)]">
                    <tr>
                      <th className="px-4 py-3 text-left text-muted-foreground text-sm">ID</th>
                      <th className="px-4 py-3 text-left text-muted-foreground text-sm">Date</th>
                      <th className="px-4 py-3 text-left text-muted-foreground text-sm">Description</th>
                      <th className="px-4 py-3 text-left text-muted-foreground text-sm">Amount</th>
                      <th className="px-4 py-3 text-left text-muted-foreground text-sm">Status</th>
                      <th className="px-4 py-3 text-left text-muted-foreground text-sm">Receipt ID</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockPayments.map((payment) => (
                      <tr key={payment.id} className="border-t border-border">
                        <td className="px-4 py-3 text-foreground font-mono text-sm">{payment.id}</td>
                        <td className="px-4 py-3 text-foreground">
                          {new Date(payment.date).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-3 text-foreground">{payment.description}</td>
                        <td className="px-4 py-3 text-foreground">${payment.amount}</td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm ${
                            payment.status === "Paid" ? "bg-primary/20 text-accent" :
                            payment.status === "Pending" ? "bg-secondary text-heading" :
                            "bg-muted text-muted-foreground"
                          }`}>
                            {payment.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-foreground font-mono text-sm">{payment.receiptId}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Internal Notes Tab */}
          {activeTab === "notes" && (
            <div className="space-y-4">
              <h3 className="text-heading">Internal Notes</h3>
              
              {/* Add New Note */}
              <div className="p-4 rounded-lg border border-border bg-[var(--input-background)] space-y-3">
                <Label className="text-muted-foreground">Add New Note</Label>
                <Textarea
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  className="bg-background border-border text-foreground min-h-[100px]"
                  placeholder="Add internal notes visible only to staff..."
                />
                <Button 
                  onClick={handleAddNote}
                  className="bg-primary hover:bg-accent text-primary-foreground"
                >
                  Add Note
                </Button>
              </div>

              {/* Existing Notes */}
              <div className="space-y-3">
                {mockInternalNotes.map((note) => (
                  <div key={note.id} className="p-4 rounded-lg border border-border bg-[var(--input-background)]">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="text-heading">{note.author}</p>
                        <p className="text-sm text-muted-foreground">{new Date(note.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <p className="text-foreground">{note.content}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}