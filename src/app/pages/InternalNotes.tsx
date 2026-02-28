import { useState } from "react";
import { Plus, Search, Eye, Edit, Upload, Image as ImageIcon } from "lucide-react";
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

type InternalNote = {
  id: string;
  appointmentId: string;
  userId: string;
  userName: string;
  serviceId: number;
  serviceName: string;
  appointmentDate: string;
  status: "Draft" | "Final";
  hasImages: boolean;
  title: string;
  treatmentSummary: string;
  whatWasDone: string;
  productsUsed: string[];
  beforeImages: string[];
  afterImages: string[];
  showToUser: boolean;
  showBeforeAfterToUser: boolean;
  createdBy: string;
  createdDate: string;
};

type CompletedAppointment = {
  id: string;
  userId: string;
  userName: string;
  serviceId: number;
  serviceName: string;
  date: string;
  status: "Completed";
};

const mockCompletedAppointments: CompletedAppointment[] = [
  {
    id: "APT-2024-003",
    userId: "USR-003",
    userName: "Olivia Brown",
    serviceId: 3,
    serviceName: "Laser Hair Removal",
    date: "2024-01-10",
    status: "Completed",
  },
  {
    id: "APT-2024-002",
    userId: "USR-002",
    userName: "Emma Williams",
    serviceId: 2,
    serviceName: "Chemical Peel",
    date: "2024-02-20",
    status: "Completed",
  },
  {
    id: "APT-2024-007",
    userId: "USR-001",
    userName: "Sarah Johnson",
    serviceId: 1,
    serviceName: "Hydrafacial Treatment",
    date: "2024-02-15",
    status: "Completed",
  },
];

const mockInternalNotes: InternalNote[] = [
  {
    id: "NOTE-001",
    appointmentId: "APT-2024-003",
    userId: "USR-003",
    userName: "Olivia Brown",
    serviceId: 3,
    serviceName: "Laser Hair Removal",
    appointmentDate: "2024-01-10",
    status: "Final",
    hasImages: true,
    title: "First Laser Hair Removal Session",
    treatmentSummary: "Initial session targeting upper lip area. Client tolerated procedure well with minimal discomfort.",
    whatWasDone: "Applied numbing cream, performed laser treatment on upper lip area using 755nm alexandrite laser at 18J/cm². Total treatment time: 15 minutes. Applied cooling gel post-treatment.",
    productsUsed: ["Numbing Cream", "Cooling Gel", "SPF 50 Sunscreen"],
    beforeImages: ["before1.jpg", "before2.jpg"],
    afterImages: ["after1.jpg", "after2.jpg"],
    showToUser: true,
    showBeforeAfterToUser: true,
    createdBy: "Dr. Lisa Anderson",
    createdDate: "2024-01-10",
  },
  {
    id: "NOTE-002",
    appointmentId: "APT-2024-002",
    userId: "USR-002",
    userName: "Emma Williams",
    serviceId: 2,
    serviceName: "Chemical Peel",
    appointmentDate: "2024-02-20",
    status: "Final",
    hasImages: false,
    title: "Glycolic Acid Peel Treatment",
    treatmentSummary: "30% glycolic acid peel applied. Client experienced mild tingling. Good results expected in 5-7 days.",
    whatWasDone: "Cleansed skin thoroughly, applied 30% glycolic acid peel for 5 minutes, neutralized with baking soda solution, applied hydrating mask for 10 minutes, finished with moisturizer and SPF.",
    productsUsed: ["Glycolic Acid 30%", "Neutralizing Solution", "Hydrating Mask"],
    beforeImages: [],
    afterImages: [],
    showToUser: false,
    showBeforeAfterToUser: false,
    createdBy: "Emma Thompson",
    createdDate: "2024-02-20",
  },
  {
    id: "NOTE-003",
    appointmentId: "APT-2024-007",
    userId: "USR-001",
    userName: "Sarah Johnson",
    serviceId: 1,
    serviceName: "Hydrafacial Treatment",
    appointmentDate: "2024-02-15",
    status: "Draft",
    hasImages: true,
    title: "Deep Cleansing Hydrafacial",
    treatmentSummary: "Standard hydrafacial with extraction focus. Some congestion noted in T-zone.",
    whatWasDone: "Performed 4-step hydrafacial: cleanse & exfoliate, acid peel, extractions, hydration serum infusion. LED light therapy for 10 minutes.",
    productsUsed: ["Hydrafacial Cleanser", "Glycolic Acid Solution", "Hyaluronic Acid Serum"],
    beforeImages: ["before.jpg"],
    afterImages: ["after.jpg"],
    showToUser: false,
    showBeforeAfterToUser: false,
    createdBy: "Emma Thompson",
    createdDate: "2024-02-15",
  },
];

const mockProducts = [
  "Numbing Cream",
  "Cooling Gel",
  "SPF 50 Sunscreen",
  "Glycolic Acid 30%",
  "Neutralizing Solution",
  "Hydrating Mask",
  "Hydrafacial Cleanser",
  "Glycolic Acid Solution",
  "Hyaluronic Acid Serum",
  "Retinol Serum",
  "Vitamin C Serum",
];

export function InternalNotes() {
  const [notes, setNotes] = useState<InternalNote[]>(mockInternalNotes);
  const [isFormDialogOpen, setIsFormDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<InternalNote | null>(null);
  const [viewingNote, setViewingNote] = useState<InternalNote | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [serviceFilter, setServiceFilter] = useState<string>("all");
  const [userFilter, setUserFilter] = useState<string>("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [hasImagesFilter, setHasImagesFilter] = useState(false);

  // Form state
  const [formData, setFormData] = useState<Partial<InternalNote>>({
    appointmentId: "",
    userId: "",
    userName: "",
    serviceId: 0,
    serviceName: "",
    appointmentDate: "",
    status: "Draft",
    hasImages: false,
    title: "",
    treatmentSummary: "",
    whatWasDone: "",
    productsUsed: [],
    beforeImages: [],
    afterImages: [],
    showToUser: false,
    showBeforeAfterToUser: false,
  });

  const handleCreateNew = () => {
    setFormData({
      appointmentId: "",
      userId: "",
      userName: "",
      serviceId: 0,
      serviceName: "",
      appointmentDate: "",
      status: "Draft",
      hasImages: false,
      title: "",
      treatmentSummary: "",
      whatWasDone: "",
      productsUsed: [],
      beforeImages: [],
      afterImages: [],
      showToUser: false,
      showBeforeAfterToUser: false,
    });
    setEditingNote(null);
    setIsFormDialogOpen(true);
  };

  const handleEdit = (note: InternalNote) => {
    setFormData(note);
    setEditingNote(note);
    setIsFormDialogOpen(true);
  };

  const handleView = (note: InternalNote) => {
    setViewingNote(note);
    setIsViewDialogOpen(true);
  };

  const handleAppointmentSelect = (appointmentId: string) => {
    const appointment = mockCompletedAppointments.find(a => a.id === appointmentId);
    if (appointment) {
      setFormData({
        ...formData,
        appointmentId: appointment.id,
        userId: appointment.userId,
        userName: appointment.userName,
        serviceId: appointment.serviceId,
        serviceName: appointment.serviceName,
        appointmentDate: appointment.date,
      });
    }
  };

  const handleSave = (publish: boolean = false) => {
    if (!formData.appointmentId || !formData.title) {
      toast.error("Please fill in required fields");
      return;
    }

    const hasImages = (formData.beforeImages && formData.beforeImages.length > 0) || 
                     (formData.afterImages && formData.afterImages.length > 0);

    if (editingNote) {
      setNotes(notes.map(n => n.id === editingNote.id 
        ? { 
            ...formData as InternalNote, 
            id: editingNote.id,
            status: publish ? "Final" : formData.status || "Draft",
            hasImages,
            createdBy: editingNote.createdBy,
            createdDate: editingNote.createdDate,
          } 
        : n
      ));
      toast.success(`Internal note ${publish ? "published" : "saved"} successfully`);
    } else {
      const newNote: InternalNote = {
        ...formData as InternalNote,
        id: `NOTE-${String(notes.length + 1).padStart(3, '0')}`,
        status: publish ? "Final" : "Draft",
        hasImages,
        createdBy: "Current Admin",
        createdDate: new Date().toISOString().split('T')[0],
      };
      setNotes([...notes, newNote]);
      toast.success(`Internal note ${publish ? "published" : "created"} successfully`);
    }
    setIsFormDialogOpen(false);
  };

  const toggleProduct = (product: string) => {
    const current = formData.productsUsed || [];
    if (current.includes(product)) {
      setFormData({
        ...formData,
        productsUsed: current.filter(p => p !== product),
      });
    } else {
      setFormData({
        ...formData,
        productsUsed: [...current, product],
      });
    }
  };

  const filteredNotes = notes.filter(note => {
    const matchesSearch = note.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         note.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         note.serviceName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         note.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesService = serviceFilter === "all" || note.serviceName === serviceFilter;
    const matchesUser = userFilter === "all" || note.userName === userFilter;
    const matchesDateFrom = !dateFrom || new Date(note.appointmentDate) >= new Date(dateFrom);
    const matchesDateTo = !dateTo || new Date(note.appointmentDate) <= new Date(dateTo);
    const matchesHasImages = !hasImagesFilter || note.hasImages;
    
    return matchesSearch && matchesService && matchesUser && matchesDateFrom && matchesDateTo && matchesHasImages;
  });

  // Get unique services and users for filters
  const uniqueServices = Array.from(new Set(notes.map(n => n.serviceName)));
  const uniqueUsers = Array.from(new Set(notes.map(n => n.userName)));

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1>Internal Notes</h1>
          <p className="text-muted-foreground mt-1">Document treatment notes and before/after records for completed services.</p>
        </div>
        <Button
          onClick={handleCreateNew}
          className="bg-primary hover:bg-accent text-primary-foreground w-full sm:w-auto"
        >
          <Plus className="mr-2 h-4 w-4" />
          Create Note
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
                  placeholder="Search by note ID, user name, or service..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-[var(--input-background)] border-border text-foreground placeholder:text-muted-foreground"
                />
              </div>
            </div>

            <Select value={serviceFilter} onValueChange={setServiceFilter}>
              <SelectTrigger className="w-[200px] bg-[var(--input-background)] border-border text-foreground">
                <SelectValue placeholder="Service" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="all">All Services</SelectItem>
                {uniqueServices.map(service => (
                  <SelectItem key={service} value={service}>{service}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={userFilter} onValueChange={setUserFilter}>
              <SelectTrigger className="w-[200px] bg-[var(--input-background)] border-border text-foreground">
                <SelectValue placeholder="User" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="all">All Users</SelectItem>
                {uniqueUsers.map(user => (
                  <SelectItem key={user} value={user}>{user}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap gap-4 items-stretch sm:items-end">
            <div className="flex-1 min-w-0 w-full sm:min-w-[140px]">
              <Label htmlFor="dateFrom" className="text-muted-foreground text-sm mb-2 block">From Date</Label>
              <DateInput
                id="dateFrom"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="w-full min-w-0 bg-[var(--input-background)] border-border text-foreground"
              />
            </div>
            <div className="flex-1 min-w-0 w-full sm:min-w-[140px]">
              <Label htmlFor="dateTo" className="text-muted-foreground text-sm mb-2 block">To Date</Label>
              <DateInput
                id="dateTo"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="w-full min-w-0 bg-[var(--input-background)] border-border text-foreground"
              />
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-[var(--input-background)] w-full sm:w-auto shrink-0">
              <input
                type="checkbox"
                id="hasImages"
                checked={hasImagesFilter}
                onChange={(e) => setHasImagesFilter(e.target.checked)}
                className="rounded border-border"
              />
              <Label htmlFor="hasImages" className="text-foreground cursor-pointer">Has Images Only</Label>
            </div>
          </div>
        </div>
      </div>

      {/* Notes Table */}
      <div
        className="rounded-xl border border-border backdrop-blur-xl overflow-hidden bg-card/60"
      >
        <div className="overflow-x-auto overflow-y-visible">
          <table className="w-full min-w-[720px]">
            <thead>
              <tr className="border-b border-border">
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Note ID</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">User</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Service</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Appointment Date</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Status</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Has Images</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredNotes.map((note) => (
                <tr
                  key={note.id}
                  className="border-b border-border/50 hover:bg-primary/5 transition-colors"
                >
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-heading font-mono text-sm whitespace-nowrap">{note.id}</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-heading font-medium text-sm sm:text-base">{note.userName}</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-foreground text-sm sm:text-base">{note.serviceName}</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-foreground text-sm sm:text-base whitespace-nowrap">
                    {new Date(note.appointmentDate).toLocaleDateString()}
                  </td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 whitespace-nowrap ${
                        note.status === "Final"
                          ? "bg-primary/20 text-accent"
                          : "bg-secondary text-foreground"
                      }`}
                    >
                      {note.status}
                    </span>
                  </td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4">
                    {note.hasImages ? (
                      <ImageIcon className="h-5 w-5 text-accent" />
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4">
                    <div className="flex flex-wrap gap-1 sm:gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleView(note)}
                        className="text-accent hover:text-heading hover:bg-primary/20"
                        title="View"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(note)}
                        className="text-primary hover:text-heading hover:bg-primary/20"
                        title="Edit"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create/Edit Note Dialog */}
      <Dialog open={isFormDialogOpen} onOpenChange={setIsFormDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-card border-border">
          <DialogHeader>
            <DialogTitle>
              {editingNote ? "Edit Internal Note" : "Create Internal Note"}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {/* Link to Appointment */}
            <div className="space-y-2">
              <Label>Link to Appointment *</Label>
              <Select 
                value={formData.appointmentId} 
                onValueChange={handleAppointmentSelect}
                disabled={!!editingNote}
              >
                <SelectTrigger className="bg-[var(--input-background)] border-border text-foreground">
                  <SelectValue placeholder="Select a completed appointment" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  {mockCompletedAppointments.map(apt => (
                    <SelectItem key={apt.id} value={apt.id}>
                      {apt.id} - {apt.userName} - {apt.serviceName} ({new Date(apt.date).toLocaleDateString()})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Auto-filled User and Service */}
            {formData.appointmentId && (
              <div className="p-4 rounded-lg border border-border bg-[var(--input-background)]">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">User</p>
                    <p className="text-heading">{formData.userName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Service</p>
                    <p className="text-heading">{formData.serviceName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Appointment Date</p>
                    <p className="text-heading">{formData.appointmentDate && new Date(formData.appointmentDate).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Note Title */}
            <div className="space-y-2">
              <Label>Note Title *</Label>
              <Input
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="bg-[var(--input-background)] border-border text-foreground"
                placeholder="e.g., First Laser Hair Removal Session"
              />
            </div>

            {/* Treatment Summary */}
            <div className="space-y-2">
              <Label>Treatment Summary</Label>
              <Textarea
                value={formData.treatmentSummary}
                onChange={(e) => setFormData({ ...formData, treatmentSummary: e.target.value })}
                className="bg-[var(--input-background)] border-border text-foreground min-h-[80px]"
                placeholder="Brief summary of the treatment session"
              />
            </div>

            {/* What Was Done */}
            <div className="space-y-2">
              <Label>What Was Done</Label>
              <Textarea
                value={formData.whatWasDone}
                onChange={(e) => setFormData({ ...formData, whatWasDone: e.target.value })}
                className="bg-[var(--input-background)] border-border text-foreground min-h-[120px]"
                placeholder="Detailed description of procedures, techniques, and steps performed"
              />
            </div>

            {/* Products Used */}
            <div className="space-y-2">
              <Label>Products Used</Label>
              <div className="grid grid-cols-2 gap-2 p-4 rounded-lg border border-border bg-[var(--input-background)]">
                {mockProducts.map(product => (
                  <label key={product} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.productsUsed?.includes(product) || false}
                      onChange={() => toggleProduct(product)}
                      className="rounded border-border"
                    />
                    <span className="text-foreground">{product}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Before Images Upload */}
            <div className="space-y-2">
              <Label>Before Images</Label>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                <Upload className="h-6 w-6 mx-auto text-muted-foreground mb-2" />
                <p className="text-muted-foreground">Upload Before Photos</p>
                <p className="text-sm text-muted-foreground mt-1">Click or drag multiple images here</p>
                {formData.beforeImages && formData.beforeImages.length > 0 && (
                  <p className="text-sm text-accent mt-2">{formData.beforeImages.length} image(s) uploaded</p>
                )}
              </div>
            </div>

            {/* After Images Upload */}
            <div className="space-y-2">
              <Label>After Images</Label>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                <Upload className="h-6 w-6 mx-auto text-muted-foreground mb-2" />
                <p className="text-muted-foreground">Upload After Photos</p>
                <p className="text-sm text-muted-foreground mt-1">Click or drag multiple images here</p>
                {formData.afterImages && formData.afterImages.length > 0 && (
                  <p className="text-sm text-accent mt-2">{formData.afterImages.length} image(s) uploaded</p>
                )}
              </div>
            </div>

            {/* Visibility Toggles */}
            <div className="p-4 rounded-lg border border-border bg-[var(--input-background)] space-y-4">
              <h3>Visibility Settings</h3>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <Label>Show note to user</Label>
                  <p className="text-sm text-muted-foreground">User can view treatment notes</p>
                </div>
                <Switch
                  checked={formData.showToUser}
                  onCheckedChange={(checked) => setFormData({ ...formData, showToUser: checked })}
                />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <Label>Show before/after images to user</Label>
                  <p className="text-sm text-muted-foreground">User can view before/after photos</p>
                </div>
                <Switch
                  checked={formData.showBeforeAfterToUser}
                  onCheckedChange={(checked) => setFormData({ ...formData, showBeforeAfterToUser: checked })}
                />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="ghost"
              onClick={() => setIsFormDialogOpen(false)}
              className="text-foreground hover:text-heading"
            >
              Cancel
            </Button>
            <Button
              onClick={() => handleSave(false)}
              className="bg-muted hover:bg-muted/80 text-heading border border-border"
            >
              Save Draft
            </Button>
            <Button
              onClick={() => handleSave(true)}
              className="bg-primary hover:bg-accent text-primary-foreground"
            >
              Publish
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Note Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-card border-border">
          {viewingNote && (
            <>
              <DialogHeader>
                <DialogTitle className="text-heading">{viewingNote.title}</DialogTitle>
                <p className="text-muted-foreground mt-1">{viewingNote.id} - {viewingNote.serviceName}</p>
              </DialogHeader>

              <div className="space-y-6 py-4">
                {/* Appointment Info */}
                <div className="p-4 rounded-lg border border-border bg-[var(--input-background)]">
                  <h3 className="text-heading mb-3">Appointment Information</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">User</p>
                      <p className="text-foreground">{viewingNote.userName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Service</p>
                      <p className="text-foreground">{viewingNote.serviceName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Date</p>
                      <p className="text-foreground">{new Date(viewingNote.appointmentDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Appointment ID</p>
                      <p className="text-heading font-mono text-sm">{viewingNote.appointmentId}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Status</p>
                      <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm ${
                        viewingNote.status === "Final"
                          ? "bg-primary/20 text-accent"
                          : "bg-muted/50 text-muted-foreground"
                      }`}>
                        {viewingNote.status}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Created By</p>
                      <p className="text-foreground">{viewingNote.createdBy}</p>
                    </div>
                  </div>
                </div>

                {/* Treatment Summary */}
                <div className="p-4 rounded-lg border border-border bg-[var(--input-background)]">
                  <h3 className="text-heading mb-2">Treatment Summary</h3>
                  <p className="text-foreground">{viewingNote.treatmentSummary}</p>
                </div>

                {/* What Was Done */}
                <div className="p-4 rounded-lg border border-border bg-[var(--input-background)]">
                  <h3 className="text-heading mb-2">What Was Done</h3>
                  <p className="text-foreground">{viewingNote.whatWasDone}</p>
                </div>

                {/* Products Used */}
                {viewingNote.productsUsed.length > 0 && (
                  <div className="p-4 rounded-lg border border-border bg-[var(--input-background)]">
                    <h3 className="text-heading mb-2">Products Used</h3>
                    <div className="flex flex-wrap gap-2">
                      {viewingNote.productsUsed.map(product => (
                        <span key={product} className="inline-flex items-center rounded-full px-3 py-1 bg-primary/10 text-foreground">
                          {product}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Before/After Images */}
                {viewingNote.hasImages && (
                  <div className="p-4 rounded-lg border border-border bg-[var(--input-background)]">
                    <h3 className="text-heading mb-3">Before & After Images</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground mb-2">Before</p>
                        <div className="grid grid-cols-2 gap-2">
                          {viewingNote.beforeImages.map((img, index) => (
                            <div key={index} className="aspect-square bg-muted rounded-lg flex items-center justify-center">
                              <ImageIcon className="h-8 w-8 text-muted-foreground" />
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-2">After</p>
                        <div className="grid grid-cols-2 gap-2">
                          {viewingNote.afterImages.map((img, index) => (
                            <div key={index} className="aspect-square bg-muted rounded-lg flex items-center justify-center">
                              <ImageIcon className="h-8 w-8 text-muted-foreground" />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Visibility Settings */}
                <div className="p-4 rounded-lg border border-border bg-[var(--input-background)]">
                  <h3 className="text-heading mb-3">Visibility Settings</h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${viewingNote.showToUser ? "bg-accent" : "bg-muted-foreground"}`} />
                      <span className="text-foreground">
                        {viewingNote.showToUser ? "Visible to user" : "Hidden from user"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${viewingNote.showBeforeAfterToUser ? "bg-accent" : "bg-muted-foreground"}`} />
                      <span className="text-foreground">
                        {viewingNote.showBeforeAfterToUser ? "Before/after images visible to user" : "Before/after images hidden from user"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <DialogFooter>
                <Button
                  onClick={() => {
                    setIsViewDialogOpen(false);
                    handleEdit(viewingNote);
                  }}
                  className="bg-primary hover:bg-accent text-primary-foreground"
                >
                  <Edit className="mr-2 h-4 w-4" />
                  Edit Note
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}