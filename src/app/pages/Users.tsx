import { useState } from "react";
import { useNavigate } from "react-router";
import { Search, Eye, Edit, Ban, CheckCircle, XCircle, Plus, Key, LogOut } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { DateInput } from "../components/ui/date-input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../components/ui/dialog";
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

export function Users() {
  const navigate = useNavigate();
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<"profile" | "appointments" | "treatment" | "payments" | "notes">("profile");
  
  const [searchQuery, setSearchQuery] = useState("");
  const [verifiedFilter, setVerifiedFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  // Edit form
  const [editFormData, setEditFormData] = useState<Partial<User>>({});

  // Create form
  const [createFormData, setCreateFormData] = useState<Partial<User>>({
    status: "Active",
    verified: false,
    totalAppointments: 0,
    totalOrders: 0,
  });

  // New internal note
  const [newNote, setNewNote] = useState("");

  const handleViewDetails = (user: User) => {
    navigate(`/users/${user.id}`);
  };

  const handleEdit = (user: User) => {
    setSelectedUser(user);
    setEditFormData(user);
    setIsEditDialogOpen(true);
  };

  const handleSaveEdit = () => {
    if (selectedUser && editFormData.name && editFormData.email && editFormData.phone) {
      setUsers(users.map(u => u.id === selectedUser.id ? { ...u, ...editFormData } as User : u));
      toast.success("User updated successfully");
      setIsEditDialogOpen(false);
      // Update selected user if detail dialog is open
      if (isDetailDialogOpen) {
        setSelectedUser({ ...selectedUser, ...editFormData } as User);
      }
    } else {
      toast.error("Please fill in all required fields");
    }
  };

  const handleBlockUser = (user: User) => {
    const newStatus = user.status === "Active" ? "Blocked" : "Active";
    setUsers(users.map(u => u.id === user.id ? { ...u, status: newStatus } : u));
    toast.success(`User ${newStatus === "Blocked" ? "blocked" : "unblocked"}`);
    if (selectedUser?.id === user.id) {
      setSelectedUser({ ...selectedUser, status: newStatus });
    }
  };

  const handleResetPassword = (userId: string) => {
    toast.success("Password reset link sent to user's email");
  };

  const handleForceLogout = (userId: string) => {
    toast.success("User logged out from all devices");
  };

  const handleToggleVerification = (userId: string) => {
    const user = users.find(u => u.id === userId);
    if (user) {
      const newVerified = !user.verified;
      setUsers(users.map(u => u.id === userId ? { ...u, verified: newVerified } : u));
      toast.success(`User ${newVerified ? "verified" : "unverified"}`);
      if (selectedUser?.id === userId) {
        setSelectedUser({ ...selectedUser, verified: newVerified });
      }
    }
  };

  const handleAddNote = () => {
    if (newNote.trim()) {
      toast.success("Internal note added");
      setNewNote("");
    }
  };

  const handleCreateUser = () => {
    if (!createFormData.name || !createFormData.email || !createFormData.phone) {
      toast.error("Please fill in all required fields");
      return;
    }

    const newUser: User = {
      id: `USR-${String(users.length + 1).padStart(3, '0')}`,
      name: createFormData.name,
      email: createFormData.email,
      phone: createFormData.phone,
      verified: false,
      totalAppointments: 0,
      totalOrders: 0,
      status: "Active",
      dateJoined: new Date().toISOString().split('T')[0],
      lastLogin: "Never",
      address: createFormData.address,
      dateOfBirth: createFormData.dateOfBirth,
      emergencyContact: createFormData.emergencyContact,
    };

    setUsers([...users, newUser]);
    toast.success("User created successfully");
    setIsCreateDialogOpen(false);
    setCreateFormData({
      status: "Active",
      verified: false,
      totalAppointments: 0,
      totalOrders: 0,
    });
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.phone.includes(searchQuery) ||
                         user.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesVerified = verifiedFilter === "all" || 
                           (verifiedFilter === "verified" && user.verified) ||
                           (verifiedFilter === "unverified" && !user.verified);
    const matchesStatus = statusFilter === "all" || user.status === statusFilter;
    
    return matchesSearch && matchesVerified && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1>Users</h1>
          <p className="text-muted-foreground mt-1">Manage user accounts and view client information.</p>
        </div>
        <Button onClick={() => setIsCreateDialogOpen(true)} className="bg-primary hover:bg-accent text-primary-foreground w-full sm:w-auto shrink-0">
          <Plus className="mr-2 h-4 w-4" />
          Create User
        </Button>
      </div>

      {/* Filters */}
      <div
        className="rounded-xl border border-border backdrop-blur-xl p-4 sm:p-6 bg-card/60"
      >
        <div className="flex flex-col sm:flex-row flex-wrap gap-4">
          <div className="flex-1 min-w-0 w-full sm:min-w-[200px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search by name, email, phone, or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-[var(--input-background)] border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>

          <Select value={verifiedFilter} onValueChange={setVerifiedFilter}>
            <SelectTrigger className="w-full sm:w-[180px] bg-[var(--input-background)] border-border text-foreground">
              <SelectValue placeholder="Verification" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem value="all">All Users</SelectItem>
              <SelectItem value="verified">Verified</SelectItem>
              <SelectItem value="unverified">Not Verified</SelectItem>
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-[180px] bg-[var(--input-background)] border-border text-foreground">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="Blocked">Blocked</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Users Table */}
      <div
        className="rounded-xl border border-border backdrop-blur-xl overflow-hidden bg-card/60"
      >
        <div className="overflow-x-auto overflow-y-visible">
          <table className="w-full min-w-[900px]">
            <thead>
              <tr className="border-b border-border">
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">User ID</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Name</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Phone</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Email</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Verified</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Appts</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Orders</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Status</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr
                  key={user.id}
                  className="border-b border-border/50 hover:bg-primary/5 transition-colors"
                >
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-heading font-mono text-sm whitespace-nowrap">{user.id}</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-heading font-medium whitespace-nowrap">{user.name}</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-foreground text-sm sm:text-base whitespace-nowrap">{user.phone}</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-foreground text-sm sm:text-base max-w-[160px] sm:max-w-none truncate">{user.email}</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4">
                    {user.verified ? (
                      <CheckCircle className="h-5 w-5 text-accent" />
                    ) : (
                      <XCircle className="h-5 w-5 text-muted-foreground" />
                    )}
                  </td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-foreground text-sm sm:text-base">{user.totalAppointments}</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-foreground text-sm sm:text-base">{user.totalOrders}</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 ${
                        user.status === "Active"
                          ? "bg-primary/20 text-accent"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4">
                    <div className="flex flex-wrap gap-1 sm:gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleViewDetails(user)}
                        className="text-accent hover:text-heading hover:bg-primary/20"
                        title="View Details"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(user)}
                        className="text-primary hover:text-heading hover:bg-primary/20"
                        title="Edit User"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleBlockUser(user)}
                        className={`${
                          user.status === "Blocked"
                            ? "text-accent hover:text-heading"
                            : "text-muted-foreground hover:text-heading"
                        } hover:bg-primary/20`}
                        title={user.status === "Blocked" ? "Unblock User" : "Block User"}
                      >
                        <Ban className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* User Detail Dialog */}
      <Dialog open={isDetailDialogOpen} onOpenChange={setIsDetailDialogOpen}>
        <DialogContent className="max-w-5xl w-[calc(100vw-2rem)] max-h-[90vh] overflow-y-auto bg-card border-border">
          {selectedUser && (
            <>
              <DialogHeader>
                <DialogTitle className="text-heading">User Details</DialogTitle>
                <p className="text-muted-foreground mt-1">{selectedUser.id} - {selectedUser.name}</p>
              </DialogHeader>

              {/* Tabs */}
              <div className="border-b border-border overflow-x-auto">
                <div className="flex gap-4 sm:gap-6 px-1 min-w-max sm:min-w-0">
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
                      className={`pb-3 text-sm transition-colors border-b-2 ${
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

              <div className="py-6">
                {/* Profile Tab */}
                {activeTab === "profile" && (
                  <div className="space-y-6">
                    {/* Basic Info */}
                    <div className="p-4 rounded-lg border border-border bg-[var(--input-background)]">
                      <h3 className="text-heading mb-4">Basic Information</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Name</p>
                          <p className="text-foreground">{selectedUser.name}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Email</p>
                          <p className="text-foreground">{selectedUser.email}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Phone</p>
                          <p className="text-foreground">{selectedUser.phone}</p>
                        </div>
                        {selectedUser.dateOfBirth && (
                          <div>
                            <p className="text-sm text-muted-foreground mb-1">Date of Birth</p>
                            <p className="text-foreground">{new Date(selectedUser.dateOfBirth).toLocaleDateString()}</p>
                          </div>
                        )}
                        {selectedUser.address && (
                          <div className="col-span-2">
                            <p className="text-sm text-muted-foreground mb-1">Address</p>
                            <p className="text-foreground">{selectedUser.address}</p>
                          </div>
                        )}
                        {selectedUser.emergencyContact && (
                          <div>
                            <p className="text-sm text-muted-foreground mb-1">Emergency Contact</p>
                            <p className="text-foreground">{selectedUser.emergencyContact}</p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Account Info */}
                    <div className="p-4 rounded-lg border border-border bg-[var(--input-background)]">
                      <h3 className="text-heading mb-4">Account Information</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Date Joined</p>
                          <p className="text-foreground">{new Date(selectedUser.dateJoined).toLocaleDateString()}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Last Login</p>
                          <p className="text-foreground">{selectedUser.lastLogin}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Total Appointments</p>
                          <p className="text-foreground">{selectedUser.totalAppointments}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Total Orders</p>
                          <p className="text-foreground">{selectedUser.totalOrders}</p>
                        </div>
                      </div>
                    </div>

                    {/* Verification Status */}
                    <div className="p-4 rounded-lg border border-border bg-[var(--input-background)]">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-heading mb-1">Email Verification</h3>
                          <p className="text-sm text-muted-foreground">
                            {selectedUser.verified ? "Email address verified" : "Email not verified"}
                          </p>
                        </div>
                        <Switch
                          checked={selectedUser.verified}
                          onCheckedChange={() => handleToggleVerification(selectedUser.id)}
                        />
                      </div>
                    </div>

                    {/* Account Actions */}
                    <div className="p-4 rounded-lg border border-border bg-[var(--input-background)]">
                      <h3 className="text-heading mb-4">Account Actions</h3>
                      <div className="flex flex-wrap gap-3">
                        <Button
                          onClick={() => handleEdit(selectedUser)}
                          className="bg-primary hover:bg-accent text-primary-foreground"
                        >
                          <Edit className="mr-2 h-4 w-4" />
                          Edit Profile
                        </Button>
                        <Button
                          onClick={() => handleBlockUser(selectedUser)}
                          variant="outline"
                          className={selectedUser.status === "Active" 
                            ? "hover:bg-destructive/10"
                            : "bg-primary hover:bg-accent text-primary-foreground"
                          }
                        >
                          <Ban className="mr-2 h-4 w-4" />
                          {selectedUser.status === "Active" ? "Block User" : "Unblock User"}
                        </Button>
                        <Button
                          onClick={() => handleResetPassword(selectedUser.id)}
                          variant="outline"
                        >
                          <Key className="mr-2 h-4 w-4" />
                          Reset Password
                        </Button>
                        <Button
                          onClick={() => handleForceLogout(selectedUser.id)}
                          variant="outline"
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
                              <td className="px-4 py-3 text-heading font-mono text-sm">{apt.id}</td>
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
                              className="bg-accent h-2 rounded-full transition-all"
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
                              <td className="px-4 py-3 text-heading font-mono text-sm">{payment.id}</td>
                              <td className="px-4 py-3 text-foreground">
                                {new Date(payment.date).toLocaleDateString()}
                              </td>
                              <td className="px-4 py-3 text-foreground">{payment.description}</td>
                              <td className="px-4 py-3 text-heading">${payment.amount}</td>
                              <td className="px-4 py-3">
                                <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm ${
                                  payment.status === "Paid" ? "bg-primary/20 text-accent" :
                                  payment.status === "Pending" ? "bg-muted/50 text-muted-foreground" :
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
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit User Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl w-[calc(100vw-2rem)] bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-heading">Edit User</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-muted-foreground">Name *</Label>
                <Input
                  value={editFormData.name || ""}
                  onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                  className="bg-[var(--input-background)] border-border text-foreground"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground">Email *</Label>
                <Input
                  type="email"
                  value={editFormData.email || ""}
                  onChange={(e) => setEditFormData({ ...editFormData, email: e.target.value })}
                  className="bg-[var(--input-background)] border-border text-foreground"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-muted-foreground">Phone *</Label>
                <Input
                  value={editFormData.phone || ""}
                  onChange={(e) => setEditFormData({ ...editFormData, phone: e.target.value })}
                  className="bg-[var(--input-background)] border-border text-foreground"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground">Date of Birth</Label>
                <DateInput
                  value={editFormData.dateOfBirth || ""}
                  onChange={(e) => setEditFormData({ ...editFormData, dateOfBirth: e.target.value })}
                  className="bg-[var(--input-background)] border-border text-foreground"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-muted-foreground">Address</Label>
              <Input
                value={editFormData.address || ""}
                onChange={(e) => setEditFormData({ ...editFormData, address: e.target.value })}
                className="bg-[var(--input-background)] border-border text-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-muted-foreground">Emergency Contact</Label>
              <Input
                value={editFormData.emergencyContact || ""}
                onChange={(e) => setEditFormData({ ...editFormData, emergencyContact: e.target.value })}
                className="bg-[var(--input-background)] border-border text-foreground"
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="ghost"
              onClick={() => setIsEditDialogOpen(false)}
              className="text-muted-foreground hover:text-heading"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveEdit}
              className="bg-primary hover:bg-accent text-primary-foreground"
            >
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Create User Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="max-w-2xl w-[calc(100vw-2rem)] bg-card border-border">
          <DialogHeader>
            <DialogTitle>Create User</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Name *</Label>
                <Input
                  value={createFormData.name || ""}
                  onChange={(e) => setCreateFormData({ ...createFormData, name: e.target.value })}
                  className="bg-[var(--input-background)] border-border text-foreground"
                />
              </div>
              <div className="space-y-2">
                <Label>Email *</Label>
                <Input
                  type="email"
                  value={createFormData.email || ""}
                  onChange={(e) => setCreateFormData({ ...createFormData, email: e.target.value })}
                  className="bg-[var(--input-background)] border-border text-foreground"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Phone *</Label>
                <Input
                  value={createFormData.phone || ""}
                  onChange={(e) => setCreateFormData({ ...createFormData, phone: e.target.value })}
                  className="bg-[var(--input-background)] border-border text-foreground"
                />
              </div>
              <div className="space-y-2">
                <Label>Date of Birth</Label>
                <DateInput
                  value={createFormData.dateOfBirth || ""}
                  onChange={(e) => setCreateFormData({ ...createFormData, dateOfBirth: e.target.value })}
                  className="bg-[var(--input-background)] border-border text-foreground"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Address</Label>
              <Input
                value={createFormData.address || ""}
                onChange={(e) => setCreateFormData({ ...createFormData, address: e.target.value })}
                className="bg-[var(--input-background)] border-border text-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label>Emergency Contact</Label>
              <Input
                value={createFormData.emergencyContact || ""}
                onChange={(e) => setCreateFormData({ ...createFormData, emergencyContact: e.target.value })}
                className="bg-[var(--input-background)] border-border text-foreground"
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="ghost"
              onClick={() => setIsCreateDialogOpen(false)}
              className="text-foreground hover:text-heading"
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreateUser}
              className="bg-primary hover:bg-accent text-primary-foreground"
            >
              Create User
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}