import { Outlet, Link, useLocation, useNavigate } from "react-router";
import { useState } from "react";
import { Search, Bell, ChevronDown, LayoutDashboard, Scissors, Clipboard, Package, Calendar, Users, UserCog, CreditCard, FileText, Settings, User, LogOut, KeyRound, CheckCircle } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { toast } from "sonner";

const navigationItems = [
  { name: "Overview", path: "/", icon: LayoutDashboard },
  { name: "Services", path: "/services", icon: Scissors },
  { name: "Treatment Plans", path: "/treatment-plans", icon: Clipboard },
  { name: "Products", path: "/products", icon: Package },
  { name: "Appointments", path: "/appointments", icon: Calendar },
  { name: "Users", path: "/users", icon: Users },
  { name: "Staff Management", path: "/staff", icon: UserCog },
  { name: "Payments", path: "/payments", icon: CreditCard },
  { name: "Internal Notes", path: "/internal-notes", icon: FileText },
  { name: "Settings", path: "/settings", icon: Settings },
];

export function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, title: "New Appointment Request", message: "Sarah Johnson requested Hydrafacial Treatment", time: "5 min ago", read: false },
    { id: 2, title: "Payment Received", message: "Emma Williams paid $120 for Chemical Peel", time: "1 hour ago", read: false },
    { id: 3, title: "Appointment Completed", message: "Olivia Brown's Laser Hair Removal session completed", time: "2 hours ago", read: true },
    { id: 4, title: "New User Registration", message: "Ava Davis created a new account", time: "3 hours ago", read: true },
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkAsRead = (id: number) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const handleLogout = () => {
    toast.success("Logged out successfully");
    // In a real app, this would clear auth tokens and redirect to login
  };

  const handleSettings = () => {
    navigate("/settings");
  };

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar with glassmorphic effect */}
      <aside className="w-64 border-r border-border backdrop-blur-xl" style={{ backgroundColor: 'var(--sidebar)' }}>
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center border-b border-border px-6">
            <h1 className="text-heading">Pashmina Beauty</h1>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 overflow-y-auto p-4">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors ${
                    active
                      ? "bg-[var(--sidebar-accent)] text-[var(--sidebar-accent-foreground)] font-medium"
                      : "text-foreground hover:bg-[var(--sidebar-accent)] hover:text-[var(--sidebar-accent-foreground)]"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header with glassmorphic effect */}
        <header className="flex h-16 items-center justify-between border-b border-border px-6 backdrop-blur-xl bg-card">
          {/* Search Bar */}
          <div className="flex flex-1 items-center gap-4">
            <div className="relative w-96">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search..."
                className="pl-10 bg-[var(--input-background)] border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>

          {/* Right Side - Notifications & Profile */}
          <div className="flex items-center gap-4">
            {/* Notifications */}
            <Button variant="ghost" size="icon" className="relative text-foreground hover:text-heading" onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}>
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-accent"></span>}
            </Button>

            {/* Profile Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2 text-foreground hover:text-heading">
                  <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                    <span className="text-primary-foreground font-medium">A</span>
                  </div>
                  <span>Admin</span>
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-card border-border">
                <DropdownMenuLabel className="text-heading">My Account</DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-border" />
                <DropdownMenuItem 
                  className="text-foreground hover:text-heading" 
                  onSelect={handleSettings}
                >
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-border" />
                <DropdownMenuItem 
                  className="text-foreground hover:text-heading" 
                  onSelect={handleLogout}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>

      {/* Notifications Dialog */}
      <Dialog open={isNotificationsOpen} onOpenChange={setIsNotificationsOpen}>
        <DialogContent className="max-w-md bg-card border-border">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <DialogTitle className="text-heading">Notifications</DialogTitle>
              {unreadCount > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleMarkAllAsRead}
                  className="text-accent hover:text-heading text-sm"
                >
                  <CheckCircle className="h-4 w-4 mr-1" />
                  Mark all as read
                </Button>
              )}
            </div>
          </DialogHeader>

          <div className="space-y-2 py-4 max-h-[60vh] overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="text-center py-8">
                <Bell className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
                <p className="text-muted-foreground">No notifications</p>
              </div>
            ) : (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  onClick={() => handleMarkAsRead(notification.id)}
                  className={`p-4 rounded-lg border border-border cursor-pointer transition-colors ${
                    notification.read 
                      ? "bg-[var(--input-background)]" 
                      : "bg-primary/10 hover:bg-primary/15"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {!notification.read && (
                      <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-heading font-medium mb-1">{notification.title}</h4>
                      <p className="text-foreground text-sm mb-2">{notification.message}</p>
                      <p className="text-muted-foreground text-xs">{notification.time}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}