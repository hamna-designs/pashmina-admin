import { useState } from "react";
import { useNavigate } from "react-router";
import { Plus, Search, Eye, Edit, Ban, Trash2, UserCheck, X } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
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
  DialogDescription,
} from "../components/ui/dialog";
import { Switch } from "../components/ui/switch";
import { toast } from "sonner";

type StaffStatus = "Active" | "Inactive" | "On Leave";

type StaffMember = {
  id: string;
  fullName: string;
  role: string;
  email: string;
  phone: string;
  assignedServicesCount: number;
  upcomingAppointmentsCount: number;
  status: StaffStatus;
  profilePhoto?: string;
  bio?: string;
  assignedServices?: string[];
  workingDays?: {
    monday: boolean;
    tuesday: boolean;
    wednesday: boolean;
    thursday: boolean;
    friday: boolean;
    saturday: boolean;
    sunday: boolean;
  };
  startTime?: string;
  endTime?: string;
  breakTime?: string;
  notes?: string;
};

type StaffFormData = {
  fullName: string;
  role: string;
  email: string;
  phone: string;
  bio: string;
  status: StaffStatus;
  assignedServices: string[];
  workingDays: {
    monday: boolean;
    tuesday: boolean;
    wednesday: boolean;
    thursday: boolean;
    friday: boolean;
    saturday: boolean;
    sunday: boolean;
  };
  startTime: string;
  endTime: string;
  breakTime: string;
  notes: string;
};

const mockStaff: StaffMember[] = [
  {
    id: "STF-001",
    fullName: "Jessica Martinez",
    role: "Senior Aesthetician",
    email: "jessica.m@pashmina.com",
    phone: "(555) 234-5678",
    assignedServicesCount: 8,
    upcomingAppointmentsCount: 12,
    status: "Active",
  },
  {
    id: "STF-002",
    fullName: "Amanda Chen",
    role: "Hair Specialist",
    email: "amanda.c@pashmina.com",
    phone: "(555) 345-6789",
    assignedServicesCount: 5,
    upcomingAppointmentsCount: 7,
    status: "Active",
  },
  {
    id: "STF-003",
    fullName: "Rachel Thompson",
    role: "Junior Aesthetician",
    email: "rachel.t@pashmina.com",
    phone: "(555) 456-7890",
    assignedServicesCount: 6,
    upcomingAppointmentsCount: 0,
    status: "On Leave",
  },
  {
    id: "STF-004",
    fullName: "Sophia Rodriguez",
    role: "Consultant",
    email: "sophia.r@pashmina.com",
    phone: "(555) 567-8901",
    assignedServicesCount: 4,
    upcomingAppointmentsCount: 5,
    status: "Active",
  },
];

const availableServices = [
  { id: "SRV-001", name: "Hydrafacial Treatment" },
  { id: "SRV-002", name: "Chemical Peel" },
  { id: "SRV-003", name: "Microdermabrasion" },
  { id: "SRV-004", name: "Laser Hair Removal" },
  { id: "SRV-005", name: "Botox Injections" },
  { id: "SRV-006", name: "Dermal Fillers" },
  { id: "SRV-007", name: "Hair Coloring" },
  { id: "SRV-008", name: "Anti-Aging Facial" },
];

const roleOptions = [
  "Senior Aesthetician",
  "Junior Aesthetician",
  "Hair Specialist",
  "Consultant",
  "Admin Assistant",
];

export function Staff() {
  const navigate = useNavigate();
  const [staff, setStaff] = useState<StaffMember[]>(mockStaff);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [isDeactivateDialogOpen, setIsDeactivateDialogOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);
  const [deactivateId, setDeactivateId] = useState<string | null>(null);
  const [isAddStaffDialogOpen, setIsAddStaffDialogOpen] = useState(false);
  const [isEditStaffDialogOpen, setIsEditStaffDialogOpen] = useState(false);
  const [isViewStaffDialogOpen, setIsViewStaffDialogOpen] = useState(false);
  const [viewingStaff, setViewingStaff] = useState<StaffMember | null>(null);

  const [formData, setFormData] = useState<StaffFormData>({
    fullName: "",
    role: "",
    email: "",
    phone: "",
    bio: "",
    status: "Active",
    assignedServices: [],
    workingDays: {
      monday: true,
      tuesday: true,
      wednesday: true,
      thursday: true,
      friday: true,
      saturday: false,
      sunday: false,
    },
    startTime: "09:00",
    endTime: "17:00",
    breakTime: "12:00-13:00",
    notes: "",
  });

  const handleAddStaff = () => {
    setFormData({
      fullName: "",
      role: "",
      email: "",
      phone: "",
      bio: "",
      status: "Active",
      assignedServices: [],
      workingDays: {
        monday: true,
        tuesday: true,
        wednesday: true,
        thursday: true,
        friday: true,
        saturday: false,
        sunday: false,
      },
      startTime: "09:00",
      endTime: "17:00",
      breakTime: "12:00-13:00",
      notes: "",
    });
    setIsAddStaffDialogOpen(true);
  };

  const handleViewStaff = (id: string) => {
    const staffMember = staff.find(s => s.id === id);
    if (staffMember) {
      setViewingStaff(staffMember);
      setIsViewStaffDialogOpen(true);
    }
  };

  const handleEditStaff = (id: string) => {
    const staffMember = staff.find(s => s.id === id);
    if (staffMember) {
      setFormData({
        fullName: staffMember.fullName,
        role: staffMember.role,
        email: staffMember.email,
        phone: staffMember.phone,
        bio: staffMember.bio || "",
        status: staffMember.status,
        assignedServices: staffMember.assignedServices || [],
        workingDays: {
          monday: true,
          tuesday: true,
          wednesday: true,
          thursday: true,
          friday: true,
          saturday: false,
          sunday: false,
        },
        startTime: "09:00",
        endTime: "17:00",
        breakTime: "12:00-13:00",
        notes: staffMember.notes || "",
      });
      setIsEditStaffDialogOpen(true);
    }
  };

  const handleDeactivate = (id: string) => {
    setDeactivateId(id);
    setIsDeactivateDialogOpen(true);
  };

  const confirmDeactivate = () => {
    if (deactivateId) {
      setStaff(staff.map(s => 
        s.id === deactivateId 
          ? { ...s, status: "Inactive" } 
          : s
      ));
      toast.success(`${staff.find(s => s.id === deactivateId)?.fullName} deactivated successfully`);
      setIsDeactivateDialogOpen(false);
      setDeactivateId(null);
    }
  };

  const handleDeleteClick = (member: StaffMember) => {
    setSelectedStaff(member);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (selectedStaff) {
      setStaff(staff.filter(s => s.id !== selectedStaff.id));
      toast.success(`${selectedStaff.fullName} deleted successfully`);
      setDeleteDialogOpen(false);
      setSelectedStaff(null);
    }
  };

  const handleToggleService = (serviceId: string) => {
    if (formData.assignedServices.includes(serviceId)) {
      setFormData({
        ...formData,
        assignedServices: formData.assignedServices.filter(s => s !== serviceId),
      });
    } else {
      setFormData({
        ...formData,
        assignedServices: [...formData.assignedServices, serviceId],
      });
    }
  };

  const handleWorkingDayToggle = (day: keyof typeof formData.workingDays) => {
    setFormData({
      ...formData,
      workingDays: {
        ...formData.workingDays,
        [day]: !formData.workingDays[day],
      },
    });
  };

  const handleSaveStaff = () => {
    if (!formData.fullName.trim()) {
      toast.error("Please enter full name");
      return;
    }
    if (!formData.email.trim()) {
      toast.error("Please enter email");
      return;
    }
    if (!formData.role.trim()) {
      toast.error("Please select a role");
      return;
    }

    const newStaffMember: StaffMember = {
      id: `STF-${String(staff.length + 1).padStart(3, '0')}`,
      fullName: formData.fullName,
      role: formData.role,
      email: formData.email,
      phone: formData.phone,
      assignedServicesCount: formData.assignedServices.length,
      upcomingAppointmentsCount: 0,
      status: formData.status,
      bio: formData.bio,
      assignedServices: formData.assignedServices,
      workingDays: formData.workingDays,
      startTime: formData.startTime,
      endTime: formData.endTime,
      breakTime: formData.breakTime,
      notes: formData.notes,
    };

    setStaff([...staff, newStaffMember]);
    toast.success(`${formData.fullName} added successfully`);
    setIsAddStaffDialogOpen(false);
  };

  const filteredStaff = staff.filter(member => {
    const matchesSearch = 
      member.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.phone.includes(searchQuery) ||
      member.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === "all" || member.role === roleFilter;
    const matchesStatus = statusFilter === "all" || member.status === statusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="mb-2">Staff Management</h1>
        <p className="text-foreground">Manage staff members, assign services, and track appointments</p>
      </div>

      {/* Filters and Actions */}
      <div className="rounded-xl border border-border backdrop-blur-xl p-6 bg-card/60">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search by name, email, or role..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-[var(--input-background)] border-border text-foreground placeholder:text-muted-foreground"
            />
          </div>

          <Select value={roleFilter} onValueChange={setRoleFilter}>
            <SelectTrigger className="w-[200px] bg-[var(--input-background)] border-border text-foreground">
              <SelectValue placeholder="Filter by Role" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem value="all">All Roles</SelectItem>
              <SelectItem value="Senior Aesthetician">Senior Aesthetician</SelectItem>
              <SelectItem value="Junior Aesthetician">Junior Aesthetician</SelectItem>
              <SelectItem value="Hair Specialist">Hair Specialist</SelectItem>
              <SelectItem value="Consultant">Consultant</SelectItem>
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px] bg-[var(--input-background)] border-border text-foreground">
              <SelectValue placeholder="Filter by Status" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="Inactive">Inactive</SelectItem>
              <SelectItem value="On Leave">On Leave</SelectItem>
            </SelectContent>
          </Select>

          <Button 
            onClick={handleAddStaff}
            className="bg-primary hover:bg-accent text-primary-foreground w-full sm:w-auto"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Staff Member
          </Button>
        </div>
      </div>

      {/* Staff Table */}
      <div className="rounded-xl border border-border backdrop-blur-xl overflow-hidden bg-card/60">
        <div className="overflow-x-auto overflow-y-visible">
          <table className="w-full min-w-[900px]">
            <thead className="border-b border-border">
              <tr>
                <th className="text-left px-3 sm:px-4 py-3 sm:py-4 text-muted-foreground font-medium text-sm sm:text-base whitespace-nowrap">Staff ID</th>
                <th className="text-left px-3 sm:px-4 py-3 sm:py-4 text-muted-foreground font-medium text-sm sm:text-base whitespace-nowrap">Full Name</th>
                <th className="text-left px-3 sm:px-4 py-3 sm:py-4 text-muted-foreground font-medium text-sm sm:text-base whitespace-nowrap">Role / Title</th>
                <th className="text-left px-3 sm:px-4 py-3 sm:py-4 text-muted-foreground font-medium text-sm sm:text-base whitespace-nowrap">Email</th>
                <th className="text-left px-3 sm:px-4 py-3 sm:py-4 text-muted-foreground font-medium text-sm sm:text-base whitespace-nowrap">Phone</th>
                <th className="text-left px-3 sm:px-4 py-3 sm:py-4 text-muted-foreground font-medium text-sm sm:text-base whitespace-nowrap">Services</th>
                <th className="text-left px-3 sm:px-4 py-3 sm:py-4 text-muted-foreground font-medium text-sm sm:text-base whitespace-nowrap">Upcoming</th>
                <th className="text-left px-3 sm:px-4 py-3 sm:py-4 text-muted-foreground font-medium text-sm sm:text-base whitespace-nowrap">Status</th>
                <th className="text-left px-3 sm:px-4 py-3 sm:py-4 text-muted-foreground font-medium text-sm sm:text-base whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStaff.length === 0 ? (
                <tr>
                  <td colSpan={9} className="p-8 text-center text-muted-foreground">
                    No staff members found
                  </td>
                </tr>
              ) : (
                filteredStaff.map((member) => (
                  <tr key={member.id} className="border-b border-border/50 hover:bg-primary/5 transition-colors">
                    <td className="px-3 sm:px-4 py-3 sm:py-4 text-foreground font-mono text-sm whitespace-nowrap">{member.id}</td>
                    <td className="px-3 sm:px-4 py-3 sm:py-4 text-heading font-medium text-sm sm:text-base">{member.fullName}</td>
                    <td className="px-3 sm:px-4 py-3 sm:py-4 text-foreground text-sm sm:text-base">{member.role}</td>
                    <td className="px-3 sm:px-4 py-3 sm:py-4 text-foreground text-sm sm:text-base max-w-[140px] truncate">{member.email}</td>
                    <td className="px-3 sm:px-4 py-3 sm:py-4 text-foreground text-sm sm:text-base whitespace-nowrap">{member.phone}</td>
                    <td className="px-3 sm:px-4 py-3 sm:py-4 text-foreground text-sm sm:text-base">{member.assignedServicesCount}</td>
                    <td className="px-3 sm:px-4 py-3 sm:py-4 text-foreground text-sm sm:text-base">{member.upcomingAppointmentsCount}</td>
                    <td className="px-3 sm:px-4 py-3 sm:py-4">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-sm ${
                          member.status === "Active"
                            ? "bg-primary/20 text-accent"
                            : member.status === "On Leave"
                            ? "bg-secondary text-foreground"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {member.status}
                      </span>
                    </td>
                    <td className="px-3 sm:px-4 py-3 sm:py-4">
                      <div className="flex flex-wrap gap-1 sm:gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleViewStaff(member.id)}
                          className="text-accent hover:text-heading hover:bg-primary/20"
                          title="View Details"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditStaff(member.id)}
                          className="text-primary hover:text-heading hover:bg-primary/20"
                          title="Edit"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeactivate(member.id)}
                          className="text-muted-foreground hover:text-heading hover:bg-primary/20"
                          title="Deactivate"
                        >
                          <Ban className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-[#F5F2F7]">Delete Staff Member</DialogTitle>
            <DialogDescription className="text-[#B7B1C2]">
              Are you sure you want to delete {selectedStaff?.fullName}? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleConfirmDelete}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Deactivate Confirmation Dialog */}
      <Dialog open={isDeactivateDialogOpen} onOpenChange={setIsDeactivateDialogOpen}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle>Deactivate Staff Member</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Are you sure you want to deactivate this staff member? They will no longer be able to access the system or be assigned to new appointments.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button 
              variant="ghost" 
              onClick={() => setIsDeactivateDialogOpen(false)}
              className="text-foreground hover:text-heading"
            >
              Cancel
            </Button>
            <Button 
              onClick={confirmDeactivate}
              className="bg-muted hover:bg-muted/80 text-heading"
            >
              Deactivate
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Staff Member Dialog */}
      <Dialog open={isAddStaffDialogOpen} onOpenChange={setIsAddStaffDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-heading">Add Staff Member</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Create a new staff member profile with their details, assigned services, and working schedule.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {/* Basic Information */}
            <div className="space-y-4">
              <h3 className="text-heading">Basic Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Full Name *</Label>
                  <Input
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="bg-[var(--input-background)] border-border text-foreground"
                    placeholder="e.g., Jessica Martinez"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Role / Title *</Label>
                  <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value })}>
                    <SelectTrigger className="bg-[var(--input-background)] border-border text-foreground">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      {roleOptions.map(role => (
                        <SelectItem key={role} value={role}>{role}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Email *</Label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-[var(--input-background)] border-border text-foreground"
                    placeholder="email@pashmina.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Phone</Label>
                  <Input
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="bg-[var(--input-background)] border-border text-foreground"
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground">Bio / Description</Label>
                <Textarea
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  className="bg-[var(--input-background)] border-border text-foreground min-h-[80px]"
                  placeholder="Brief description about the staff member..."
                />
              </div>
            </div>

            {/* Assigned Services */}
            <div className="space-y-4">
              <h3 className="text-heading">Assigned Services</h3>
              <div className="grid grid-cols-2 gap-2 p-4 rounded-lg border border-border bg-[var(--input-background)]">
                {availableServices.map(service => (
                  <label key={service.id} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.assignedServices.includes(service.id)}
                      onChange={() => handleToggleService(service.id)}
                      className="rounded border-border"
                    />
                    <span className="text-foreground">{service.name}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Working Days & Hours */}
            <div className="space-y-4">
              <h3 className="text-heading">Working Schedule</h3>
              <div>
                <Label className="text-muted-foreground mb-2 block">Working Days</Label>
                <div className="flex flex-wrap gap-2">
                  {Object.keys(formData.workingDays).map(day => (
                    <button
                      key={day}
                      onClick={() => handleWorkingDayToggle(day as keyof typeof formData.workingDays)}
                      className={`px-4 py-2 rounded-lg border transition-colors ${
                        formData.workingDays[day as keyof typeof formData.workingDays]
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-[var(--input-background)] text-foreground border-border"
                      }`}
                    >
                      {day.charAt(0).toUpperCase() + day.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Start Time</Label>
                  <Input
                    type="time"
                    value={formData.startTime}
                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                    className="bg-[var(--input-background)] border-border text-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">End Time</Label>
                  <Input
                    type="time"
                    value={formData.endTime}
                    onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                    className="bg-[var(--input-background)] border-border text-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Break Time</Label>
                  <Input
                    value={formData.breakTime}
                    onChange={(e) => setFormData({ ...formData, breakTime: e.target.value })}
                    className="bg-[var(--input-background)] border-border text-foreground"
                    placeholder="12:00-13:00"
                  />
                </div>
              </div>
            </div>

            {/* Additional Notes */}
            <div className="space-y-2">
              <Label className="text-muted-foreground">Internal Notes</Label>
              <Textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="bg-[var(--input-background)] border-border text-foreground min-h-[80px]"
                placeholder="Any additional notes or special requirements..."
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="ghost"
              onClick={() => setIsAddStaffDialogOpen(false)}
              className="text-foreground hover:text-heading"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveStaff}
              className="bg-primary hover:bg-accent text-primary-foreground"
            >
              Add Staff Member
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Staff Member Dialog */}
      <Dialog open={isEditStaffDialogOpen} onOpenChange={setIsEditStaffDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-heading">Edit Staff Member</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Update staff member information, assigned services, and working schedule.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {/* Basic Information */}
            <div className="space-y-4">
              <h3 className="text-heading">Basic Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Full Name *</Label>
                  <Input
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="bg-[var(--input-background)] border-border text-foreground"
                    placeholder="e.g., Jessica Martinez"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Role / Title *</Label>
                  <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value })}>
                    <SelectTrigger className="bg-[var(--input-background)] border-border text-foreground">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      {roleOptions.map(role => (
                        <SelectItem key={role} value={role}>{role}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Email *</Label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-[var(--input-background)] border-border text-foreground"
                    placeholder="email@pashmina.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Phone</Label>
                  <Input
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="bg-[var(--input-background)] border-border text-foreground"
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground">Bio / Description</Label>
                <Textarea
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  className="bg-[var(--input-background)] border-border text-foreground min-h-[80px]"
                  placeholder="Brief description about the staff member..."
                />
              </div>
            </div>

            {/* Assigned Services */}
            <div className="space-y-4">
              <h3 className="text-heading">Assigned Services</h3>
              <div className="grid grid-cols-2 gap-2 p-4 rounded-lg border border-border bg-[var(--input-background)]">
                {availableServices.map(service => (
                  <label key={service.id} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.assignedServices.includes(service.id)}
                      onChange={() => handleToggleService(service.id)}
                      className="rounded border-border"
                    />
                    <span className="text-foreground">{service.name}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Working Days & Hours */}
            <div className="space-y-4">
              <h3 className="text-heading">Working Schedule</h3>
              <div>
                <Label className="text-muted-foreground mb-2 block">Working Days</Label>
                <div className="flex flex-wrap gap-2">
                  {Object.keys(formData.workingDays).map(day => (
                    <button
                      key={day}
                      onClick={() => handleWorkingDayToggle(day as keyof typeof formData.workingDays)}
                      className={`px-4 py-2 rounded-lg border transition-colors ${
                        formData.workingDays[day as keyof typeof formData.workingDays]
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-[var(--input-background)] text-foreground border-border"
                      }`}
                    >
                      {day.charAt(0).toUpperCase() + day.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Start Time</Label>
                  <Input
                    type="time"
                    value={formData.startTime}
                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                    className="bg-[var(--input-background)] border-border text-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">End Time</Label>
                  <Input
                    type="time"
                    value={formData.endTime}
                    onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                    className="bg-[var(--input-background)] border-border text-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Break Time</Label>
                  <Input
                    value={formData.breakTime}
                    onChange={(e) => setFormData({ ...formData, breakTime: e.target.value })}
                    className="bg-[var(--input-background)] border-border text-foreground"
                    placeholder="12:00-13:00"
                  />
                </div>
              </div>
            </div>

            {/* Additional Notes */}
            <div className="space-y-2">
              <Label className="text-muted-foreground">Internal Notes</Label>
              <Textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="bg-[var(--input-background)] border-border text-foreground min-h-[80px]"
                placeholder="Any additional notes or special requirements..."
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="ghost"
              onClick={() => setIsEditStaffDialogOpen(false)}
              className="text-foreground hover:text-heading"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveStaff}
              className="bg-primary hover:bg-accent text-primary-foreground"
            >
              Add Staff Member
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Staff Member Dialog */}
      <Dialog open={isViewStaffDialogOpen} onOpenChange={setIsViewStaffDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-heading">View Staff Member</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              View detailed information about this staff member.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {/* Basic Information */}
            <div className="space-y-4">
              <h3 className="text-heading">Basic Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Full Name *</Label>
                  <Input
                    value={viewingStaff?.fullName || ""}
                    className="bg-[var(--input-background)] border-border text-foreground"
                    placeholder="e.g., Jessica Martinez"
                    readOnly
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Role / Title *</Label>
                  <Select value={viewingStaff?.role || ""} disabled>
                    <SelectTrigger className="bg-[var(--input-background)] border-border text-foreground">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      {roleOptions.map(role => (
                        <SelectItem key={role} value={role}>{role}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Email *</Label>
                  <Input
                    type="email"
                    value={viewingStaff?.email || ""}
                    className="bg-[var(--input-background)] border-border text-foreground"
                    placeholder="email@pashmina.com"
                    readOnly
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Phone</Label>
                  <Input
                    value={viewingStaff?.phone || ""}
                    className="bg-[var(--input-background)] border-border text-foreground"
                    placeholder="(555) 123-4567"
                    readOnly
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground">Bio / Description</Label>
                <Textarea
                  value={viewingStaff?.bio || ""}
                  className="bg-[var(--input-background)] border-border text-foreground min-h-[80px]"
                  placeholder="Brief description about the staff member..."
                  readOnly
                />
              </div>
            </div>

            {/* Assigned Services */}
            <div className="space-y-4">
              <h3 className="text-heading">Assigned Services</h3>
              <div className="grid grid-cols-2 gap-2 p-4 rounded-lg border border-border bg-[var(--input-background)]">
                {availableServices.map(service => (
                  <label key={service.id} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={viewingStaff?.assignedServices?.includes(service.id) || false}
                      className="rounded border-border"
                      readOnly
                    />
                    <span className="text-foreground">{service.name}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Working Days & Hours */}
            <div className="space-y-4">
              <h3 className="text-heading">Working Schedule</h3>
              <div>
                <Label className="text-muted-foreground mb-2 block">Working Days</Label>
                <div className="flex flex-wrap gap-2">
                  {Object.keys(viewingStaff?.workingDays || {}).map(day => (
                    <button
                      key={day}
                      className={`px-4 py-2 rounded-lg border transition-colors ${
                        viewingStaff?.workingDays[day as keyof typeof viewingStaff.workingDays]
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-[var(--input-background)] text-foreground border-border"
                      }`}
                      readOnly
                    >
                      {day.charAt(0).toUpperCase() + day.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Start Time</Label>
                  <Input
                    type="time"
                    value={viewingStaff?.startTime || ""}
                    className="bg-[var(--input-background)] border-border text-foreground"
                    readOnly
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">End Time</Label>
                  <Input
                    type="time"
                    value={viewingStaff?.endTime || ""}
                    className="bg-[var(--input-background)] border-border text-foreground"
                    readOnly
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Break Time</Label>
                  <Input
                    value={viewingStaff?.breakTime || ""}
                    className="bg-[var(--input-background)] border-border text-foreground"
                    placeholder="12:00-13:00"
                    readOnly
                  />
                </div>
              </div>
            </div>

            {/* Additional Notes */}
            <div className="space-y-2">
              <Label className="text-muted-foreground">Internal Notes</Label>
              <Textarea
                value={viewingStaff?.notes || ""}
                className="bg-[var(--input-background)] border-border text-foreground min-h-[80px]"
                placeholder="Any additional notes or special requirements..."
                readOnly
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="ghost"
              onClick={() => setIsViewStaffDialogOpen(false)}
              className="text-foreground hover:text-heading"
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}