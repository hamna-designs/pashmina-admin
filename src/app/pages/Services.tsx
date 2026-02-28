import { useState } from "react";
import { Plus, Search, Eye, Edit, Copy, Archive, X, Upload, Trash2 } from "lucide-react";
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

type Service = {
  id: number;
  name: string;
  category: string;
  duration: number;
  price: number;
  status: "Active" | "Inactive";
  archived?: boolean;
  shortDescription: string;
  fullDescription: string;
  benefits: string[];
  whatToExpect: string;
};

const mockServices: Service[] = [
  {
    id: 1,
    name: "Hydrafacial",
    category: "Hydration",
    duration: 60,
    price: 180,
    status: "Active",
    shortDescription: "Deep cleansing and hydration treatment",
    fullDescription: "A multi-step treatment that cleanses, exfoliates, extracts, and hydrates the skin using patented technology.",
    benefits: ["Deep hydration", "Improved skin texture", "Reduced fine lines", "Brightened complexion"],
    whatToExpect: "You'll experience a gentle, relaxing treatment with immediate visible results. No downtime required.",
  },
  {
    id: 2,
    name: "Microneedling",
    category: "Anti-Aging",
    duration: 90,
    price: 350,
    status: "Active",
    shortDescription: "Collagen induction therapy",
    fullDescription: "A minimally invasive procedure using fine needles to create micro-injuries that stimulate collagen production.",
    benefits: ["Reduces wrinkles", "Improves scars", "Firms skin", "Even skin tone"],
    whatToExpect: "Mild redness for 24-48 hours. Results appear gradually over several weeks.",
  },
  {
    id: 3,
    name: "Chemical Peel",
    category: "Skin",
    duration: 45,
    price: 150,
    status: "Active",
    shortDescription: "Exfoliating treatment for skin renewal",
    fullDescription: "A chemical solution is applied to remove the outer layers of skin, revealing fresher, smoother skin underneath.",
    benefits: ["Reduces sun damage", "Minimizes acne scars", "Evens skin tone", "Smooths texture"],
    whatToExpect: "Some peeling for 3-7 days. Sun protection is essential during recovery.",
  },
  {
    id: 4,
    name: "Laser Hair Removal",
    category: "Hair",
    duration: 30,
    price: 120,
    status: "Active",
    shortDescription: "Permanent hair reduction",
    fullDescription: "Uses concentrated light to target and destroy hair follicles for long-lasting hair reduction.",
    benefits: ["Long-lasting results", "Smooth skin", "No ingrown hairs", "Time-saving"],
    whatToExpect: "Mild redness for a few hours. Multiple sessions needed for optimal results.",
  },
  {
    id: 5,
    name: "LED Light Therapy",
    category: "Acne",
    duration: 30,
    price: 85,
    status: "Inactive",
    shortDescription: "Non-invasive skin rejuvenation",
    fullDescription: "Uses different wavelengths of light to treat various skin concerns including acne, inflammation, and aging.",
    benefits: ["Reduces acne", "Calms inflammation", "Boosts collagen", "No downtime"],
    whatToExpect: "Relaxing, painless treatment with cumulative benefits over multiple sessions.",
  },
];

const categories = ["Skin", "Hair", "Acne", "Anti-Aging", "Hydration", "Luxury Rituals"];

export function Services() {
  const [services, setServices] = useState<Service[]>(mockServices);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [activeTab, setActiveTab] = useState<"active" | "archived">("active");

  // Form state
  const [formData, setFormData] = useState<Partial<Service>>({
    name: "",
    category: "",
    duration: 0,
    price: 0,
    status: "Active",
    shortDescription: "",
    fullDescription: "",
    benefits: [""],
    whatToExpect: "",
  });

  const handleCreateNew = () => {
    setFormData({
      name: "",
      category: "",
      duration: 0,
      price: 0,
      status: "Active",
      shortDescription: "",
      fullDescription: "",
      benefits: [""],
      whatToExpect: "",
    });
    setEditingService(null);
    setIsCreateDialogOpen(true);
  };

  const handleEdit = (service: Service) => {
    setFormData(service);
    setEditingService(service);
    setIsCreateDialogOpen(true);
  };

  const handleDuplicate = (service: Service) => {
    const duplicated = {
      ...service,
      id: Math.max(...services.map(s => s.id)) + 1,
      name: `${service.name} (Copy)`,
    };
    setServices([...services, duplicated]);
    toast.success("Service duplicated successfully");
  };

  const handleArchive = (id: number) => {
    setServices(services.map(s => s.id === id ? { ...s, archived: true } : s));
    toast.success("Service archived");
  };

  const handleUnarchive = (id: number) => {
    setServices(services.map(s => s.id === id ? { ...s, archived: false } : s));
    toast.success("Service restored");
  };

  const handleSave = (publish: boolean = false) => {
    if (!formData.name || !formData.category) {
      toast.error("Please fill in required fields");
      return;
    }

    if (editingService) {
      setServices(services.map(s => s.id === editingService.id ? { ...formData as Service, id: editingService.id } : s));
      toast.success(`Service ${publish ? "published" : "saved"} successfully`);
    } else {
      const newService = {
        ...formData as Service,
        id: Math.max(...services.map(s => s.id)) + 1,
      };
      setServices([...services, newService]);
      toast.success(`Service ${publish ? "published" : "created"} successfully`);
    }
    setIsCreateDialogOpen(false);
  };

  const handleAddBenefit = () => {
    setFormData({
      ...formData,
      benefits: [...(formData.benefits || []), ""],
    });
  };

  const handleRemoveBenefit = (index: number) => {
    const newBenefits = formData.benefits?.filter((_, i) => i !== index) || [];
    setFormData({
      ...formData,
      benefits: newBenefits,
    });
  };

  const handleBenefitChange = (index: number, value: string) => {
    const newBenefits = [...(formData.benefits || [])];
    newBenefits[index] = value;
    setFormData({
      ...formData,
      benefits: newBenefits,
    });
  };

  const filteredServices = services.filter(service => {
    const matchesTab = activeTab === "active" ? !service.archived : service.archived;
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         service.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "all" || service.category === categoryFilter;
    const matchesStatus = statusFilter === "all" || service.status === statusFilter;
    return matchesTab && matchesSearch && matchesCategory && matchesStatus;
  });

  const activeCount = services.filter(s => !s.archived).length;
  const archivedCount = services.filter(s => s.archived).length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1>Services</h1>
          <p className="text-muted-foreground mt-1">Manage your aesthetic services and treatments.</p>
        </div>
        <Button
          onClick={handleCreateNew}
          className="bg-primary hover:bg-accent text-primary-foreground w-full sm:w-auto"
        >
          <Plus className="mr-2 h-4 w-4" />
          Create Service
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-border">
        <button
          onClick={() => setActiveTab("active")}
          className={`px-4 py-2 font-medium transition-colors relative ${
            activeTab === "active"
              ? "text-accent border-b-2 border-accent"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Active ({activeCount})
        </button>
        <button
          onClick={() => setActiveTab("archived")}
          className={`px-4 py-2 font-medium transition-colors relative ${
            activeTab === "archived"
              ? "text-accent border-b-2 border-accent"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Archived ({archivedCount})
        </button>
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
                placeholder="Search services..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-[var(--input-background)] border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>
          
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-full sm:w-[180px] bg-[var(--input-background)] border-border text-foreground">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map(cat => (
                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-[180px] bg-[var(--input-background)] border-border text-foreground">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="Inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Services Table */}
      <div
        className="rounded-xl border border-border backdrop-blur-xl overflow-hidden bg-card/60"
      >
        <div className="overflow-x-auto overflow-y-visible">
          <table className="w-full min-w-[640px]">
            <thead>
              <tr className="border-b border-border">
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Service Name</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Category</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Duration</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Price</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Status</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredServices.map((service) => (
                <tr
                  key={service.id}
                  className="border-b border-border/50 hover:bg-primary/5 transition-colors"
                >
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-heading font-medium text-sm sm:text-base">{service.name}</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-foreground text-sm sm:text-base">{service.category}</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-foreground text-sm sm:text-base">{service.duration} min</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-foreground text-sm sm:text-base">${service.price}</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 ${
                        service.status === "Active"
                          ? "bg-primary/20 text-accent"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {service.status}
                    </span>
                  </td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4">
                    <div className="flex flex-wrap gap-1 sm:gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(service)}
                        className="text-accent hover:text-heading hover:bg-primary/20"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDuplicate(service)}
                        className="text-primary hover:text-heading hover:bg-primary/20"
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                      {activeTab === "active" ? (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleArchive(service.id)}
                          className="text-muted-foreground hover:text-heading hover:bg-primary/20"
                        >
                          <Archive className="h-4 w-4" />
                        </Button>
                      ) : (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleUnarchive(service.id)}
                          className="text-accent hover:text-heading hover:bg-primary/20"
                          title="Restore"
                        >
                          <Archive className="h-4 w-4" />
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

      {/* Create/Edit Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="max-w-3xl w-[calc(100vw-2rem)] max-h-[90vh] overflow-y-auto bg-card border-border">
          <DialogHeader>
            <DialogTitle>
              {editingService ? "Edit Service" : "Create New Service"}
            </DialogTitle>
            <DialogDescription>
              {editingService ? "Edit the details of your service." : "Add a new service to your catalog."}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {/* Service Name */}
            <div className="space-y-2">
              <Label htmlFor="name">Service Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-[var(--input-background)] border-border text-foreground"
                placeholder="e.g., Hydrafacial"
              />
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                <SelectTrigger className="bg-[var(--input-background)] border-border text-foreground">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  {categories.map(cat => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Duration and Price */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="duration">Duration (minutes) *</Label>
                <Input
                  id="duration"
                  type="number"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) || 0 })}
                  className="bg-[var(--input-background)] border-border text-foreground"
                  placeholder="60"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Price ($) *</Label>
                <Input
                  id="price"
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) || 0 })}
                  className="bg-[var(--input-background)] border-border text-foreground"
                  placeholder="180"
                />
              </div>
            </div>

            {/* Short Description */}
            <div className="space-y-2">
              <Label htmlFor="shortDescription">Short Description</Label>
              <Input
                id="shortDescription"
                value={formData.shortDescription}
                onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                className="bg-[var(--input-background)] border-border text-foreground"
                placeholder="Brief description for listings"
              />
            </div>

            {/* Full Description */}
            <div className="space-y-2">
              <Label htmlFor="fullDescription">Full Description</Label>
              <Textarea
                id="fullDescription"
                value={formData.fullDescription}
                onChange={(e) => setFormData({ ...formData, fullDescription: e.target.value })}
                className="bg-[var(--input-background)] border-border text-foreground min-h-[100px]"
                placeholder="Detailed description of the service"
              />
            </div>

            {/* Benefits */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Benefits</Label>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleAddBenefit}
                  className="text-accent hover:text-heading"
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Add Benefit
                </Button>
              </div>
              {formData.benefits?.map((benefit, index) => (
                <div key={index} className="flex gap-2">
                  <Input
                    value={benefit}
                    onChange={(e) => handleBenefitChange(index, e.target.value)}
                    className="bg-[var(--input-background)] border-border text-foreground"
                    placeholder="e.g., Deep hydration"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => handleRemoveBenefit(index)}
                    className="text-muted-foreground hover:text-heading"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>

            {/* What to Expect */}
            <div className="space-y-2">
              <Label htmlFor="whatToExpect">What to Expect</Label>
              <Textarea
                id="whatToExpect"
                value={formData.whatToExpect}
                onChange={(e) => setFormData({ ...formData, whatToExpect: e.target.value })}
                className="bg-[var(--input-background)] border-border text-foreground min-h-[80px]"
                placeholder="What clients should expect during and after treatment"
              />
            </div>

            {/* Media Upload Placeholder */}
            <div className="space-y-2">
              <Label>Media</Label>
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                <p className="text-muted-foreground">Upload Cover Image & Gallery</p>
                <p className="text-sm text-muted-foreground mt-1">Click or drag files here</p>
              </div>
            </div>

            {/* Status Toggle */}
            <div className="flex items-center justify-between">
              <div>
                <Label>Status</Label>
                <p className="text-sm text-muted-foreground">Make this service visible to clients</p>
              </div>
              <Switch
                checked={formData.status === "Active"}
                onCheckedChange={(checked) => setFormData({ ...formData, status: checked ? "Active" : "Inactive" })}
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
              onClick={() => handleSave(false)}
              className="bg-secondary hover:bg-muted text-heading border border-border"
            >
              Save
            </Button>
            <Button
              onClick={() => handleSave(true)}
              className="bg-primary hover:bg-accent text-primary-foreground"
            >
              Save & Publish
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}