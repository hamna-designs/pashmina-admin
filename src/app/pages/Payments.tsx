import { useState } from "react";
import { useNavigate } from "react-router";
import { Search, Eye, DollarSign, RefreshCw } from "lucide-react";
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
import { toast } from "sonner";

type PaymentType = "Deposit" | "Full" | "Product";
type PaymentStatus = "Paid" | "Pending" | "Failed" | "Refunded";
type PaymentMethod = "Credit Card" | "Debit Card" | "Cash" | "Bank Transfer" | "PayPal";

type Payment = {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  relatedType: "Appointment" | "Order";
  relatedId: string;
  relatedDescription: string;
  amount: number;
  type: PaymentType;
  status: PaymentStatus;
  method: PaymentMethod;
  date: string;
  transactionId: string;
  amountBreakdown?: {
    subtotal: number;
    tax?: number;
    discount?: number;
    total: number;
  };
  statusHistory: { status: PaymentStatus; timestamp: string; note?: string }[];
};

const mockPayments: Payment[] = [
  {
    id: "PAY-2024-001",
    userId: "USR-001",
    userName: "Sarah Johnson",
    userEmail: "sarah.j@example.com",
    relatedType: "Appointment",
    relatedId: "APT-2024-001",
    relatedDescription: "Hydrafacial Treatment",
    amount: 75,
    type: "Deposit",
    status: "Paid",
    method: "Credit Card",
    date: "2024-03-10",
    transactionId: "TXN-CHG-001234",
    amountBreakdown: {
      subtotal: 75,
      total: 75,
    },
    statusHistory: [
      { status: "Pending", timestamp: "2024-03-10 09:30 AM" },
      { status: "Paid", timestamp: "2024-03-10 09:32 AM", note: "Payment processed successfully" },
    ],
  },
  {
    id: "PAY-2024-002",
    userId: "USR-002",
    userName: "Emma Williams",
    userEmail: "emma.w@example.com",
    relatedType: "Appointment",
    relatedId: "APT-2024-002",
    relatedDescription: "Chemical Peel",
    amount: 120,
    type: "Full",
    status: "Paid",
    method: "Debit Card",
    date: "2024-02-20",
    transactionId: "TXN-CHG-001189",
    amountBreakdown: {
      subtotal: 120,
      tax: 0,
      total: 120,
    },
    statusHistory: [
      { status: "Pending", timestamp: "2024-02-20 01:00 PM" },
      { status: "Paid", timestamp: "2024-02-20 01:02 PM", note: "Payment processed successfully" },
    ],
  },
  {
    id: "PAY-2024-003",
    userId: "USR-003",
    userName: "Olivia Brown",
    userEmail: "olivia.b@example.com",
    relatedType: "Appointment",
    relatedId: "APT-2024-003",
    relatedDescription: "Laser Hair Removal",
    amount: 250,
    type: "Full",
    status: "Paid",
    method: "Credit Card",
    date: "2024-01-10",
    transactionId: "TXN-CHG-001067",
    amountBreakdown: {
      subtotal: 250,
      total: 250,
    },
    statusHistory: [
      { status: "Pending", timestamp: "2024-01-10 10:00 AM" },
      { status: "Paid", timestamp: "2024-01-10 10:03 AM", note: "Payment processed successfully" },
    ],
  },
  {
    id: "PAY-2024-004",
    userId: "USR-001",
    userName: "Sarah Johnson",
    userEmail: "sarah.j@example.com",
    relatedType: "Order",
    relatedId: "ORD-2024-001",
    relatedDescription: "Hydrafacial Cleanser, Retinol Serum 0.5%",
    amount: 110,
    type: "Product",
    status: "Paid",
    method: "PayPal",
    date: "2024-03-05",
    transactionId: "TXN-PP-789456",
    amountBreakdown: {
      subtotal: 110,
      total: 110,
    },
    statusHistory: [
      { status: "Pending", timestamp: "2024-03-05 03:15 PM" },
      { status: "Paid", timestamp: "2024-03-05 03:16 PM", note: "PayPal payment confirmed" },
    ],
  },
  {
    id: "PAY-2024-005",
    userId: "USR-004",
    userName: "Ava Davis",
    userEmail: "ava.d@example.com",
    relatedType: "Appointment",
    relatedId: "APT-2024-008",
    relatedDescription: "Microneedling Session",
    amount: 100,
    type: "Deposit",
    status: "Pending",
    method: "Credit Card",
    date: "2024-03-12",
    transactionId: "TXN-CHG-001245",
    amountBreakdown: {
      subtotal: 100,
      total: 100,
    },
    statusHistory: [
      { status: "Pending", timestamp: "2024-03-12 02:30 PM", note: "Awaiting payment confirmation" },
    ],
  },
  {
    id: "PAY-2024-006",
    userId: "USR-002",
    userName: "Emma Williams",
    userEmail: "emma.w@example.com",
    relatedType: "Order",
    relatedId: "ORD-2024-005",
    relatedDescription: "Peptide Complex, Vitamin C Serum",
    amount: 143,
    type: "Product",
    status: "Refunded",
    method: "Credit Card",
    date: "2024-02-15",
    transactionId: "TXN-CHG-001123",
    amountBreakdown: {
      subtotal: 143,
      total: 143,
    },
    statusHistory: [
      { status: "Pending", timestamp: "2024-02-15 11:00 AM" },
      { status: "Paid", timestamp: "2024-02-15 11:02 AM", note: "Payment processed successfully" },
      { status: "Refunded", timestamp: "2024-02-18 09:15 AM", note: "Customer requested refund - product not suitable" },
    ],
  },
];

export function Payments() {
  const navigate = useNavigate();
  const [payments, setPayments] = useState<Payment[]>(mockPayments);
  const [isRefundDialogOpen, setIsRefundDialogOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [methodFilter, setMethodFilter] = useState<string>("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  // Refund form
  const [refundFormData, setRefundFormData] = useState({
    reason: "",
    amount: 0,
    notifyUser: true,
  });

  const handleViewDetails = (payment: Payment) => {
    navigate(`/payments/${payment.id}`);
  };

  const handleOpenRefund = (payment: Payment) => {
    setSelectedPayment(payment);
    setRefundFormData({
      reason: "",
      amount: payment.amount,
      notifyUser: true,
    });
    setIsRefundDialogOpen(true);
  };

  const handleConfirmRefund = () => {
    if (!refundFormData.reason.trim()) {
      toast.error("Please provide a reason for the refund");
      return;
    }

    if (selectedPayment) {
      setPayments(payments.map(p => 
        p.id === selectedPayment.id 
          ? { 
              ...p, 
              status: "Refunded",
              statusHistory: [
                ...p.statusHistory,
                { 
                  status: "Refunded", 
                  timestamp: new Date().toLocaleString(),
                  note: refundFormData.reason
                }
              ]
            }
          : p
      ));
      toast.success(`Refund of $${refundFormData.amount} processed successfully`);
      setIsRefundDialogOpen(false);
      if (isRefundDialogOpen) {
        setSelectedPayment({
          ...selectedPayment,
          status: "Refunded",
          statusHistory: [
            ...selectedPayment.statusHistory,
            { 
              status: "Refunded", 
              timestamp: new Date().toLocaleString(),
              note: refundFormData.reason
            }
          ]
        });
      }
    }
  };

  const filteredPayments = payments.filter(payment => {
    const matchesSearch = payment.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         payment.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         payment.userEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         payment.transactionId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || payment.status === statusFilter;
    const matchesType = typeFilter === "all" || payment.type === typeFilter;
    const matchesMethod = methodFilter === "all" || payment.method === methodFilter;
    const matchesDateFrom = !dateFrom || new Date(payment.date) >= new Date(dateFrom);
    const matchesDateTo = !dateTo || new Date(payment.date) <= new Date(dateTo);
    
    return matchesSearch && matchesStatus && matchesType && matchesMethod && matchesDateFrom && matchesDateTo;
  });

  const getStatusBadgeClass = (status: PaymentStatus) => {
    const colors: Record<PaymentStatus, string> = {
      "Paid": "bg-primary/20 text-accent",
      "Pending": "bg-secondary text-foreground",
      "Failed": "bg-muted text-muted-foreground",
      "Refunded": "bg-muted text-muted-foreground",
    };
    return colors[status] || "bg-muted text-muted-foreground";
  };

  const getTypeBadgeClass = (type: PaymentType) => {
    const colors: Record<PaymentType, string> = {
      "Deposit": "bg-secondary text-foreground",
      "Full": "bg-primary/10 text-accent",
      "Product": "bg-primary/10 text-foreground",
    };
    return colors[type] || "bg-muted text-muted-foreground";
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1>Payments</h1>
          <p className="text-muted-foreground mt-1">View and manage payment transactions.</p>
        </div>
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
                  placeholder="Search by payment ID, user, or related item..."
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
                <SelectItem value="Paid">Paid</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Failed">Failed</SelectItem>
                <SelectItem value="Refunded">Refunded</SelectItem>
              </SelectContent>
            </Select>

            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-[180px] bg-[var(--input-background)] border-border text-foreground">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Deposit">Deposit</SelectItem>
                <SelectItem value="Full">Full Payment</SelectItem>
                <SelectItem value="Product">Product</SelectItem>
              </SelectContent>
            </Select>

            <Select value={methodFilter} onValueChange={setMethodFilter}>
              <SelectTrigger className="w-[180px] bg-[var(--input-background)] border-border text-foreground">
                <SelectValue placeholder="Method" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="all">All Methods</SelectItem>
                <SelectItem value="Credit Card">Credit Card</SelectItem>
                <SelectItem value="Debit Card">Debit Card</SelectItem>
                <SelectItem value="Cash">Cash</SelectItem>
                <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
                <SelectItem value="PayPal">PayPal</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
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
          </div>
        </div>
      </div>

      {/* Payments Table */}
      <div
        className="rounded-xl border border-border backdrop-blur-xl overflow-hidden bg-card/60"
      >
        <div className="overflow-x-auto overflow-y-visible">
          <table className="w-full min-w-[900px]">
            <thead>
              <tr className="border-b border-border">
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Payment ID</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">User</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Related To</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Amount</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Type</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Status</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Method</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Date</th>
                <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-muted-foreground text-sm sm:text-base whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayments.map((payment) => (
                <tr
                  key={payment.id}
                  className="border-b border-border/50 hover:bg-primary/5 transition-colors"
                >
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-heading font-mono text-sm whitespace-nowrap">{payment.id}</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4">
                    <div className="min-w-[100px]">
                      <p className="text-heading font-medium text-sm sm:text-base">{payment.userName}</p>
                      <p className="text-sm text-muted-foreground">{payment.userEmail}</p>
                    </div>
                  </td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4">
                    <div className="min-w-[80px]">
                      <p className="text-heading text-sm">{payment.relatedType} {payment.relatedId}</p>
                      <p className="text-sm text-muted-foreground">{payment.relatedDescription}</p>
                    </div>
                  </td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-heading font-medium text-sm sm:text-base whitespace-nowrap">${payment.amount}</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4">
                    <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm ${getTypeBadgeClass(payment.type)}`}>
                      {payment.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm ${getStatusBadgeClass(payment.status)}`}>
                      {payment.status}
                    </span>
                  </td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-foreground text-sm sm:text-base whitespace-nowrap">{payment.method}</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-foreground text-sm sm:text-base whitespace-nowrap">{new Date(payment.date).toLocaleDateString()}</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleViewDetails(payment)}
                      className="text-accent hover:text-heading hover:bg-primary/20"
                      title="View Details"
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Refund Dialog */}
      <Dialog open={isRefundDialogOpen} onOpenChange={setIsRefundDialogOpen}>
        <DialogContent className="max-w-lg bg-card border-border">
          <DialogHeader>
            <DialogTitle>Process Refund</DialogTitle>
            {selectedPayment && (
              <p className="text-muted-foreground mt-2">
                Payment ID: {selectedPayment.id} - ${selectedPayment.amount}
              </p>
            )}
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Refund Amount ($)</Label>
              <Input
                type="number"
                value={refundFormData.amount}
                onChange={(e) => setRefundFormData({ ...refundFormData, amount: parseFloat(e.target.value) || 0 })}
                className="bg-[var(--input-background)] border-border text-foreground"
                max={selectedPayment?.amount}
                min={0}
                step="0.01"
              />
              {selectedPayment && (
                <p className="text-sm text-muted-foreground">
                  Maximum refund amount: ${selectedPayment.amount}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label>Reason for Refund *</Label>
              <Textarea
                value={refundFormData.reason}
                onChange={(e) => setRefundFormData({ ...refundFormData, reason: e.target.value })}
                className="bg-[var(--input-background)] border-border text-foreground min-h-[100px] placeholder:text-muted-foreground"
                placeholder="Provide a detailed reason for processing this refund..."
              />
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg border border-border">
              <Label>Notify user</Label>
              <input
                type="checkbox"
                checked={refundFormData.notifyUser}
                onChange={(e) => setRefundFormData({ ...refundFormData, notifyUser: e.target.checked })}
                className="rounded border-border"
              />
            </div>

            <div className="p-3 rounded-lg bg-muted/30 border border-border">
              <p className="text-sm text-foreground">
                <strong>Warning:</strong> This action will process a refund of ${refundFormData.amount} to the customer's original payment method. This cannot be undone.
              </p>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="ghost"
              onClick={() => setIsRefundDialogOpen(false)}
              className="text-foreground hover:text-heading"
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirmRefund}
              className="bg-muted hover:bg-muted/80 text-heading"
            >
              <DollarSign className="mr-2 h-4 w-4" />
              Confirm Refund
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}