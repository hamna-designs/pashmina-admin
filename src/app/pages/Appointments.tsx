import { useState } from "react";
import { useNavigate } from "react-router";
import { Plus, Search, Eye, Check, X, Calendar, Ban, CheckCircle, MessageSquare, DollarSign, FileText } from "lucide-react";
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

type AppointmentStatus = "Requested" | "Pending" | "Confirmed" | "Rejected" | "Cancelled" | "Completed" | "No-show";
type PaymentStatus = "Unpaid" | "Deposit Paid" | "Fully Paid";

type Appointment = {
  id: string;
  userId: number;
  userName: string;
  userPhone: string;
  userEmail: string;
  serviceId: number;
  serviceName: string;
  serviceDuration: number;
  servicePrice: number;
  date: string;
  time: string;
  status: AppointmentStatus;
  paymentStatus: PaymentStatus;
  depositAmount?: number;
  transactionId?: string;
  assignedStaff?: string;
  userNotes?: string;
  internalNotes?: string;
  statusHistory: { status: string; timestamp: string }[];
};

type User = {
  id: number;
  name: string;
  phone: string;
  email: string;
};

const mockAppointments: Appointment[] = [
  {
    id: "APT-2024-001",
    userId: 1,
    userName: "Sarah Johnson",
    userPhone: "(555) 123-4567",
    userEmail: "sarah.j@example.com",
    serviceId: 1,
    serviceName: "Hydrafacial Treatment",
    serviceDuration: 60,
    servicePrice: 150,
    date: "2024-03-15",
    time: "10:00 AM",
    status: "Requested",
    paymentStatus: "Unpaid",
    assignedStaff: "Emma Thompson",
    userNotes: "First time trying this treatment",
    statusHistory: [
      { status: "Requested", timestamp: "2024-03-10 09:30 AM" },
    ],
  },
  {
    id: "APT-2024-002",
    userId: 2,
    userName: "Emma Williams",
    userPhone: "(555) 234-5678",
    userEmail: "emma.w@example.com",
    serviceId: 2,
    serviceName: "Chemical Peel",
    serviceDuration: 45,
    servicePrice: 120,
    date: "2024-03-16",
    time: "2:00 PM",
    status: "Confirmed",
    paymentStatus: "Deposit Paid",
    depositAmount: 60,
    transactionId: "TXN-001234",
    assignedStaff: "Dr. Lisa Anderson",
    statusHistory: [
      { status: "Requested", timestamp: "2024-03-08 11:00 AM" },
      { status: "Confirmed", timestamp: "2024-03-08 02:15 PM" },
    ],
  },
  {
    id: "APT-2024-003",
    userId: 3,
    userName: "Olivia Brown",
    userPhone: "(555) 345-6789",
    userEmail: "olivia.b@example.com",
    serviceId: 3,
    serviceName: "Laser Hair Removal",
    serviceDuration: 90,
    servicePrice: 250,
    date: "2024-03-12",
    time: "11:30 AM",
    status: "Completed",
    paymentStatus: "Fully Paid",
    transactionId: "TXN-001189",
    assignedStaff: "Emma Thompson",
    internalNotes: "Client responded well to treatment. Schedule follow-up in 6 weeks.",
    statusHistory: [
      { status: "Requested", timestamp: "2024-03-05 03:00 PM" },
      { status: "Confirmed", timestamp: "2024-03-05 04:30 PM" },
      { status: "Completed", timestamp: "2024-03-12 01:00 PM" },
    ],
  },
];

const mockUsers: User[] = [
  { id: 1, name: "Sarah Johnson", phone: "(555) 123-4567", email: "sarah.j@example.com" },
  { id: 2, name: "Emma Williams", phone: "(555) 234-5678", email: "emma.w@example.com" },
  { id: 3, name: "Olivia Brown", phone: "(555) 345-6789", email: "olivia.b@example.com" },
];

const mockServices = [
  { id: 1, name: "Hydrafacial Treatment", duration: 60, price: 150 },
  { id: 2, name: "Chemical Peel", duration: 45, price: 120 },
  { id: 3, name: "Laser Hair Removal", duration: 90, price: 250 },
  { id: 4, name: "Microneedling", duration: 60, price: 200 },
];

const staffMembers = ["Emma Thompson", "Dr. Lisa Anderson", "Sophie Martinez"];

export function Appointments() {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
  const [isRejectDialogOpen, setIsRejectDialogOpen] = useState(false);
  const [isRescheduleDialogOpen, setIsRescheduleDialogOpen] = useState(false);
  const [isCancelDialogOpen, setIsCancelDialogOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [serviceFilter, setServiceFilter] = useState<string>("all");
  const [staffFilter, setStaffFilter] = useState<string>("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  // Create appointment form
  const [createFormData, setCreateFormData] = useState({
    userId: "",
    serviceId: "",
    date: "",
    time: "",
    assignedStaff: "",
    userNotes: "",
    internalNotes: "",
    requiresDeposit: false,
    depositAmount: 0,
  });

  // Reject form
  const [rejectFormData, setRejectFormData] = useState({
    reason: "",
    reasonText: "",
    allowRebook: false,
    notifyUser: true,
  });

  // Reschedule form
  const [rescheduleFormData, setRescheduleFormData] = useState({
    date: "",
    time: "",
    reason: "",
    notifyUser: true,
  });

  // Cancel form
  const [cancelFormData, setCancelFormData] = useState({
    cancelledBy: "Admin",
    reason: "",
    notifyUser: true,
  });

  const handleCreateNew = () => {
    setCreateFormData({
      userId: "",
      serviceId: "",
      date: "",
      time: "",
      assignedStaff: "",
      userNotes: "",
      internalNotes: "",
      requiresDeposit: false,
      depositAmount: 0,
    });
    setIsCreateDialogOpen(true);
  };

  const handleViewDetails = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setIsDetailDialogOpen(true);
  };

  const handleConfirm = (id: string) => {
    setAppointments(appointments.map(apt => 
      apt.id === id 
        ? { 
            ...apt, 
            status: "Confirmed",
            statusHistory: [...apt.statusHistory, { status: "Confirmed", timestamp: new Date().toLocaleString() }]
          }
        : apt
    ));
    toast.success("Appointment confirmed");
    if (isDetailDialogOpen) setIsDetailDialogOpen(false);
  };

  const handleOpenReject = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setRejectFormData({
      reason: "",
      reasonText: "",
      allowRebook: false,
      notifyUser: true,
    });
    setIsRejectDialogOpen(true);
  };

  const handleConfirmReject = () => {
    if (!rejectFormData.reason && !rejectFormData.reasonText) {
      toast.error("Please provide a reason for rejection");
      return;
    }
    
    if (selectedAppointment) {
      setAppointments(appointments.map(apt => 
        apt.id === selectedAppointment.id 
          ? { 
              ...apt, 
              status: "Rejected",
              statusHistory: [...apt.statusHistory, { status: "Rejected", timestamp: new Date().toLocaleString() }]
            }
          : apt
      ));
      toast.success("Appointment rejected");
      setIsRejectDialogOpen(false);
      if (isDetailDialogOpen) setIsDetailDialogOpen(false);
    }
  };

  const handleOpenReschedule = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setRescheduleFormData({
      date: appointment.date,
      time: appointment.time,
      reason: "",
      notifyUser: true,
    });
    setIsRescheduleDialogOpen(true);
  };

  const handleConfirmReschedule = () => {
    if (!rescheduleFormData.date || !rescheduleFormData.time) {
      toast.error("Please select a new date and time");
      return;
    }

    if (selectedAppointment) {
      setAppointments(appointments.map(apt => 
        apt.id === selectedAppointment.id 
          ? { 
              ...apt, 
              date: rescheduleFormData.date,
              time: rescheduleFormData.time,
              statusHistory: [...apt.statusHistory, { status: "Rescheduled", timestamp: new Date().toLocaleString() }]
            }
          : apt
      ));
      toast.success("Appointment rescheduled");
      setIsRescheduleDialogOpen(false);
      if (isDetailDialogOpen) setIsDetailDialogOpen(false);
    }
  };

  const handleOpenCancel = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setCancelFormData({
      cancelledBy: "Admin",
      reason: "",
      notifyUser: true,
    });
    setIsCancelDialogOpen(true);
  };

  const handleConfirmCancel = () => {
    if (selectedAppointment) {
      setAppointments(appointments.map(apt => 
        apt.id === selectedAppointment.id 
          ? { 
              ...apt, 
              status: "Cancelled",
              statusHistory: [...apt.statusHistory, { status: "Cancelled", timestamp: new Date().toLocaleString() }]
            }
          : apt
      ));
      toast.success("Appointment cancelled");
      setIsCancelDialogOpen(false);
      if (isDetailDialogOpen) setIsDetailDialogOpen(false);
    }
  };

  const handleMarkCompleted = (id: string) => {
    setAppointments(appointments.map(apt => 
      apt.id === id 
        ? { 
            ...apt, 
            status: "Completed",
            statusHistory: [...apt.statusHistory, { status: "Completed", timestamp: new Date().toLocaleString() }]
          }
        : apt
    ));
    toast.success("Appointment marked as completed");
    if (isDetailDialogOpen) setIsDetailDialogOpen(false);
  };

  const handleCreateAppointment = (confirm: boolean = false) => {
    if (!createFormData.userId || !createFormData.serviceId || !createFormData.date || !createFormData.time) {
      toast.error("Please fill in all required fields");
      return;
    }

    const user = mockUsers.find(u => u.id.toString() === createFormData.userId);
    const service = mockServices.find(s => s.id.toString() === createFormData.serviceId);

    if (user && service) {
      const newAppointment: Appointment = {
        id: `APT-2024-${String(appointments.length + 1).padStart(3, '0')}`,
        userId: user.id,
        userName: user.name,
        userPhone: user.phone,
        userEmail: user.email,
        serviceId: service.id,
        serviceName: service.name,
        serviceDuration: service.duration,
        servicePrice: service.price,
        date: createFormData.date,
        time: createFormData.time,
        status: confirm ? "Confirmed" : "Pending",
        paymentStatus: "Unpaid",
        assignedStaff: createFormData.assignedStaff || undefined,
        userNotes: createFormData.userNotes || undefined,
        internalNotes: createFormData.internalNotes || undefined,
        depositAmount: createFormData.requiresDeposit ? createFormData.depositAmount : undefined,
        statusHistory: [
          { status: confirm ? "Confirmed" : "Pending", timestamp: new Date().toLocaleString() }
        ],
      };

      setAppointments([...appointments, newAppointment]);
      toast.success(`Appointment ${confirm ? "created and confirmed" : "created"}`);
      setIsCreateDialogOpen(false);
    }
  };

  const filteredAppointments = appointments.filter(apt => {
    const matchesSearch = apt.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         apt.userPhone.includes(searchQuery) ||
                         apt.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || apt.status === statusFilter;
    const matchesService = serviceFilter === "all" || apt.serviceId.toString() === serviceFilter;
    const matchesStaff = staffFilter === "all" || apt.assignedStaff === staffFilter;
    const matchesDateFrom = !dateFrom || new Date(apt.date) >= new Date(dateFrom);
    const matchesDateTo = !dateTo || new Date(apt.date) <= new Date(dateTo);
    
    return matchesSearch && matchesStatus && matchesService && matchesStaff && matchesDateFrom && matchesDateTo;
  });

  const getStatusColor = (status: AppointmentStatus) => {
    const colors: Record<AppointmentStatus, string> = {
      "Requested": "bg-secondary text-foreground",
      "Pending": "bg-secondary text-foreground",
      "Confirmed": "bg-primary/20 text-accent",
      "Rejected": "bg-muted text-muted-foreground",
      "Cancelled": "bg-muted text-muted-foreground",
      "Completed": "bg-primary/30 text-accent",
      "No-show": "bg-muted text-muted-foreground",
    };
    return colors[status] || "bg-secondary text-foreground";
  };

  const getPaymentColor = (status: PaymentStatus) => {
    const colors: Record<PaymentStatus, string> = {
      "Unpaid": "bg-muted text-muted-foreground",
      "Deposit Paid": "bg-secondary text-foreground",
      "Fully Paid": "bg-primary/20 text-accent",
    };
    return colors[status];
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1>Appointments</h1>
          <p className="text-muted-foreground mt-1">Manage client appointments and scheduling.</p>
        </div>
        <Button
          onClick={handleCreateNew}
          className="bg-primary hover:bg-accent text-primary-foreground w-full sm:w-auto"
        >
          <Plus className="mr-2 h-4 w-4" />
          Create Appointment
        </Button>
      </div>

      {/* Filters */}
      <div
        className="rounded-xl border border-border backdrop-blur-xl p-6 bg-card/60"
      >
        <div className="space-y-4">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search by name, phone, or ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-[var(--input-background)] border-border text-foreground placeholder:text-muted-foreground"
                />
              </div>
            </div>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px] bg-[var(--input-background)] border-border text-foreground">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Requested">Requested</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Confirmed">Confirmed</SelectItem>
                <SelectItem value="Rejected">Rejected</SelectItem>
                <SelectItem value="Cancelled">Cancelled</SelectItem>
                <SelectItem value="Completed">Completed</SelectItem>
                <SelectItem value="No-show">No-show</SelectItem>
              </SelectContent>
            </Select>

            <Select value={serviceFilter} onValueChange={setServiceFilter}>
              <SelectTrigger className="w-[180px] bg-[var(--input-background)] border-border text-foreground">
                <SelectValue placeholder="Service" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="all">All Services</SelectItem>
                {mockServices.map(service => (
                  <SelectItem key={service.id} value={service.id.toString()}>{service.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={staffFilter} onValueChange={setStaffFilter}>
              <SelectTrigger className="w-[180px] bg-[var(--input-background)] border-border text-foreground">
                <SelectValue placeholder="Staff" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="all">All Staff</SelectItem>
                {staffMembers.map(staff => (
                  <SelectItem key={staff} value={staff}>{staff}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 min-w-0 w-full sm:min-w-[140px]">
              <Label htmlFor="dateFrom" className="text-sm mb-2 block">From Date</Label>
              <DateInput
                id="dateFrom"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="w-full min-w-0 bg-[var(--input-background)] border-border text-foreground"
              />
            </div>
            <div className="flex-1 min-w-0 w-full sm:min-w-[140px]">
              <Label htmlFor="dateTo" className="text-sm mb-2 block">To Date</Label>
              <DateInput
                id="dateTo"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="w-full min-w-0 bg-[var(--input-background)] border-border text-foreground"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Appointments Table */}
      <div
        className="rounded-xl border border-border backdrop-blur-xl overflow-hidden bg-card/60"
      >
        <div className="overflow-x-auto overflow-y-visible">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b border-border">
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">ID</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">User</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Service</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Date & Time</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Status</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Payment</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAppointments.map((apt) => (
                <tr
                  key={apt.id}
                  className="border-b border-border/50 hover:bg-primary/5 transition-colors"
                >
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-heading font-mono text-sm whitespace-nowrap">{apt.id}</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4">
                    <div>
                      <p className="text-heading">{apt.userName}</p>
                      <p className="text-sm text-muted-foreground">{apt.userPhone}</p>
                    </div>
                  </td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-foreground text-sm sm:text-base">{apt.serviceName}</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4">
                    <div>
                      <p className="text-heading">{new Date(apt.date).toLocaleDateString()}</p>
                      <p className="text-sm text-muted-foreground">{apt.time}</p>
                    </div>
                  </td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4">
                    <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm whitespace-nowrap ${getStatusColor(apt.status)}`}>
                      {apt.status}
                    </span>
                  </td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4">
                    <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm whitespace-nowrap ${getPaymentColor(apt.paymentStatus)}`}>
                      {apt.paymentStatus}
                    </span>
                  </td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4">
                    <div className="flex flex-wrap gap-1 sm:gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleViewDetails(apt)}
                        className="text-accent hover:text-heading hover:bg-primary/20"
                        title="View Details"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      {apt.status === "Requested" && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleConfirm(apt.id)}
                          className="text-accent hover:text-heading hover:bg-primary/20"
                          title="Confirm"
                        >
                          <Check className="h-4 w-4" />
                        </Button>
                      )}
                      {(apt.status === "Requested" || apt.status === "Pending") && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleOpenReject(apt)}
                          className="text-muted-foreground hover:text-heading hover:bg-primary/20"
                          title="Reject"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Appointment Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-card border-border">
          <DialogHeader>
            <DialogTitle>Create New Appointment</DialogTitle>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {/* Select User */}
            <div className="space-y-2">
              <Label>Select User *</Label>
              <Select value={createFormData.userId} onValueChange={(value) => setCreateFormData({ ...createFormData, userId: value })}>
                <SelectTrigger className="bg-[var(--input-background)] border-border text-foreground">
                  <SelectValue placeholder="Choose a user" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  {mockUsers.map(user => (
                    <SelectItem key={user.id} value={user.id.toString()}>
                      {user.name} - {user.phone}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Select Service */}
            <div className="space-y-2">
              <Label>Select Service *</Label>
              <Select value={createFormData.serviceId} onValueChange={(value) => setCreateFormData({ ...createFormData, serviceId: value })}>
                <SelectTrigger className="bg-[var(--input-background)] border-border text-foreground">
                  <SelectValue placeholder="Choose a service" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  {mockServices.map(service => (
                    <SelectItem key={service.id} value={service.id.toString()}>
                      {service.name} - ${service.price} ({service.duration} min)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Date and Time */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Date *</Label>
                <DateInput
                  value={createFormData.date}
                  onChange={(e) => setCreateFormData({ ...createFormData, date: e.target.value })}
                  className="bg-[var(--input-background)] border-border text-foreground"
                />
              </div>
              <div className="space-y-2">
                <Label>Time *</Label>
                <Input
                  type="time"
                  value={createFormData.time}
                  onChange={(e) => setCreateFormData({ ...createFormData, time: e.target.value })}
                  className="bg-[var(--input-background)] border-border text-foreground"
                />
              </div>
            </div>

            {/* Assigned Staff */}
            <div className="space-y-2">
              <Label>Assigned Staff (Optional)</Label>
              <Select value={createFormData.assignedStaff} onValueChange={(value) => setCreateFormData({ ...createFormData, assignedStaff: value })}>
                <SelectTrigger className="bg-[var(--input-background)] border-border text-foreground">
                  <SelectValue placeholder="Choose staff member" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  {staffMembers.map(staff => (
                    <SelectItem key={staff} value={staff}>{staff}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Notes for User */}
            <div className="space-y-2">
              <Label>Notes Visible to User (Optional)</Label>
              <Textarea
                value={createFormData.userNotes}
                onChange={(e) => setCreateFormData({ ...createFormData, userNotes: e.target.value })}
                className="bg-[var(--input-background)] border-border text-foreground min-h-[80px]"
                placeholder="Special instructions or information for the client"
              />
            </div>

            {/* Internal Notes */}
            <div className="space-y-2">
              <Label>Internal Notes (Admin Only)</Label>
              <Textarea
                value={createFormData.internalNotes}
                onChange={(e) => setCreateFormData({ ...createFormData, internalNotes: e.target.value })}
                className="bg-[var(--input-background)] border-border text-foreground min-h-[80px]"
                placeholder="Internal notes visible only to staff"
              />
            </div>

            {/* Deposit */}
            <div className="space-y-4 p-4 rounded-lg border border-border bg-[var(--input-background)]">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <Label>Require Deposit</Label>
                  <p className="text-sm text-muted-foreground">Request payment before appointment</p>
                </div>
                <Switch
                  checked={createFormData.requiresDeposit}
                  onCheckedChange={(checked) => setCreateFormData({ ...createFormData, requiresDeposit: checked })}
                />
              </div>
              {createFormData.requiresDeposit && (
                <div className="space-y-2">
                  <Label>Deposit Amount ($)</Label>
                  <Input
                    type="number"
                    value={createFormData.depositAmount}
                    onChange={(e) => setCreateFormData({ ...createFormData, depositAmount: parseFloat(e.target.value) || 0 })}
                    className="bg-background border-border text-foreground"
                    placeholder="0.00"
                  />
                </div>
              )}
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
              onClick={() => handleCreateAppointment(false)}
              className="bg-muted hover:bg-muted/80 text-heading border border-border"
            >
              Create Appointment
            </Button>
            <Button
              onClick={() => handleCreateAppointment(true)}
              className="bg-primary hover:bg-accent text-primary-foreground"
            >
              Create & Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Appointment Detail Dialog */}
      <Dialog open={isDetailDialogOpen} onOpenChange={setIsDetailDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-card border-border">
          {selectedAppointment && (
            <>
              <DialogHeader>
                <DialogTitle>Appointment Details</DialogTitle>
                <p className="text-muted-foreground mt-1">{selectedAppointment.id}</p>
              </DialogHeader>

              <div className="space-y-6 py-4">
                {/* User Info */}
                <div className="p-4 rounded-lg border border-border bg-[var(--input-background)]">
                  <h3 className="mb-3">Client Information</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Name</p>
                      <p className="text-heading">{selectedAppointment.userName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <p className="text-heading">{selectedAppointment.userPhone}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="text-heading">{selectedAppointment.userEmail}</p>
                    </div>
                  </div>
                </div>

                {/* Service Info */}
                <div className="p-4 rounded-lg border border-border bg-[var(--input-background)]">
                  <h3 className="mb-3">Service Information</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Service</p>
                      <p className="text-heading">{selectedAppointment.serviceName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Duration</p>
                      <p className="text-heading">{selectedAppointment.serviceDuration} min</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Price</p>
                      <p className="text-heading">${selectedAppointment.servicePrice}</p>
                    </div>
                  </div>
                </div>

                {/* Schedule */}
                <div className="p-4 rounded-lg border border-border bg-[var(--input-background)]">
                  <h3 className="mb-3">Schedule</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Date</p>
                      <p className="text-heading">{new Date(selectedAppointment.date).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Time</p>
                      <p className="text-heading">{selectedAppointment.time}</p>
                    </div>
                    {selectedAppointment.assignedStaff && (
                      <div>
                        <p className="text-sm text-muted-foreground">Staff</p>
                        <p className="text-heading">{selectedAppointment.assignedStaff}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Status Timeline */}
                <div className="p-4 rounded-lg border border-border bg-[var(--input-background)]">
                  <h3 className="mb-3">Status Timeline</h3>
                  <div className="space-y-2">
                    {selectedAppointment.statusHistory.map((history, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${history.status === "Completed" ? "bg-accent" : "bg-secondary"}`} />
                        <span className="text-heading">{history.status}</span>
                        <span className="text-muted-foreground text-sm ml-auto">{history.timestamp}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Payment */}
                <div className="p-4 rounded-lg border border-border bg-[var(--input-background)]">
                  <h3 className="mb-3">Payment Information</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Status</p>
                      <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm mt-1 ${getPaymentColor(selectedAppointment.paymentStatus)}`}>
                        {selectedAppointment.paymentStatus}
                      </span>
                    </div>
                    {selectedAppointment.depositAmount && (
                      <div>
                        <p className="text-sm text-muted-foreground">Deposit</p>
                        <p className="text-heading">${selectedAppointment.depositAmount}</p>
                      </div>
                    )}
                    {selectedAppointment.transactionId && (
                      <div>
                        <p className="text-sm text-muted-foreground">Transaction ID</p>
                        <p className="text-heading font-mono text-sm">{selectedAppointment.transactionId}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* User Notes */}
                {selectedAppointment.userNotes && (
                  <div className="p-4 rounded-lg border border-border bg-[var(--input-background)]">
                    <h3 className="mb-2">Client Notes</h3>
                    <p className="text-[#B7B1C2]">{selectedAppointment.userNotes}</p>
                  </div>
                )}

                {/* Internal Notes */}
                {selectedAppointment.internalNotes && (
                  <div className="p-4 rounded-lg border border-border bg-[var(--input-background)]">
                    <h3 className="mb-2">Internal Notes (Admin Only)</h3>
                    <p className="text-[#B7B1C2]">{selectedAppointment.internalNotes}</p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 pt-4 border-t border-border">
                  {(selectedAppointment.status === "Requested" || selectedAppointment.status === "Pending") && (
                    <Button
                      onClick={() => handleConfirm(selectedAppointment.id)}
                      className="bg-primary hover:bg-accent text-[#F5F2F7]"
                    >
                      <Check className="mr-2 h-4 w-4" />
                      Confirm
                    </Button>
                  )}
                  {(selectedAppointment.status === "Requested" || selectedAppointment.status === "Pending") && (
                    <Button
                      onClick={() => handleOpenReject(selectedAppointment)}
                      className="bg-[#9EA4AF]/20 hover:bg-[#9EA4AF]/30 text-[#F5F2F7]"
                    >
                      <X className="mr-2 h-4 w-4" />
                      Reject
                    </Button>
                  )}
                  {(selectedAppointment.status === "Confirmed" || selectedAppointment.status === "Pending") && (
                    <Button
                      onClick={() => handleOpenReschedule(selectedAppointment)}
                      className="bg-[#1C0F1C] hover:bg-[#6E1E4F]/20 text-[#F5F2F7] border border-border"
                    >
                      <Calendar className="mr-2 h-4 w-4" />
                      Reschedule
                    </Button>
                  )}
                  {selectedAppointment.status !== "Cancelled" && selectedAppointment.status !== "Completed" && (
                    <Button
                      onClick={() => handleOpenCancel(selectedAppointment)}
                      className="bg-[#1C0F1C] hover:bg-[#6E1E4F]/20 text-[#F5F2F7] border border-border"
                    >
                      <Ban className="mr-2 h-4 w-4" />
                      Cancel
                    </Button>
                  )}
                  {selectedAppointment.status === "Confirmed" && (
                    <Button
                      onClick={() => handleMarkCompleted(selectedAppointment.id)}
                      className="bg-primary hover:bg-accent text-[#F5F2F7]"
                    >
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Mark Completed
                    </Button>
                  )}
                  {selectedAppointment.status === "Completed" && (
                    <Button
                      onClick={() => navigate('/internal-notes')}
                      className="bg-primary hover:bg-accent text-[#F5F2F7]"
                    >
                      <FileText className="mr-2 h-4 w-4" />
                      Add Internal Notes
                    </Button>
                  )}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Reject Dialog */}
      <Dialog open={isRejectDialogOpen} onOpenChange={setIsRejectDialogOpen}>
        <DialogContent className="max-w-lg bg-card border-border">
          <DialogHeader>
            <DialogTitle>Reject Appointment</DialogTitle>
            <p className="text-muted-foreground mt-2">Please provide a reason for rejecting this appointment.</p>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Reason *</Label>
              <Select value={rejectFormData.reason} onValueChange={(value) => setRejectFormData({ ...rejectFormData, reason: value })}>
                <SelectTrigger className="bg-[var(--input-background)] border-border text-foreground">
                  <SelectValue placeholder="Select reason" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  <SelectItem value="staff-unavailable">Staff Unavailable</SelectItem>
                  <SelectItem value="time-slot-filled">Time Slot Already Filled</SelectItem>
                  <SelectItem value="service-discontinued">Service Discontinued</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Additional Details</Label>
              <Textarea
                value={rejectFormData.reasonText}
                onChange={(e) => setRejectFormData({ ...rejectFormData, reasonText: e.target.value })}
                className="bg-[var(--input-background)] border-border text-foreground min-h-[100px]"
                placeholder="Provide additional context..."
              />
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg border border-border">
              <Label>Allow user to rebook</Label>
              <Switch
                checked={rejectFormData.allowRebook}
                onCheckedChange={(checked) => setRejectFormData({ ...rejectFormData, allowRebook: checked })}
              />
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg border border-border">
              <Label>Notify user</Label>
              <Switch
                checked={rejectFormData.notifyUser}
                onCheckedChange={(checked) => setRejectFormData({ ...rejectFormData, notifyUser: checked })}
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="ghost"
              onClick={() => setIsRejectDialogOpen(false)}
              className="text-foreground hover:text-heading"
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirmReject}
              className="bg-muted hover:bg-muted/80 text-heading"
            >
              Confirm Rejection
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reschedule Dialog */}
      <Dialog open={isRescheduleDialogOpen} onOpenChange={setIsRescheduleDialogOpen}>
        <DialogContent className="max-w-lg bg-card border-border">
          <DialogHeader>
            <DialogTitle>Reschedule Appointment</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>New Date *</Label>
                <DateInput
                  value={rescheduleFormData.date}
                  onChange={(e) => setRescheduleFormData({ ...rescheduleFormData, date: e.target.value })}
                  className="bg-[var(--input-background)] border-border text-foreground"
                />
              </div>
              <div className="space-y-2">
                <Label>New Time *</Label>
                <Input
                  type="time"
                  value={rescheduleFormData.time}
                  onChange={(e) => setRescheduleFormData({ ...rescheduleFormData, time: e.target.value })}
                  className="bg-[var(--input-background)] border-border text-foreground"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Reason</Label>
              <Textarea
                value={rescheduleFormData.reason}
                onChange={(e) => setRescheduleFormData({ ...rescheduleFormData, reason: e.target.value })}
                className="bg-[var(--input-background)] border-border text-foreground min-h-[80px]"
                placeholder="Reason for rescheduling..."
              />
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg border border-border">
              <Label>Notify user</Label>
              <Switch
                checked={rescheduleFormData.notifyUser}
                onCheckedChange={(checked) => setRescheduleFormData({ ...rescheduleFormData, notifyUser: checked })}
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="ghost"
              onClick={() => setIsRescheduleDialogOpen(false)}
              className="text-foreground hover:text-heading"
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirmReschedule}
              className="bg-primary hover:bg-accent text-primary-foreground"
            >
              Confirm Reschedule
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Cancel Dialog */}
      <Dialog open={isCancelDialogOpen} onOpenChange={setIsCancelDialogOpen}>
        <DialogContent className="max-w-lg bg-card border-border">
          <DialogHeader>
            <DialogTitle>Cancel Appointment</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Cancelled By</Label>
              <Select value={cancelFormData.cancelledBy} onValueChange={(value) => setCancelFormData({ ...cancelFormData, cancelledBy: value })}>
                <SelectTrigger className="bg-[var(--input-background)] border-border text-foreground">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  <SelectItem value="Admin">Admin</SelectItem>
                  <SelectItem value="User">User</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Reason</Label>
              <Textarea
                value={cancelFormData.reason}
                onChange={(e) => setCancelFormData({ ...cancelFormData, reason: e.target.value })}
                className="bg-[var(--input-background)] border-border text-foreground min-h-[100px]"
                placeholder="Reason for cancellation..."
              />
            </div>

            {selectedAppointment?.paymentStatus !== "Unpaid" && (
              <div className="p-3 rounded-lg border border-border bg-[var(--input-background)]">
                <p className="text-sm mb-2">Payment Status: {selectedAppointment?.paymentStatus}</p>
                <Button variant="ghost" size="sm" className="text-accent hover:text-heading p-0">
                  <DollarSign className="h-4 w-4 mr-1" />
                  Process Refund
                </Button>
              </div>
            )}

            <div className="flex items-center justify-between p-3 rounded-lg border border-border">
              <Label>Notify user</Label>
              <Switch
                checked={cancelFormData.notifyUser}
                onCheckedChange={(checked) => setCancelFormData({ ...cancelFormData, notifyUser: checked })}
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="ghost"
              onClick={() => setIsCancelDialogOpen(false)}
              className="text-foreground hover:text-heading"
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirmCancel}
              className="bg-muted hover:bg-muted/80 text-heading"
            >
              Confirm Cancellation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}