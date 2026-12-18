import { Link } from "react-router-dom";
import { ArrowLeft, SearchX } from "lucide-react";

function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center">
        <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-surface border border-border flex items-center justify-center">
          <SearchX size={30} className="text-accent" />
        </div>

        <p className="text-xs uppercase tracking-[0.2em] text-secondary mb-3">
          Error 404
        </p>

        <h1 className="text-3xl font-semibold mb-4">Page Not Found</h1>

        <p className="text-sm text-secondary leading-7 mb-8">
          The page you're looking for doesn't exist or may have been moved.
        </p>

        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 bg-primary text-surface px-5 py-3 rounded-lg text-sm hover:opacity-90 transition"
        >
          <ArrowLeft size={16} />
          Return to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
