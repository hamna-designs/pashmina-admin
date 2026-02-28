import { useNavigate, useParams } from "react-router";
import { ArrowLeft, DollarSign, Calendar, CreditCard, User, FileText, RefreshCw, Download } from "lucide-react";
import { Button } from "../components/ui/button";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../components/ui/dialog";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { toast } from "sonner";

type PaymentStatus = "Paid" | "Pending" | "Failed" | "Refunded";

type Payment = {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  relatedType: "Appointment" | "Order";
  relatedId: string;
  relatedDescription: string;
  amount: number;
  type: "Deposit" | "Full" | "Product";
  status: PaymentStatus;
  method: "Credit Card" | "Debit Card" | "Cash" | "Bank Transfer" | "PayPal";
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

const mockPaymentData: Record<string, Payment> = {
  "PAY-001": {
    id: "PAY-001",
    userId: "USR-001",
    userName: "Sarah Johnson",
    userEmail: "sarah.j@example.com",
    relatedType: "Appointment",
    relatedId: "APT-001",
    relatedDescription: "Hydrafacial Treatment",
    amount: 150,
    type: "Full",
    status: "Paid",
    method: "Credit Card",
    date: "2026-02-25",
    transactionId: "TXN-45678923",
    amountBreakdown: { subtotal: 140, tax: 10, total: 150 },
    statusHistory: [
      { status: "Pending", timestamp: "2026-02-25 09:00 AM" },
      { status: "Paid", timestamp: "2026-02-25 09:05 AM", note: "Payment confirmed" }
    ]
  },
  "PAY-2024-001": {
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
    amountBreakdown: { subtotal: 75, total: 75 },
    statusHistory: [
      { status: "Pending", timestamp: "2024-03-10 09:30 AM" },
      { status: "Paid", timestamp: "2024-03-10 09:32 AM", note: "Payment processed successfully" }
    ]
  }
};

export function PaymentDetail() {
  const navigate = useNavigate();
  const { paymentId } = useParams();
  const [isRefundDialogOpen, setIsRefundDialogOpen] = useState(false);
  const [refundReason, setRefundReason] = useState("");
  const [refundType, setRefundType] = useState<"full" | "partial">("full");

  const payment = paymentId ? mockPaymentData[paymentId] : null;

  if (!payment) {
    return (
      <div className="max-w-5xl mx-auto">
        <div className="text-center py-12">
          <h2 className="text-heading text-2xl mb-4">Payment not found</h2>
          <Button onClick={() => navigate("/payments")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Payments
          </Button>
        </div>
      </div>
    );
  }

  const handleRefund = () => {
    if (!refundReason.trim()) {
      toast.error("Please provide a reason for refund");
      return;
    }
    toast.success(`${refundType === "full" ? "Full" : "Partial"} refund initiated for ${payment.id}`);
    setIsRefundDialogOpen(false);
    setRefundReason("");
  };

  const handleDownloadReceipt = () => {
    toast.success("Receipt downloaded");
  };

  const statusColors: Record<PaymentStatus, string> = {
    Paid: "bg-green-500/10 text-green-400 border-green-500/30",
    Pending: "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
    Failed: "bg-red-500/10 text-red-400 border-red-500/30",
    Refunded: "bg-gray-500/10 text-gray-400 border-gray-500/30",
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <Button
          variant="ghost"
          onClick={() => navigate("/payments")}
          className="mb-4 text-muted-foreground hover:text-heading"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Payments
        </Button>

        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <h1 className="text-heading mb-2">Payment Details</h1>
            <p className="text-foreground">Payment ID: {payment.id}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
            <Button onClick={handleDownloadReceipt} variant="outline" className="w-full sm:w-auto">
              <Download className="mr-2 h-4 w-4 shrink-0" />
              Download Receipt
            </Button>
            {payment.status === "Paid" && (
              <Button onClick={() => setIsRefundDialogOpen(true)} variant="destructive" className="w-full sm:w-auto">
                <RefreshCw className="mr-2 h-4 w-4" />
                Issue Refund
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Payment Information Cards */}
      <div className="grid gap-6 md:grid-cols-2 mb-6">
        {/* General Information */}
        <div className="glassmorphic-card p-6">
          <h3 className="text-heading mb-4 flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-accent" />
            Payment Information
          </h3>
          <div className="space-y-3">
            <div>
              <p className="text-muted-foreground text-sm mb-1">Amount</p>
              <p className="text-heading text-2xl font-semibold">${payment.amount.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-sm mb-1">Status</p>
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm border ${statusColors[payment.status]}`}>
                {payment.status}
              </span>
            </div>
            <div>
              <p className="text-muted-foreground text-sm mb-1">Payment Method</p>
              <p className="text-foreground">{payment.method}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-sm mb-1">Payment Type</p>
              <p className="text-foreground">{payment.type}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-sm mb-1">Transaction ID</p>
              <p className="text-foreground font-mono text-sm">{payment.transactionId}</p>
            </div>
          </div>
        </div>

        {/* Customer Information */}
        <div className="glassmorphic-card p-6">
          <h3 className="text-heading mb-4 flex items-center gap-2">
            <User className="h-5 w-5 text-accent" />
            Customer Information
          </h3>
          <div className="space-y-3">
            <div>
              <p className="text-muted-foreground text-sm mb-1">Customer Name</p>
              <p className="text-foreground">{payment.userName}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-sm mb-1">Email</p>
              <p className="text-foreground">{payment.userEmail}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-sm mb-1">Customer ID</p>
              <p className="text-foreground">{payment.userId}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-sm mb-1">Date</p>
              <p className="text-foreground flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                {new Date(payment.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Information */}
      <div className="glassmorphic-card p-6 mb-6">
        <h3 className="text-heading mb-4 flex items-center gap-2">
          <FileText className="h-5 w-5 text-accent" />
          Related {payment.relatedType}
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <p className="text-muted-foreground text-sm mb-1">{payment.relatedType} ID</p>
            <p className="text-foreground">{payment.relatedId}</p>
          </div>
          <div>
            <p className="text-muted-foreground text-sm mb-1">Description</p>
            <p className="text-foreground">{payment.relatedDescription}</p>
          </div>
        </div>
      </div>

      {/* Amount Breakdown */}
      {payment.amountBreakdown && (
        <div className="glassmorphic-card p-6 mb-6">
          <h3 className="text-heading mb-4">Amount Breakdown</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-foreground">Subtotal</span>
              <span className="text-foreground">${payment.amountBreakdown.subtotal.toFixed(2)}</span>
            </div>
            {payment.amountBreakdown.tax && (
              <div className="flex justify-between">
                <span className="text-foreground">Tax</span>
                <span className="text-foreground">${payment.amountBreakdown.tax.toFixed(2)}</span>
              </div>
            )}
            {payment.amountBreakdown.discount && (
              <div className="flex justify-between text-green-400">
                <span>Discount</span>
                <span>-${payment.amountBreakdown.discount.toFixed(2)}</span>
              </div>
            )}
            <div className="border-t border-border pt-2 flex justify-between font-semibold">
              <span className="text-heading">Total</span>
              <span className="text-heading text-lg">${payment.amountBreakdown.total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}

      {/* Status History */}
      <div className="glassmorphic-card p-6">
        <h3 className="text-heading mb-4">Status History</h3>
        <div className="space-y-4">
          {payment.statusHistory.map((history, index) => (
            <div key={index} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className={`w-3 h-3 rounded-full ${index === payment.statusHistory.length - 1 ? 'bg-accent' : 'bg-primary'}`}></div>
                {index < payment.statusHistory.length - 1 && (
                  <div className="w-0.5 h-full bg-border mt-1"></div>
                )}
              </div>
              <div className="flex-1 pb-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-heading font-medium">{history.status}</span>
                  <span className="text-muted-foreground text-sm">{history.timestamp}</span>
                </div>
                {history.note && <p className="text-foreground text-sm">{history.note}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Refund Dialog */}
      <Dialog open={isRefundDialogOpen} onOpenChange={setIsRefundDialogOpen}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-heading">Issue Refund</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <Label className="text-muted-foreground">Refund Type</Label>
              <Select value={refundType} onValueChange={(value) => setRefundType(value as "full" | "partial")}>
                <SelectTrigger className="bg-[var(--input-background)] border-border text-foreground">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  <SelectItem value="full">Full Refund (${payment.amount.toFixed(2)})</SelectItem>
                  <SelectItem value="partial">Partial Refund</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-muted-foreground">Reason for Refund *</Label>
              <Textarea
                value={refundReason}
                onChange={(e) => setRefundReason(e.target.value)}
                placeholder="Provide a reason for this refund..."
                className="bg-[var(--input-background)] border-border text-foreground placeholder:text-muted-foreground mt-1"
                rows={4}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsRefundDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleRefund}>
              Issue Refund
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}