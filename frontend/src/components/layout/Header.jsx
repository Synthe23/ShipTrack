import { useLocation } from "react-router-dom";

import { Search, Bell, ChevronRight } from "lucide-react";

function Header() {
  const location = useLocation();

  const pageTitles = {
    "/dashboard": "Overview",
    "/shipments": "My Shipments",
    "/shipments/create": "Create Shipment",
    "/tracking": "Track Shipment",
    "/profile": "My Profile",
    "/settings": "Settings",
  };

  const currentPage = pageTitles[location.pathname] || "ShipFlow";

  return (
    <header className="h-19 bg-surface border-b border-border flex items-center justify-between px-8">
      {/* Page information */}
      <div>
        <div className="flex items-center gap-2 text-[10px] text-secondary mb-1">
          <span>SHIPFLOW</span>

          <ChevronRight size={12} />

          <span className="text-[#292B29]">{currentPage.toUpperCase()}</span>
        </div>

        <h2 className="text-sm font-semibold text-[#292B29]">{currentPage}</h2>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-5">
        {/* Search */}
        <div className="hidden md:flex items-center gap-2 bg-[#EAE9E4] border border-border rounded-md px-3 py-2">
          <Search size={15} className="text-secondary" />

          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none text-xs w-36 placeholder:text-[#999990]"
          />
        </div>

        {/* Notifications */}
        <button className="relative text-secondary hover:text-[#292B29] transition">
          <Bell size={18} strokeWidth={1.7} />

          <span className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full border border-surface" />
        </button>

        {/* Date / Status */}
        <div className="hidden lg:flex items-center gap-2 border-l border-border pl-5">
          <span className="w-2 h-2 bg-[#71866B] rounded-full" />

          <span className="text-[10px] text-secondary">SYSTEM ONLINE</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
