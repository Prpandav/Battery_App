import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/Button';

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 sm:px-6 py-12 sm:py-20">
      <p className="text-6xl sm:text-7xl font-mono font-bold text-[#dce5d9] mb-3 sm:mb-4">404</p>
      <h1 className="text-2xl font-bold text-[#151e16] mb-3">Page Not Found</h1>
      <p className="text-sm sm:text-base text-[#6c7b6c] max-w-sm mb-7 sm:mb-8">
        The page you are looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link to="/">
          <Button leftIcon={<Home className="w-4 h-4" />}>Go Home</Button>
        </Link>
        <Button variant="secondary" leftIcon={<ArrowLeft className="w-4 h-4" />} onClick={() => window.history.back()}>
          Go Back
        </Button>
      </div>
    </div>
  );
}
