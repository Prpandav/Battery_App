import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/Button';

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6 py-20">
      <p className="text-7xl font-mono font-bold text-[#dce5d9] mb-4">404</p>
      <h1 className="text-2xl font-bold text-[#151e16] mb-3">Page Not Found</h1>
      <p className="text-[#6c7b6c] max-w-sm mb-8">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <div className="flex gap-3">
        <Link to="/">
          <Button leftIcon={<Home className="w-4 h-4" />}>Go Home</Button>
        </Link>
        <button onClick={() => history.back()}>
          <Button variant="secondary" leftIcon={<ArrowLeft className="w-4 h-4" />}>
            Go Back
          </Button>
        </button>
      </div>
    </div>
  );
}
