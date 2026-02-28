import { createBrowserRouter } from "react-router";
import { DashboardLayout } from "./components/DashboardLayout";
import { Overview } from "./pages/Overview";
import { Services } from "./pages/Services";
import { TreatmentPlans } from "./pages/TreatmentPlans";
import { Products } from "./pages/Products";
import { Appointments } from "./pages/Appointments";
import { Users } from "./pages/Users";
import { UserDetail } from "./pages/UserDetail";
import { Staff } from "./pages/Staff";
import { Payments } from "./pages/Payments";
import { PaymentDetail } from "./pages/PaymentDetail";
import { InternalNotes } from "./pages/InternalNotes";
import { Settings } from "./pages/Settings";

// Application routes configuration
export const router = createBrowserRouter([
  {
    path: "/",
    Component: DashboardLayout,
    children: [
      { index: true, Component: Overview },
      { path: "services", Component: Services },
      { path: "treatment-plans", Component: TreatmentPlans },
      { path: "products", Component: Products },
      { path: "appointments", Component: Appointments },
      { path: "users", Component: Users },
      { path: "users/:userId", Component: UserDetail },
      { path: "staff", Component: Staff },
      { path: "payments", Component: Payments },
      { path: "payments/:paymentId", Component: PaymentDetail },
      { path: "internal-notes", Component: InternalNotes },
      { path: "settings", Component: Settings },
    ],
  },
]);