import { useState } from "react";
import { RotateCcw, Save } from "lucide-react";
import { Button } from "../components/ui/button";
import { Switch } from "../components/ui/switch";
import { Label } from "../components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "../components/ui/dialog";
import { toast } from "sonner";

type SettingsState = {
  // Appointment Visibility
  showRejectionReasonToUser: boolean;
  showCancellationReasonToUser: boolean;
  showInternalStaffNotesToUser: boolean;
  showDepositRequirementToUser: boolean;
  showPaymentMethodDetailsToUser: boolean;
  showAppointmentTimelineToUser: boolean;
  
  // Internal Notes Visibility
  allowInternalNotesSharing: boolean;
  allowBeforeAfterImagesSharing: boolean;
  allowProductListSharing: boolean;
  
  // User Data & Privacy
  showStaffNamesToUser: boolean;
  maskPhoneInExports: boolean;
  allowUserDownloadReceipts: boolean;
  
  // Security Controls
  requireAdminReasonForReject: boolean;
  requireAdminReasonForCancel: boolean;
  twoStepVerificationAdmin: boolean;
};

const defaultSettings: SettingsState = {
  // Appointment Visibility
  showRejectionReasonToUser: false,
  showCancellationReasonToUser: false,
  showInternalStaffNotesToUser: false,
  showDepositRequirementToUser: true,
  showPaymentMethodDetailsToUser: true,
  showAppointmentTimelineToUser: false,
  
  // Internal Notes Visibility
  allowInternalNotesSharing: false,
  allowBeforeAfterImagesSharing: false,
  allowProductListSharing: false,
  
  // User Data & Privacy
  showStaffNamesToUser: true,
  maskPhoneInExports: false,
  allowUserDownloadReceipts: true,
  
  // Security Controls
  requireAdminReasonForReject: true,
  requireAdminReasonForCancel: true,
  twoStepVerificationAdmin: false,
};

export function Settings() {
  const [settings, setSettings] = useState<SettingsState>(defaultSettings);
  const [isResetDialogOpen, setIsResetDialogOpen] = useState(false);

  const handleToggle = (key: keyof SettingsState) => {
    setSettings({
      ...settings,
      [key]: !settings[key],
    });
  };

  const handleSaveSettings = () => {
    // In a real app, this would save to backend/database
    toast.success("Settings saved successfully");
  };

  const handleResetToDefaults = () => {
    setSettings(defaultSettings);
    setIsResetDialogOpen(false);
    toast.success("Settings reset to defaults");
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1>Settings</h1>
          <p className="text-muted-foreground mt-1">Configure system visibility and security controls.</p>
        </div>
        <div className="flex flex-col-reverse sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto shrink-0">
          <Button
            onClick={() => setIsResetDialogOpen(true)}
            className="bg-muted hover:bg-muted/80 text-heading border border-border w-full sm:w-auto"
          >
            <RotateCcw className="mr-2 h-4 w-4 shrink-0" />
            Reset to Defaults
          </Button>
          <Button
            onClick={handleSaveSettings}
            className="bg-primary hover:bg-accent text-primary-foreground w-full sm:w-auto"
          >
            <Save className="mr-2 h-4 w-4 shrink-0" />
            Save Settings
          </Button>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="space-y-6">
        {/* Appointment Visibility */}
        <div
          className="rounded-xl border border-border backdrop-blur-xl p-6 bg-card/60"
        >
          <h2 className="text-xl mb-1">Appointment Visibility</h2>
          <p className="text-muted-foreground text-sm mb-6">Control what appointment information is visible to users.</p>
          
          <div className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between p-4 rounded-lg border border-border bg-[var(--input-background)]">
              <div>
                <Label htmlFor="showRejectionReason" className="text-heading cursor-pointer">
                  Show admin rejection reason to user
                </Label>
                <p className="text-sm text-muted-foreground mt-1">
                  Users can see why their appointment was rejected
                </p>
              </div>
              <Switch
                id="showRejectionReason"
                checked={settings.showRejectionReasonToUser}
                onCheckedChange={() => handleToggle('showRejectionReasonToUser')}
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between p-4 rounded-lg border border-border bg-[var(--input-background)]">
              <div>
                <Label htmlFor="showCancellationReason" className="text-heading cursor-pointer">
                  Show cancellation reason to user
                </Label>
                <p className="text-sm text-muted-foreground mt-1">
                  Users can see the reason for appointment cancellations
                </p>
              </div>
              <Switch
                id="showCancellationReason"
                checked={settings.showCancellationReasonToUser}
                onCheckedChange={() => handleToggle('showCancellationReasonToUser')}
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between p-4 rounded-lg border border-border bg-[var(--input-background)]">
              <div>
                <Label htmlFor="showInternalStaffNotes" className="text-heading cursor-pointer">
                  Show internal staff notes to user
                </Label>
                <p className="text-sm text-muted-foreground mt-1">
                  Users can view internal notes added by staff members
                </p>
              </div>
              <Switch
                id="showInternalStaffNotes"
                checked={settings.showInternalStaffNotesToUser}
                onCheckedChange={() => handleToggle('showInternalStaffNotesToUser')}
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between p-4 rounded-lg border border-border bg-[var(--input-background)]">
              <div>
                <Label htmlFor="showDepositRequirement" className="text-heading cursor-pointer">
                  Show deposit requirement details to user
                </Label>
                <p className="text-sm text-muted-foreground mt-1">
                  Users can see deposit amounts and requirements
                </p>
              </div>
              <Switch
                id="showDepositRequirement"
                checked={settings.showDepositRequirementToUser}
                onCheckedChange={() => handleToggle('showDepositRequirementToUser')}
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between p-4 rounded-lg border border-border bg-[var(--input-background)]">
              <div>
                <Label htmlFor="showPaymentMethodDetails" className="text-heading cursor-pointer">
                  Show payment method details to user
                </Label>
                <p className="text-sm text-muted-foreground mt-1">
                  Users can view payment method information and history
                </p>
              </div>
              <Switch
                id="showPaymentMethodDetails"
                checked={settings.showPaymentMethodDetailsToUser}
                onCheckedChange={() => handleToggle('showPaymentMethodDetailsToUser')}
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between p-4 rounded-lg border border-border bg-[var(--input-background)]">
              <div>
                <Label htmlFor="showAppointmentTimeline" className="text-heading cursor-pointer">
                  Show appointment status timeline to user
                </Label>
                <p className="text-sm text-muted-foreground mt-1">
                  Users can view the full status history of their appointments
                </p>
              </div>
              <Switch
                id="showAppointmentTimeline"
                checked={settings.showAppointmentTimelineToUser}
                onCheckedChange={() => handleToggle('showAppointmentTimelineToUser')}
              />
            </div>
          </div>
        </div>

        {/* Internal Notes Visibility */}
        <div
          className="rounded-xl border border-border backdrop-blur-xl p-6 bg-card/60"
        >
          <h2 className="text-xl mb-1">Internal Notes Visibility</h2>
          <p className="text-muted-foreground text-sm mb-6">Control what treatment note information can be shared with users.</p>
          
          <div className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between p-4 rounded-lg border border-border bg-[var(--input-background)]">
              <div>
                <Label htmlFor="allowInternalNotesSharing" className="text-heading cursor-pointer">
                  Allow internal notes to be shared with user
                </Label>
                <p className="text-sm text-muted-foreground mt-1">
                  Enable the option to share treatment notes with users
                </p>
              </div>
              <Switch
                id="allowInternalNotesSharing"
                checked={settings.allowInternalNotesSharing}
                onCheckedChange={() => handleToggle('allowInternalNotesSharing')}
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between p-4 rounded-lg border border-border bg-[var(--input-background)]">
              <div>
                <Label htmlFor="allowBeforeAfterSharing" className="text-heading cursor-pointer">
                  Allow before/after images to be shared with user
                </Label>
                <p className="text-sm text-muted-foreground mt-1">
                  Enable the option to share before/after photos with users
                </p>
              </div>
              <Switch
                id="allowBeforeAfterSharing"
                checked={settings.allowBeforeAfterImagesSharing}
                onCheckedChange={() => handleToggle('allowBeforeAfterImagesSharing')}
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between p-4 rounded-lg border border-border bg-[var(--input-background)]">
              <div>
                <Label htmlFor="allowProductListSharing" className="text-heading cursor-pointer">
                  Allow product-used list to be shared with user
                </Label>
                <p className="text-sm text-muted-foreground mt-1">
                  Enable the option to share product lists from treatments
                </p>
              </div>
              <Switch
                id="allowProductListSharing"
                checked={settings.allowProductListSharing}
                onCheckedChange={() => handleToggle('allowProductListSharing')}
              />
            </div>
          </div>
        </div>

        {/* User Data & Privacy */}
        <div
          className="rounded-xl border border-border backdrop-blur-xl p-6 bg-card/60"
        >
          <h2 className="text-xl mb-1">User Data & Privacy</h2>
          <p className="text-muted-foreground text-sm mb-6">Manage user data visibility and privacy settings.</p>
          
          <div className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between p-4 rounded-lg border border-border bg-[var(--input-background)]">
              <div>
                <Label htmlFor="showStaffNames" className="text-heading cursor-pointer">
                  Show staff names to user
                </Label>
                <p className="text-sm text-muted-foreground mt-1">
                  Users can see which staff members are assigned to their appointments
                </p>
              </div>
              <Switch
                id="showStaffNames"
                checked={settings.showStaffNamesToUser}
                onCheckedChange={() => handleToggle('showStaffNamesToUser')}
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between p-4 rounded-lg border border-border bg-[var(--input-background)]">
              <div>
                <Label htmlFor="maskPhoneInExports" className="text-heading cursor-pointer">
                  Mask phone number in exports
                </Label>
                <p className="text-sm text-muted-foreground mt-1">
                  Partially hide phone numbers in exported reports for privacy
                </p>
              </div>
              <Switch
                id="maskPhoneInExports"
                checked={settings.maskPhoneInExports}
                onCheckedChange={() => handleToggle('maskPhoneInExports')}
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between p-4 rounded-lg border border-border bg-[var(--input-background)]">
              <div>
                <Label htmlFor="allowUserDownloadReceipts" className="text-heading cursor-pointer">
                  Allow user to download receipts
                </Label>
                <p className="text-sm text-muted-foreground mt-1">
                  Users can download PDF receipts for their payments
                </p>
              </div>
              <Switch
                id="allowUserDownloadReceipts"
                checked={settings.allowUserDownloadReceipts}
                onCheckedChange={() => handleToggle('allowUserDownloadReceipts')}
              />
            </div>
          </div>
        </div>

        {/* Security Controls */}
        <div
          className="rounded-xl border border-border backdrop-blur-xl p-6 bg-card/60"
        >
          <h2 className="text-xl mb-1">Security Controls</h2>
          <p className="text-muted-foreground text-sm mb-6">Configure security and access control settings.</p>
          
          <div className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between p-4 rounded-lg border border-border bg-[var(--input-background)]">
              <div>
                <Label htmlFor="requireRejectReason" className="text-heading cursor-pointer">
                  Require admin reason for reject
                </Label>
                <p className="text-sm text-muted-foreground mt-1">
                  Admins must provide a reason when rejecting appointments
                </p>
                <span className="inline-flex items-center rounded-full px-2 py-0.5 text-xs bg-primary/20 text-accent mt-2">
                  Default: ON
                </span>
              </div>
              <Switch
                id="requireRejectReason"
                checked={settings.requireAdminReasonForReject}
                onCheckedChange={() => handleToggle('requireAdminReasonForReject')}
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between p-4 rounded-lg border border-border bg-[var(--input-background)]">
              <div>
                <Label htmlFor="requireCancelReason" className="text-heading cursor-pointer">
                  Require admin reason for cancel
                </Label>
                <p className="text-sm text-muted-foreground mt-1">
                  Admins must provide a reason when cancelling appointments
                </p>
                <span className="inline-flex items-center rounded-full px-2 py-0.5 text-xs bg-primary/20 text-accent mt-2">
                  Default: ON
                </span>
              </div>
              <Switch
                id="requireCancelReason"
                checked={settings.requireAdminReasonForCancel}
                onCheckedChange={() => handleToggle('requireAdminReasonForCancel')}
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between p-4 rounded-lg border border-border bg-[var(--input-background)]">
              <div>
                <Label htmlFor="twoStepVerification" className="text-heading cursor-pointer">
                  Two-step verification for admin login
                </Label>
                <p className="text-sm text-muted-foreground mt-1">
                  Require two-factor authentication for admin accounts
                </p>
                <span className="inline-flex items-center rounded-full px-2 py-0.5 text-xs bg-muted text-muted-foreground mt-2">
                  Placeholder
                </span>
              </div>
              <Switch
                id="twoStepVerification"
                checked={settings.twoStepVerificationAdmin}
                onCheckedChange={() => handleToggle('twoStepVerificationAdmin')}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Reset to Defaults Confirmation Dialog */}
      <Dialog open={isResetDialogOpen} onOpenChange={setIsResetDialogOpen}>
        <DialogContent className="max-w-md bg-card border-border">
          <DialogHeader>
            <DialogTitle>Reset to Default Settings</DialogTitle>
            <DialogDescription className="text-muted-foreground mt-2">
              Are you sure you want to reset all settings to their default values? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <Button
              variant="ghost"
              onClick={() => setIsResetDialogOpen(false)}
              className="text-foreground hover:text-heading"
            >
              Cancel
            </Button>
            <Button
              onClick={handleResetToDefaults}
              className="bg-muted hover:bg-muted/80 text-heading"
            >
              Reset to Defaults
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}