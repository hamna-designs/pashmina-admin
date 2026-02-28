import { useState } from "react";
import { Plus, Search, Edit, UserPlus, Archive, X, Trash2 } from "lucide-react";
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
  DialogDescription,
} from "../components/ui/dialog";
import { Switch } from "../components/ui/switch";
import { toast } from "sonner";

type RoutineItem = {
  id: string;
  description: string;
};

type TreatmentPlan = {
  id: number;
  name: string;
  targetConcern: string;
  durationWeeks: number;
  assignedUsersCount: number;
  status: "Active" | "Inactive";
  archived?: boolean;
  morningRoutine: RoutineItem[];
  eveningRoutine: RoutineItem[];
  weeklyTreatments: RoutineItem[];
  productRecommendations: string[];
  notesForStaff: string;
  notesForUser: string;
};

type User = {
  id: number;
  name: string;
  email: string;
};

const mockPlans: TreatmentPlan[] = [
  {
    id: 1,
    name: "Complete Acne Solution",
    targetConcern: "Acne",
    durationWeeks: 12,
    assignedUsersCount: 8,
    status: "Active",
    morningRoutine: [
      { id: "m1", description: "Gentle cleanser" },
      { id: "m2", description: "Vitamin C serum" },
      { id: "m3", description: "Moisturizer with SPF 30+" },
    ],
    eveningRoutine: [
      { id: "e1", description: "Oil-based cleanser" },
      { id: "e2", description: "Water-based cleanser" },
      { id: "e3", description: "Retinol serum" },
      { id: "e4", description: "Night cream" },
    ],
    weeklyTreatments: [
      { id: "w1", description: "Chemical peel (Week 1, 4, 8)" },
      { id: "w2", description: "LED light therapy (2x per week)" },
    ],
    productRecommendations: ["Hydrafacial Cleanser", "Retinol Serum 0.5%", "Niacinamide Moisturizer"],
    notesForStaff: "Monitor for retinol sensitivity during first 2 weeks",
    notesForUser: "Results typically visible after 4-6 weeks of consistent use",
  },
  {
    id: 2,
    name: "Anti-Aging Renewal",
    targetConcern: "Anti-Aging",
    durationWeeks: 16,
    assignedUsersCount: 12,
    status: "Active",
    morningRoutine: [
      { id: "m1", description: "Hydrating cleanser" },
      { id: "m2", description: "Peptide serum" },
      { id: "m3", description: "Eye cream" },
      { id: "m4", description: "SPF 50 sunscreen" },
    ],
    eveningRoutine: [
      { id: "e1", description: "Makeup remover" },
      { id: "e2", description: "Gentle cleanser" },
      { id: "e3", description: "Retinol treatment" },
      { id: "e4", description: "Rich night cream" },
    ],
    weeklyTreatments: [
      { id: "w1", description: "Microneedling (Every 4 weeks)" },
      { id: "w2", description: "Hydrating mask (2x per week)" },
    ],
    productRecommendations: ["Peptide Complex", "Retinol 1.0%", "Hyaluronic Acid Serum"],
    notesForStaff: "Check for improvement in fine lines at 8-week mark",
    notesForUser: "Consistency is key - don't skip the SPF!",
  },
  {
    id: 3,
    name: "Hydration Boost Protocol",
    targetConcern: "Hydration",
    durationWeeks: 8,
    assignedUsersCount: 5,
    status: "Active",
    morningRoutine: [
      { id: "m1", description: "Cream cleanser" },
      { id: "m2", description: "Hyaluronic acid serum" },
      { id: "m3", description: "Lightweight moisturizer" },
    ],
    eveningRoutine: [
      { id: "e1", description: "Micellar water" },
      { id: "e2", description: "Essence" },
      { id: "e3", description: "Sleeping mask" },
    ],
    weeklyTreatments: [
      { id: "w1", description: "Hydrafacial (Weekly for first 4 weeks)" },
    ],
    productRecommendations: ["Hyaluronic Essence", "Ceramide Cream", "Overnight Mask"],
    notesForStaff: "Great for seasonal dryness or post-treatment recovery",
    notesForUser: "Drink plenty of water to support skin hydration from within",
  },
];

const mockUsers: User[] = [
  { id: 1, name: "Sarah Johnson", email: "sarah.j@example.com" },
  { id: 2, name: "Emma Williams", email: "emma.w@example.com" },
  { id: 3, name: "Olivia Brown", email: "olivia.b@example.com" },
  { id: 4, name: "Ava Davis", email: "ava.d@example.com" },
  { id: 5, name: "Isabella Martinez", email: "isabella.m@example.com" },
];

const targetConcerns = ["Acne", "Anti-Aging", "Hydration", "Pigmentation", "Sensitivity", "Rosacea"];
const mockProducts = [
  "Hydrafacial Cleanser",
  "Retinol Serum 0.5%",
  "Retinol 1.0%",
  "Niacinamide Moisturizer",
  "Peptide Complex",
  "Hyaluronic Acid Serum",
  "Hyaluronic Essence",
  "Ceramide Cream",
  "Overnight Mask",
  "Vitamin C Serum",
  "SPF 50 Sunscreen",
];

export function TreatmentPlans() {
  const [plans, setPlans] = useState<TreatmentPlan[]>(mockPlans);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isAssignDialogOpen, setIsAssignDialogOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState<TreatmentPlan | null>(null);
  const [assigningPlan, setAssigningPlan] = useState<TreatmentPlan | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [activeTab, setActiveTab] = useState<"active" | "archived">("active");

  // Form state
  const [formData, setFormData] = useState<Partial<TreatmentPlan>>({
    name: "",
    targetConcern: "",
    durationWeeks: 0,
    status: "Active",
    morningRoutine: [{ id: "m1", description: "" }],
    eveningRoutine: [{ id: "e1", description: "" }],
    weeklyTreatments: [{ id: "w1", description: "" }],
    productRecommendations: [],
    notesForStaff: "",
    notesForUser: "",
    assignedUsersCount: 0,
  });

  // Assign dialog state
  const [assignFormData, setAssignFormData] = useState({
    userId: "",
    startDate: "",
    message: "",
  });
  const [userSearchQuery, setUserSearchQuery] = useState("");

  const handleCreateNew = () => {
    setFormData({
      name: "",
      targetConcern: "",
      durationWeeks: 8,
      status: "Active",
      morningRoutine: [{ id: "m1", description: "" }],
      eveningRoutine: [{ id: "e1", description: "" }],
      weeklyTreatments: [{ id: "w1", description: "" }],
      productRecommendations: [],
      notesForStaff: "",
      notesForUser: "",
      assignedUsersCount: 0,
    });
    setEditingPlan(null);
    setIsCreateDialogOpen(true);
  };

  const handleEdit = (plan: TreatmentPlan) => {
    setFormData(plan);
    setEditingPlan(plan);
    setIsCreateDialogOpen(true);
  };

  const handleArchive = (id: number) => {
    setPlans(plans.map(p => p.id === id ? { ...p, archived: true } : p));
    toast.success("Treatment plan archived");
  };

  const handleUnarchive = (id: number) => {
    setPlans(plans.map(p => p.id === id ? { ...p, archived: false } : p));
    toast.success("Treatment plan restored");
  };

  const handleSave = (publish: boolean = false) => {
    if (!formData.name || !formData.targetConcern) {
      toast.error("Please fill in required fields");
      return;
    }

    if (editingPlan) {
      setPlans(plans.map(p => p.id === editingPlan.id ? { ...formData as TreatmentPlan, id: editingPlan.id } : p));
      toast.success(`Treatment plan ${publish ? "published" : "saved"} successfully`);
    } else {
      const newPlan = {
        ...formData as TreatmentPlan,
        id: Math.max(...plans.map(p => p.id)) + 1,
      };
      setPlans([...plans, newPlan]);
      toast.success(`Treatment plan ${publish ? "published" : "created"} successfully`);
    }
    setIsCreateDialogOpen(false);
  };

  const handleAssignToPlan = (plan: TreatmentPlan) => {
    setAssigningPlan(plan);
    setAssignFormData({
      userId: "",
      startDate: "",
      message: "",
    });
    setUserSearchQuery("");
    setIsAssignDialogOpen(true);
  };

  const handleConfirmAssign = () => {
    if (!assignFormData.userId || !assignFormData.startDate) {
      toast.error("Please select a user and start date");
      return;
    }

    const selectedUser = mockUsers.find(u => u.id.toString() === assignFormData.userId);
    if (assigningPlan && selectedUser) {
      // Update assigned users count
      setPlans(plans.map(p => 
        p.id === assigningPlan.id 
          ? { ...p, assignedUsersCount: p.assignedUsersCount + 1 }
          : p
      ));
      toast.success(`Treatment plan assigned to ${selectedUser.name}`);
      setIsAssignDialogOpen(false);
    }
  };

  // Routine item handlers
  const addRoutineItem = (routineType: "morningRoutine" | "eveningRoutine" | "weeklyTreatments") => {
    const newId = `${routineType[0]}${(formData[routineType]?.length || 0) + 1}`;
    setFormData({
      ...formData,
      [routineType]: [...(formData[routineType] || []), { id: newId, description: "" }],
    });
  };

  const removeRoutineItem = (routineType: "morningRoutine" | "eveningRoutine" | "weeklyTreatments", id: string) => {
    setFormData({
      ...formData,
      [routineType]: formData[routineType]?.filter(item => item.id !== id) || [],
    });
  };

  const updateRoutineItem = (routineType: "morningRoutine" | "eveningRoutine" | "weeklyTreatments", id: string, description: string) => {
    setFormData({
      ...formData,
      [routineType]: formData[routineType]?.map(item => 
        item.id === id ? { ...item, description } : item
      ) || [],
    });
  };

  const toggleProductRecommendation = (product: string) => {
    const current = formData.productRecommendations || [];
    if (current.includes(product)) {
      setFormData({
        ...formData,
        productRecommendations: current.filter(p => p !== product),
      });
    } else {
      setFormData({
        ...formData,
        productRecommendations: [...current, product],
      });
    }
  };

  const filteredPlans = plans.filter(plan => {
    const matchesTab = activeTab === "active" ? !plan.archived : plan.archived;
    const matchesSearch = plan.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         plan.targetConcern.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || plan.status === statusFilter;
    return matchesTab && matchesSearch && matchesStatus;
  });

  const activeCount = plans.filter(p => !p.archived).length;
  const archivedCount = plans.filter(p => p.archived).length;

  const filteredUsers = mockUsers.filter(user =>
    user.name.toLowerCase().includes(userSearchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(userSearchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1>Treatment Plans</h1>
          <p className="text-muted-foreground mt-1">Create and manage customized treatment plans for your clients.</p>
        </div>
        <Button
          onClick={handleCreateNew}
          className="bg-primary hover:bg-accent text-primary-foreground w-full sm:w-auto"
        >
          <Plus className="mr-2 h-4 w-4" />
          Create Treatment Plan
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
        className="rounded-xl border border-border backdrop-blur-xl p-6 bg-card/60"
      >
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search treatment plans..."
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
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="Inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Treatment Plans Table */}
      <div
        className="rounded-xl border border-border backdrop-blur-xl overflow-hidden bg-card/60"
      >
        <div className="overflow-x-auto overflow-y-visible">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="border-b border-border">
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Plan Name</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Target Concern</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Duration</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Assigned Users</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Status</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPlans.map((plan) => (
                <tr
                  key={plan.id}
                  className="border-b border-border/50 hover:bg-primary/5 transition-colors"
                >
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-heading font-medium text-sm sm:text-base">{plan.name}</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-foreground text-sm sm:text-base">{plan.targetConcern}</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-foreground text-sm sm:text-base whitespace-nowrap">{plan.durationWeeks} weeks</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-foreground text-sm sm:text-base">{plan.assignedUsersCount}</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 ${
                        plan.status === "Active"
                          ? "bg-primary/20 text-accent"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {plan.status}
                    </span>
                  </td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4">
                    <div className="flex flex-wrap gap-1 sm:gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleAssignToPlan(plan)}
                        className="text-accent hover:text-heading hover:bg-primary/20"
                      >
                        <UserPlus className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(plan)}
                        className="text-primary hover:text-heading hover:bg-primary/20"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      {activeTab === "active" ? (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleArchive(plan.id)}
                          className="text-muted-foreground hover:text-heading hover:bg-primary/20"
                        >
                          <Archive className="h-4 w-4" />
                        </Button>
                      ) : (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleUnarchive(plan.id)}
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
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-card border-border">
          <DialogHeader>
            <DialogTitle>
              {editingPlan ? "Edit Treatment Plan" : "Create New Treatment Plan"}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {/* Plan Name */}
            <div className="space-y-2">
              <Label htmlFor="name">Plan Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-[var(--input-background)] border-border text-foreground"
                placeholder="e.g., Complete Acne Solution"
              />
            </div>

            {/* Target Concern and Duration */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="targetConcern">Target Concern *</Label>
                <Select value={formData.targetConcern} onValueChange={(value) => setFormData({ ...formData, targetConcern: value })}>
                  <SelectTrigger className="bg-[var(--input-background)] border-border text-foreground">
                    <SelectValue placeholder="Select concern" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    {targetConcerns.map(concern => (
                      <SelectItem key={concern} value={concern}>{concern}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="duration">Duration (weeks) *</Label>
                <Input
                  id="duration"
                  type="number"
                  value={formData.durationWeeks}
                  onChange={(e) => setFormData({ ...formData, durationWeeks: parseInt(e.target.value) || 0 })}
                  className="bg-[var(--input-background)] border-border text-foreground"
                  placeholder="8"
                />
              </div>
            </div>

            {/* Morning Routine */}
            <div className="space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <Label>Morning Routine</Label>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => addRoutineItem("morningRoutine")}
                  className="text-accent hover:text-heading"
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Add Step
                </Button>
              </div>
              {formData.morningRoutine?.map((item, index) => (
                <div key={item.id} className="flex gap-2">
                  <Input
                    value={item.description}
                    onChange={(e) => updateRoutineItem("morningRoutine", item.id, e.target.value)}
                    className="bg-[var(--input-background)] border-border text-foreground"
                    placeholder={`Step ${index + 1}`}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeRoutineItem("morningRoutine", item.id)}
                    className="text-muted-foreground hover:text-heading"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>

            {/* Evening Routine */}
            <div className="space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <Label>Evening Routine</Label>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => addRoutineItem("eveningRoutine")}
                  className="text-accent hover:text-heading"
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Add Step
                </Button>
              </div>
              {formData.eveningRoutine?.map((item, index) => (
                <div key={item.id} className="flex gap-2">
                  <Input
                    value={item.description}
                    onChange={(e) => updateRoutineItem("eveningRoutine", item.id, e.target.value)}
                    className="bg-[var(--input-background)] border-border text-foreground"
                    placeholder={`Step ${index + 1}`}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeRoutineItem("eveningRoutine", item.id)}
                    className="text-muted-foreground hover:text-heading"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>

            {/* Weekly Treatments */}
            <div className="space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <Label>Weekly Treatments</Label>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => addRoutineItem("weeklyTreatments")}
                  className="text-accent hover:text-heading"
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Add Treatment
                </Button>
              </div>
              {formData.weeklyTreatments?.map((item, index) => (
                <div key={item.id} className="flex gap-2">
                  <Input
                    value={item.description}
                    onChange={(e) => updateRoutineItem("weeklyTreatments", item.id, e.target.value)}
                    className="bg-[var(--input-background)] border-border text-foreground"
                    placeholder={`Treatment ${index + 1}`}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeRoutineItem("weeklyTreatments", item.id)}
                    className="text-muted-foreground hover:text-heading"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>

            {/* Product Recommendations */}
            <div className="space-y-2">
              <Label>Product Recommendations</Label>
              <div className="grid grid-cols-2 gap-2 p-4 rounded-lg border border-border bg-[var(--input-background)]">
                {mockProducts.map(product => (
                  <label key={product} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.productRecommendations?.includes(product) || false}
                      onChange={() => toggleProductRecommendation(product)}
                      className="rounded border-border"
                    />
                    <span className="text-foreground">{product}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Notes for Staff */}
            <div className="space-y-2">
              <Label htmlFor="notesForStaff">Notes for Staff (Internal Only)</Label>
              <Textarea
                id="notesForStaff"
                value={formData.notesForStaff}
                onChange={(e) => setFormData({ ...formData, notesForStaff: e.target.value })}
                className="bg-[var(--input-background)] border-border text-foreground min-h-[80px]"
                placeholder="Internal notes visible only to staff members"
              />
            </div>

            {/* Notes for User */}
            <div className="space-y-2">
              <Label htmlFor="notesForUser">Notes for User (Optional)</Label>
              <Textarea
                id="notesForUser"
                value={formData.notesForUser}
                onChange={(e) => setFormData({ ...formData, notesForUser: e.target.value })}
                className="bg-[var(--input-background)] border-border text-foreground min-h-[80px]"
                placeholder="Additional information or tips for the client"
              />
            </div>

            {/* Status Toggle */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <Label>Status</Label>
                <p className="text-sm text-muted-foreground">Make this treatment plan available</p>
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

      {/* Assign to User Dialog */}
      <Dialog open={isAssignDialogOpen} onOpenChange={setIsAssignDialogOpen}>
        <DialogContent className="max-w-lg bg-card border-border">
          <DialogHeader>
            <DialogTitle>
              Assign Treatment Plan to User
            </DialogTitle>
            {assigningPlan && (
              <p className="text-muted-foreground mt-2">Plan: {assigningPlan.name}</p>
            )}
          </DialogHeader>

          <div className="space-y-6 py-4">
            {/* User Search and Select */}
            <div className="space-y-2">
              <Label>Select User *</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search users..."
                  value={userSearchQuery}
                  onChange={(e) => setUserSearchQuery(e.target.value)}
                  className="pl-10 bg-[var(--input-background)] border-border text-foreground placeholder:text-muted-foreground"
                />
              </div>
              <div className="max-h-48 overflow-y-auto rounded-lg border border-border bg-[var(--input-background)] mt-2">
                {filteredUsers.map(user => (
                  <label
                    key={user.id}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-primary/5 cursor-pointer border-b border-border/50 last:border-0 transition-colors"
                  >
                    <input
                      type="radio"
                      name="user"
                      value={user.id}
                      checked={assignFormData.userId === user.id.toString()}
                      onChange={(e) => setAssignFormData({ ...assignFormData, userId: e.target.value })}
                      className="rounded-full"
                    />
                    <div className="flex-1">
                      <p className="text-heading font-medium">{user.name}</p>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Start Date */}
            <div className="space-y-2">
              <Label htmlFor="startDate">Start Date *</Label>
              <DateInput
                id="startDate"
                value={assignFormData.startDate}
                onChange={(e) => setAssignFormData({ ...assignFormData, startDate: e.target.value })}
                className="bg-[var(--input-background)] border-border text-foreground"
              />
            </div>

            {/* Optional Message */}
            <div className="space-y-2">
              <Label htmlFor="message">Optional Message to User</Label>
              <Textarea
                id="message"
                value={assignFormData.message}
                onChange={(e) => setAssignFormData({ ...assignFormData, message: e.target.value })}
                className="bg-[var(--input-background)] border-border text-foreground min-h-[100px]"
                placeholder="Add a personalized message for the client..."
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="ghost"
              onClick={() => setIsAssignDialogOpen(false)}
              className="text-foreground hover:text-heading"
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirmAssign}
              className="bg-primary hover:bg-accent text-primary-foreground"
            >
              Confirm Assignment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}