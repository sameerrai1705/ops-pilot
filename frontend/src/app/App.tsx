import { useState } from "react";
import {
  Activity,
  AlertTriangle,
  Bell,
  Boxes,
  Bot,
  Building2,
  ChevronDown,
  CircleHelp,
  CreditCard,
  LayoutDashboard,
  LifeBuoy,
  Menu,
  MoreHorizontal,
  Settings2,
  ShieldCheck,
  ShoppingCart,
  Truck,
  Users,
  X,
  Zap,
} from "lucide-react";
import OverviewPage from "../features/overview/OverviewPage";
import OrdersPage from "../features/orders/OrdersPage";
import InventoryPage from "../features/inventory/InventoryPage";
import WarehousesPage from "../features/warehouses/WarehousesPage";
import ShippingPage from "../features/shipping/ShippingPage";
import CopilotPage from "../features/intelligence/CopilotPage";
import AnalyticsPage from "../features/analytics/AnalyticsPage";
import ManagementPage from "../features/management/ManagementPage";
import styles from "./App.module.css";
const navGroups = [
  {
    title: "WORKSPACE",
    items: [
      ["Overview", LayoutDashboard],
      ["Orders", ShoppingCart],
      ["Inventory", Boxes],
      ["Warehouses", Building2],
      ["Shipping", Truck],
    ],
  },
  {
    title: "INTELLIGENCE",
    items: [
      ["AI Copilot", Bot],
      ["Analytics", Activity],
    ],
  },
  {
    title: "MANAGEMENT",
    items: [
      ["Customers", Users],
      ["Payments", CreditCard],
      ["Team & access", ShieldCheck],
    ],
  },
] as const;
function Logo() {
  return (
    <div className="brand">
      <div className="brand-mark">
        <Zap size={19} fill="currentColor" />
      </div>
      <div>
        <div className="brand-name">
          opspilot<span>.</span>
        </div>
        <div className="brand-caption">OPERATIONS PLATFORM</div>
      </div>
    </div>
  );
}
export default function App() {
  const [active, setActive] = useState("Overview");
  const [mobile, setMobile] = useState(false);
  const [notifications, setNotifications] = useState(false);
  const [profile, setProfile] = useState(false);
  const page = () => {
    switch (active) {
      case "Overview":
        return <OverviewPage navigate={setActive} />;
      case "Orders":
        return <OrdersPage />;
      case "Inventory":
        return <InventoryPage />;
      case "Warehouses":
        return <WarehousesPage />;
      case "Shipping":
        return <ShippingPage />;
      case "AI Copilot":
        return <CopilotPage />;
      case "Analytics":
        return <AnalyticsPage />;
      default:
        return <ManagementPage title={active} />;
    }
  };
  return (
    <div className={`${styles.app} app-shell`}>
      <div
        className={`sidebar-backdrop ${mobile ? "visible" : ""}`}
        onClick={() => setMobile(false)}
      />
      <aside className={`sidebar ${mobile ? "sidebar-open" : ""}`}>
        <div className="sidebar-top">
          <Logo />
          <button
            className="icon-button sidebar-close"
            onClick={() => setMobile(false)}
          >
            <X size={18} />
          </button>
        </div>
        <div className="workspace-switcher">
          <div className="workspace-avatar">N</div>
          <div className="workspace-copy">
            <strong>Northstar Commerce</strong>
            <span>Development workspace</span>
          </div>
          <ChevronDown size={15} />
        </div>
        <nav className="side-nav">
          {navGroups.map((group) => (
            <div className="nav-group" key={group.title}>
              <div className="nav-heading">{group.title}</div>
              {group.items.map(([label, Icon]) => (
                <button
                  key={label}
                  className={`nav-item ${active === label ? "active" : ""}`}
                  onClick={() => {
                    setActive(label);
                    setMobile(false);
                  }}
                >
                  <Icon size={17} />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">
              <LifeBuoy size={17} />
            </div>
            <strong>Need a hand?</strong>
            <p>OpsPilot development workspace.</p>
          </div>
          <button
            className={`nav-item bottom-nav ${active === "Settings" ? "active" : ""}`}
            onClick={() => setActive("Settings")}
          >
            <Settings2 size={17} />
            <span>Settings</span>
          </button>
          <div className="user-profile">
            <div className="user-avatar">OP</div>
            <div className="user-copy">
              <strong>OpsPilot Admin</strong>
              <span>Local development</span>
            </div>
            <button
              className="icon-button"
              onClick={() => setProfile(!profile)}
            >
              <MoreHorizontal size={19} />
            </button>
            {profile && (
              <div className="profile-popover">
                <button
                  onClick={() => {
                    setActive("Team & access");
                    setProfile(false);
                  }}
                >
                  Team & access
                </button>
                <button onClick={() => setProfile(false)}>Close menu</button>
              </div>
            )}
          </div>
        </div>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="icon-button mobile-menu"
              onClick={() => setMobile(true)}
            >
              <Menu size={20} />
            </button>
            <div className="breadcrumb">
              Workspace <span>/</span> <strong>{active}</strong>
            </div>
          </div>
          <div className="topbar-actions">
            <div className="system-status">
              <span /> API-connected workspace
            </div>
            <button className="icon-button top-help" title="Help">
              <CircleHelp size={18} />
            </button>
            <div className="notification-wrap">
              <button
                className="icon-button notification-button"
                onClick={() => setNotifications(!notifications)}
              >
                <Bell size={18} />
              </button>
              {notifications && (
                <div className="notification-popover">
                  <strong>Notifications</strong>
                  <p>
                    <AlertTriangle size={14} /> Notifications will be backed by
                    the API.
                  </p>
                  <span>No mock notifications are displayed.</span>
                </div>
              )}
            </div>
            <div className="top-avatar">OP</div>
          </div>
        </header>
        <div className="page-content">
          {page()}
          <footer className="page-footer">
            <span>© 2026 OpsPilot</span>
            <span>
              <i /> Live database mode · No sample business records
            </span>
          </footer>
        </div>
      </main>
    </div>
  );
}
