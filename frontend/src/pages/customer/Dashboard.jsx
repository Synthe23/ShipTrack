import {
  Package,
  Truck,
  CheckCircle2,
  Clock3,
  ArrowUpRight,
} from "lucide-react";

function Dashboard() {
  const statistics = [
    {
      title: "TOTAL SHIPMENTS",
      value: "24",
      description: "All registered shipments",
      icon: Package,
    },
    {
      title: "IN TRANSIT",
      value: "08",
      description: "Currently on the move",
      icon: Truck,
    },
    {
      title: "DELIVERED",
      value: "13",
      description: "Successfully completed",
      icon: CheckCircle2,
    },
    {
      title: "PENDING",
      value: "03",
      description: "Awaiting processing",
      icon: Clock3,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <section className="flex justify-between items-end">
        <div>
          <p className="text-[11px] text-secondary tracking-widest mb-3">
            CUSTOMER WORKSPACE / OVERVIEW
          </p>

          <h1 className="text-2xl font-semibold tracking-tight">
            Shipment Overview
          </h1>

          <p className="text-xs text-secondary mt-2">
            Monitor your shipments and delivery activity.
          </p>
        </div>

        <button className="bg-primary text-surface px-5 py-3 rounded-md text-xs flex items-center gap-2 hover:bg-[#41433E] transition">
          Create Shipment
          <ArrowUpRight size={15} />
        </button>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="bg-surface border border-border rounded-lg p-5"
            >
              <div className="flex justify-between items-center">
                <p className="text-[10px] text-secondary tracking-wider">
                  {item.title}
                </p>

                <Icon size={17} className="text-secondary" />
              </div>

              <h2 className="text-3xl font-semibold mt-6">{item.value}</h2>

              <p className="text-[10px] text-secondary mt-2">
                {item.description}
              </p>
            </div>
          );
        })}
      </section>

      {/* Recent Activity Placeholder */}
      <section className="bg-surface border border-border rounded-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-sm font-semibold">Recent Shipments</h2>

            <p className="text-[10px] text-secondary mt-2">
              Your latest shipment activity.
            </p>
          </div>

          <button className="text-[10px] text-secondary hover:text-primary transition">
            VIEW ALL
          </button>
        </div>

        <div className="border border-dashed border-border rounded-md py-14 text-center">
          <Package size={28} className="mx-auto text-secondary mb-3" />

          <p className="text-xs text-secondary">
            No shipment data available yet.
          </p>

          <p className="text-[10px] text-secondary mt-2">
            Your recent shipments will appear here.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
