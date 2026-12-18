import { Link } from "react-router-dom";
import { ShieldAlert, ArrowLeft } from "lucide-react";

function Unauthorized() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center">
        <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-surface border border-border flex items-center justify-center">
          <ShieldAlert size={30} className="text-accent" />
        </div>

        <p className="text-xs uppercase tracking-[0.2em] text-secondary mb-3">
          Error 403
        </p>

        <h1 className="text-3xl font-semibold mb-4">Access Denied</h1>

        <p className="text-sm text-secondary leading-7 mb-8">
          You don't have permission to access this page. Please contact your
          administrator if you believe this is a mistake.
        </p>

        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 bg-primary text-surface px-5 py-3 rounded-lg text-sm hover:opacity-90 transition"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default Unauthorized;
