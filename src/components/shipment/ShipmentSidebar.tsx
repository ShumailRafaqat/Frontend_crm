// src/components/shipment/ShipmentSidebar.tsx
import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  FileBarChart,
  Bell,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Button } from "@/components/ui/button";

// Updated navigation — In Transit aur Tracking hata diye
const navigation = [
  { name: "Dashboard", href: "/dashboard/shipment", icon: LayoutDashboard },
  { name: "All Shipments", href: "/dashboard/shipment/all", icon: Package },
  { name: "Reports", href: "/dashboard/shipment/reports", icon: FileBarChart },
  { name: "Notifications", href: "/dashboard/shipment/notifications", icon: Bell },
  { name: "Settings", href: "/dashboard/shipment/settings", icon: Settings },
];

export function ShipmentSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  return (
    <aside
      className={cn(
        "fixed left-0 top-16 z-40 h-[calc(100vh-4rem)] bg-background border-r border-border transition-all duration-300 flex flex-col shadow-lg",
        collapsed ? "w-20" : "w-64"
      )}
    >
      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <NavLink
              key={item.name}
              to={item.href}
              className={cn(
                "flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group",
                isActive
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className={cn("w-6 h-6 flex-shrink-0")} />
              {!collapsed && (
                <span className="font-medium text-base">{item.name}</span>
              )}
              {isActive && !collapsed && (
                <div className="ml-auto w-2 h-2 rounded-full bg-primary-foreground animate-pulse" />
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Collapse Toggle */}
      <div className="p-4 border-t border-border">
        <Button
          variant="ghost"
          size="lg"
          onClick={() => setCollapsed(!collapsed)}
          className="w-full justify-center text-muted-foreground hover:text-foreground hover:bg-muted rounded-xl"
        >
          {collapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <>
              <ChevronLeft className="w-5 h-5 mr-3" />
              <span className="font-medium">Collapse</span>
            </>
          )}
        </Button>
      </div>
    </aside>
  );
}