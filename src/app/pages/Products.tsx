import { useState } from "react";
import { Plus, Search, Edit, Archive, Upload, Trash2 } from "lucide-react";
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

type Product = {
  id: number;
  name: string;
  category: "Skincare" | "Haircare" | "Tools";
  price: number;
  stock: number;
  status: "Active" | "Inactive";
  archived?: boolean;
  description: string;
  keyIngredients: string[];
  howToUse: string;
  concernsAddressed: string[];
  ingredientFreeTags: string[];
  sku: string;
};

const mockProducts: Product[] = [
  {
    id: 1,
    name: "Hydrafacial Cleanser",
    category: "Skincare",
    price: 42,
    stock: 25,
    status: "Active",
    description: "Gentle yet effective cleanser formulated to deeply cleanse and hydrate the skin.",
    keyIngredients: ["Hyaluronic Acid", "Glycerin", "Vitamin E"],
    howToUse: "Apply to damp skin, massage gently in circular motions, and rinse thoroughly with lukewarm water. Use morning and evening.",
    concernsAddressed: ["Acne", "Hydration", "Sensitivity"],
    ingredientFreeTags: ["Sulfate-Free", "Paraben-Free"],
    sku: "HF-CLN-001",
  },
  {
    id: 2,
    name: "Retinol Serum 0.5%",
    category: "Skincare",
    price: 68,
    stock: 15,
    status: "Active",
    description: "Advanced retinol formula designed to reduce fine lines and improve skin texture.",
    keyIngredients: ["Retinol 0.5%", "Niacinamide", "Peptides"],
    howToUse: "Apply 2-3 drops to clean, dry skin in the evening. Follow with moisturizer. Start 2-3 times per week and gradually increase frequency.",
    concernsAddressed: ["Anti-Aging", "Pigmentation"],
    ingredientFreeTags: ["Fragrance-Free", "Paraben-Free"],
    sku: "RT-SRM-005",
  },
  {
    id: 3,
    name: "Peptide Complex",
    category: "Skincare",
    price: 85,
    stock: 8,
    status: "Active",
    description: "Multi-peptide treatment that targets signs of aging and promotes collagen production.",
    keyIngredients: ["Matrixyl 3000", "Argireline", "Copper Peptides"],
    howToUse: "Apply morning and evening before moisturizer. Can be layered with other serums.",
    concernsAddressed: ["Anti-Aging"],
    ingredientFreeTags: ["Fragrance-Free", "Sulfate-Free", "Paraben-Free"],
    sku: "PP-CMP-001",
  },
  {
    id: 4,
    name: "Nourishing Hair Mask",
    category: "Haircare",
    price: 38,
    stock: 12,
    status: "Active",
    description: "Deep conditioning treatment for damaged and dry hair.",
    keyIngredients: ["Argan Oil", "Keratin", "Shea Butter"],
    howToUse: "Apply generously to clean, damp hair. Leave on for 10-15 minutes, then rinse thoroughly. Use 1-2 times per week.",
    concernsAddressed: ["Hydration"],
    ingredientFreeTags: ["Sulfate-Free"],
    sku: "HR-MSK-001",
  },
  {
    id: 5,
    name: "Jade Facial Roller",
    category: "Tools",
    price: 32,
    stock: 20,
    status: "Active",
    description: "Natural jade stone roller for facial massage and lymphatic drainage.",
    keyIngredients: ["Natural Jade Stone"],
    howToUse: "Roll upward and outward on clean skin. Use with serum or facial oil for best results. Store in refrigerator for cooling effect.",
    concernsAddressed: ["Anti-Aging", "Sensitivity"],
    ingredientFreeTags: [],
    sku: "TL-RLR-001",
  },
  {
    id: 6,
    name: "Vitamin C Serum",
    category: "Skincare",
    price: 58,
    stock: 0,
    status: "Inactive",
    description: "Brightening serum with stabilized vitamin C to even skin tone.",
    keyIngredients: ["Vitamin C 15%", "Ferulic Acid", "Vitamin E"],
    howToUse: "Apply 3-4 drops to clean skin in the morning. Follow with SPF. Shake well before use.",
    concernsAddressed: ["Pigmentation", "Anti-Aging"],
    ingredientFreeTags: ["Paraben-Free"],
    sku: "VC-SRM-015",
  },
];

const categories = ["Skincare", "Haircare", "Tools"];
const concerns = ["Acne", "Anti-Aging", "Hydration", "Pigmentation", "Sensitivity", "Rosacea"];
const ingredientFreeTags = ["Fragrance-Free", "Sulfate-Free", "Paraben-Free"];

export function Products() {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [stockFilter, setStockFilter] = useState<string>("all");
  const [activeTab, setActiveTab] = useState<"active" | "archived">("active");

  // Form state
  const [formData, setFormData] = useState<Partial<Product>>({
    name: "",
    category: "Skincare",
    price: 0,
    stock: 0,
    status: "Active",
    description: "",
    keyIngredients: [""],
    howToUse: "",
    concernsAddressed: [],
    ingredientFreeTags: [],
    sku: "",
  });

  const handleCreateNew = () => {
    setFormData({
      name: "",
      category: "Skincare",
      price: 0,
      stock: 0,
      status: "Active",
      description: "",
      keyIngredients: [""],
      howToUse: "",
      concernsAddressed: [],
      ingredientFreeTags: [],
      sku: "",
    });
    setEditingProduct(null);
    setIsCreateDialogOpen(true);
  };

  const handleEdit = (product: Product) => {
    setFormData(product);
    setEditingProduct(product);
    setIsCreateDialogOpen(true);
  };

  const handleArchive = (id: number) => {
    setProducts(products.map(p => p.id === id ? { ...p, archived: true } : p));
    toast.success("Product archived");
  };

  const handleUnarchive = (id: number) => {
    setProducts(products.map(p => p.id === id ? { ...p, archived: false } : p));
    toast.success("Product restored");
  };

  const handleSave = (publish: boolean = false) => {
    if (!formData.name || !formData.category) {
      toast.error("Please fill in required fields");
      return;
    }

    if (editingProduct) {
      setProducts(products.map(p => p.id === editingProduct.id ? { ...formData as Product, id: editingProduct.id } : p));
      toast.success(`Product ${publish ? "published" : "saved"} successfully`);
    } else {
      const newProduct = {
        ...formData as Product,
        id: Math.max(...products.map(p => p.id)) + 1,
      };
      setProducts([...products, newProduct]);
      toast.success(`Product ${publish ? "published" : "created"} successfully`);
    }
    setIsCreateDialogOpen(false);
  };

  const handleAddIngredient = () => {
    setFormData({
      ...formData,
      keyIngredients: [...(formData.keyIngredients || []), ""],
    });
  };

  const handleRemoveIngredient = (index: number) => {
    const newIngredients = formData.keyIngredients?.filter((_, i) => i !== index) || [];
    setFormData({
      ...formData,
      keyIngredients: newIngredients,
    });
  };

  const handleIngredientChange = (index: number, value: string) => {
    const newIngredients = [...(formData.keyIngredients || [])];
    newIngredients[index] = value;
    setFormData({
      ...formData,
      keyIngredients: newIngredients,
    });
  };

  const toggleConcern = (concern: string) => {
    const current = formData.concernsAddressed || [];
    if (current.includes(concern)) {
      setFormData({
        ...formData,
        concernsAddressed: current.filter(c => c !== concern),
      });
    } else {
      setFormData({
        ...formData,
        concernsAddressed: [...current, concern],
      });
    }
  };

  const toggleIngredientFreeTag = (tag: string) => {
    const current = formData.ingredientFreeTags || [];
    if (current.includes(tag)) {
      setFormData({
        ...formData,
        ingredientFreeTags: current.filter(t => t !== tag),
      });
    } else {
      setFormData({
        ...formData,
        ingredientFreeTags: [...current, tag],
      });
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesTab = activeTab === "active" ? !product.archived : product.archived;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "all" || product.category === categoryFilter;
    const matchesStock = stockFilter === "all" || 
                        (stockFilter === "in-stock" && product.stock > 0) ||
                        (stockFilter === "out-of-stock" && product.stock === 0) ||
                        (stockFilter === "low-stock" && product.stock > 0 && product.stock <= 10);
    return matchesTab && matchesSearch && matchesCategory && matchesStock;
  });

  const activeCount = products.filter(p => !p.archived).length;
  const archivedCount = products.filter(p => p.archived).length;

  const getStockStatus = (stock: number) => {
    if (stock === 0) return { label: "Out of Stock", className: "bg-muted text-muted-foreground" };
    if (stock <= 10) return { label: "Low Stock", className: "bg-secondary text-foreground" };
    return { label: "In Stock", className: "bg-primary/20 text-accent" };
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1>Products</h1>
          <p className="text-muted-foreground mt-1">Manage your beauty and skincare product inventory.</p>
        </div>
        <Button
          onClick={handleCreateNew}
          className="bg-primary hover:bg-accent text-primary-foreground w-full sm:w-auto"
        >
          <Plus className="mr-2 h-4 w-4" />
          Create Product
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
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-[var(--input-background)] border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>
          
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-[180px] bg-[var(--input-background)] border-border text-foreground">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map(cat => (
                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={stockFilter} onValueChange={setStockFilter}>
            <SelectTrigger className="w-[180px] bg-[var(--input-background)] border-border text-foreground">
              <SelectValue placeholder="Stock Status" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem value="all">All Stock</SelectItem>
              <SelectItem value="in-stock">In Stock</SelectItem>
              <SelectItem value="low-stock">Low Stock</SelectItem>
              <SelectItem value="out-of-stock">Out of Stock</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Products Table */}
      <div
        className="rounded-xl border border-border backdrop-blur-xl overflow-hidden bg-card/60"
      >
        <div className="overflow-x-auto overflow-y-visible">
          <table className="w-full min-w-[680px]">
            <thead>
              <tr className="border-b border-border">
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Name</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Category</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Price</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Stock</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Status</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => {
                const stockStatus = getStockStatus(product.stock);
                return (
                  <tr
                    key={product.id}
                    className="border-b border-border/50 hover:bg-primary/5 transition-colors"
                  >
                    <td className="px-3 sm:px-6 py-3 sm:py-4 text-heading font-medium text-sm sm:text-base">{product.name}</td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 text-foreground text-sm sm:text-base">{product.category}</td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 text-foreground text-sm sm:text-base whitespace-nowrap">${product.price}</td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4">
                      <div className="flex items-center gap-2">
                        <span className="text-foreground">{product.stock}</span>
                        <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs ${stockStatus.className}`}>
                          {stockStatus.label}
                        </span>
                      </div>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4">
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 whitespace-nowrap ${
                          product.status === "Active"
                            ? "bg-primary/20 text-accent"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {product.status}
                      </span>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4">
                      <div className="flex flex-wrap gap-1 sm:gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEdit(product)}
                          className="text-accent hover:text-heading hover:bg-primary/20"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        {activeTab === "active" ? (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleArchive(product.id)}
                            className="text-muted-foreground hover:text-heading hover:bg-primary/20"
                          >
                            <Archive className="h-4 w-4" />
                          </Button>
                        ) : (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleUnarchive(product.id)}
                            className="text-accent hover:text-heading hover:bg-primary/20"
                            title="Restore"
                          >
                            <Archive className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create/Edit Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-card border-border">
          <DialogHeader>
            <DialogTitle>
              {editingProduct ? "Edit Product" : "Create New Product"}
            </DialogTitle>
            <DialogDescription>
              {editingProduct ? "Edit the product details below." : "Enter the product details below."}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {/* Product Name */}
            <div className="space-y-2">
              <Label htmlFor="name">Product Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-[var(--input-background)] border-border text-foreground"
                placeholder="e.g., Hydrafacial Cleanser"
              />
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select value={formData.category} onValueChange={(value: any) => setFormData({ ...formData, category: value })}>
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

            {/* Price */}
            <div className="space-y-2">
              <Label htmlFor="price">Price ($) *</Label>
              <Input
                id="price"
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                className="bg-[var(--input-background)] border-border text-foreground"
                placeholder="42.00"
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="bg-[var(--input-background)] border-border text-foreground min-h-[80px]"
                placeholder="Product description"
              />
            </div>

            {/* Key Ingredients */}
            <div className="space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <Label>Key Ingredients</Label>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleAddIngredient}
                  className="text-accent hover:text-heading"
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Add Ingredient
                </Button>
              </div>
              {formData.keyIngredients?.map((ingredient, index) => (
                <div key={index} className="flex gap-2">
                  <Input
                    value={ingredient}
                    onChange={(e) => handleIngredientChange(index, e.target.value)}
                    className="bg-[var(--input-background)] border-border text-foreground"
                    placeholder="e.g., Hyaluronic Acid"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => handleRemoveIngredient(index)}
                    className="text-muted-foreground hover:text-heading"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>

            {/* How to Use */}
            <div className="space-y-2">
              <Label htmlFor="howToUse">How to Use</Label>
              <Textarea
                id="howToUse"
                value={formData.howToUse}
                onChange={(e) => setFormData({ ...formData, howToUse: e.target.value })}
                className="bg-[var(--input-background)] border-border text-foreground min-h-[100px]"
                placeholder="Usage instructions for customers"
              />
            </div>

            {/* Concerns Addressed */}
            <div className="space-y-2">
              <Label>Concerns Addressed</Label>
              <div className="grid grid-cols-3 gap-2 p-4 rounded-lg border border-border bg-[var(--input-background)]">
                {concerns.map(concern => (
                  <label key={concern} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.concernsAddressed?.includes(concern) || false}
                      onChange={() => toggleConcern(concern)}
                      className="rounded border-border"
                    />
                    <span className="text-foreground">{concern}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Ingredient-Free Tags */}
            <div className="space-y-2">
              <Label>Ingredient-Free Tags</Label>
              <div className="flex flex-wrap gap-4 p-4 rounded-lg border border-border bg-[var(--input-background)]">
                {ingredientFreeTags.map(tag => (
                  <label key={tag} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.ingredientFreeTags?.includes(tag) || false}
                      onChange={() => toggleIngredientFreeTag(tag)}
                      className="rounded border-border"
                    />
                    <span className="text-foreground">{tag}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Inventory Section */}
            <div className="space-y-4 p-4 rounded-lg border border-border bg-[var(--input-background)]">
              <h3>Inventory</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="stock">Stock Quantity</Label>
                  <Input
                    id="stock"
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: parseInt(e.target.value) || 0 })}
                    className="bg-background border-border text-foreground"
                    placeholder="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sku">SKU</Label>
                  <Input
                    id="sku"
                    value={formData.sku}
                    onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                    className="bg-background border-border text-foreground"
                    placeholder="e.g., HF-CLN-001"
                  />
                </div>
              </div>
            </div>

            {/* Images Section */}
            <div className="space-y-2">
              <Label>Images</Label>
              <div className="space-y-3">
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                  <Upload className="h-6 w-6 mx-auto text-muted-foreground mb-2" />
                  <p className="text-muted-foreground">Main Product Image</p>
                  <p className="text-sm text-muted-foreground mt-1">Click or drag image here</p>
                </div>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                  <Upload className="h-6 w-6 mx-auto text-muted-foreground mb-2" />
                  <p className="text-muted-foreground">Gallery Images (Optional)</p>
                  <p className="text-sm text-muted-foreground mt-1">Upload multiple images</p>
                </div>
              </div>
            </div>

            {/* Status Toggle */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <Label>Status</Label>
                <p className="text-sm text-muted-foreground">Make this product visible to clients</p>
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