import { Link } from 'react-router-dom';
import { AlertOctagon, ArrowLeft } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      <div className="p-6 bg-matrix-card rounded-full border border-matrix-border mb-6">
        <AlertOctagon size={64} className="text-matrix-accent" />
      </div>
      <h1 className="text-6xl font-bold text-white tracking-tighter mb-2">404</h1>
      <h2 className="text-2xl font-semibold text-white mb-4">Page Not Found</h2>
      <p className="text-matrix-muted max-w-md mb-8">
        The page you are looking for doesn't exist or has been moved. Check the URL or return to the dashboard.
      </p>
      <Link 
        to="/" 
        className="flex items-center gap-2 bg-matrix-primary text-matrix-dark px-6 py-3 rounded-xl font-bold hover:bg-white transition-colors"
      >
        <ArrowLeft size={18} /> Back to Dashboard
      </Link>
    </div>
  );
};

export default NotFound;