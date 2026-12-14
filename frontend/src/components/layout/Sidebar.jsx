import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Package,
  Truck,
  MapPin,
  UserRound,
  Settings,
  LogOut,
  CircleHelp,
} from "lucide-react";

function Sidebar() {
  const navigation = [
    {
      title: "WORKSPACE",
      items: [
        {
          name: "Overview",
          path: "/dashboard",
          icon: LayoutDashboard,
        },
        {
          name: "My Shipments",
          path: "/shipments",
          icon: Package,
        },
        {
          name: "Create Shipment",
          path: "/shipments/create",
          icon: Truck,
        },
        {
          name: "Track Shipment",
          path: "/tracking",
          icon: MapPin,
        },
      ],
    },
    {
      title: "ACCOUNT",
      items: [
        {
          name: "My Profile",
          path: "/profile",
          icon: UserRound,
        },
        {
          name: "Settings",
          path: "/settings",
          icon: Settings,
        },
      ],
    },
  ];

  return (
    <aside className="w-64 min-h-screen bg-[#292B29] text-[rgb(245,244,239)] flex flex-col border-r border-white/5">
      {/* Logo */}
      <div className="px-7 py-7 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-[rgb(139,146,114)] rounded-lg flex items-center justify-center">
            <Package size={20} className="text-[#292B29]" />
          </div>

          <div>
            <h1 className="text-lg font-semibold tracking-tight">ShipFlow</h1>

            <p className="text-[10px] text-[rgb(133,133,126)] tracking-[2px]">
              LOGISTICS PLATFORM
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-7 space-y-8">
        {navigation.map((section) => (
          <div key={section.title}>
            <p className="text-[10px] font-semibold tracking-[2px] text-[rgb(133,133,126)] px-3 mb-4">
              {section.title}
            </p>

            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/dashboard"}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-3 rounded-md text-xs transition-all duration-200 ${
                        isActive
                          ? "bg-accent/15 text-[#B6BD9B] border border-accent/20"
                          : "text-[#A4A49C] hover:bg-white/5 hover:text-[rgb(245,244,239)]"
                      }`
                    }
                  >
                    <Icon size={16} strokeWidth={1.8} />

                    <span>{item.name}</span>
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom section */}
      <div className="px-4 pb-5">
        <button className="w-full flex items-center gap-3 px-3 py-3 text-xs text-[#A4A49C] hover:text-white hover:bg-white/5 rounded-md transition">
          <CircleHelp size={16} />
          Help & Support
        </button>

        <div className="border-t border-white/10 mt-4 pt-5">
          <div className="flex items-center gap-3 px-2">
            <div className="w-9 h-9 rounded-full bg-[#454840] flex items-center justify-center text-xs text-[#D8DCCB]">
              OM
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium truncate">Customer Account</p>

              <p className="text-[10px] text-[hsl(60,3%,51%)] mt-1">CUSTOMER</p>
            </div>

            <button
              title="Logout"
              className="text-[rgb(133,133,126)] hover:text-red-400 transition"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
