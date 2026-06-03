import { AlertTriangle } from 'lucide-react';
import { cn } from '../../utils';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorMessage({ message, onRetry, className }: ErrorMessageProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center min-h-[30vh] gap-4 text-center px-4", className)}>
      <div className="flex items-center justify-center w-14 h-14 rounded-full bg-[#ffdad6]">
        <AlertTriangle className="w-7 h-7 text-[#ba1a1a]" />
      </div>
      <div>
        <h3 className="text-base font-semibold text-[#151e16] mb-1">Something went wrong</h3>
        <p className="text-sm text-[#6c7b6c] max-w-sm">{message}</p>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-5 py-2 rounded-lg border border-[#6c7b6c] text-sm font-medium text-[#151e16] hover:bg-[#f3fcef] transition-colors"
        >
          Try again
        </button>
      )}
    </div>
  );
}

interface InlineErrorProps {
  message: string;
}

export function InlineError({ message }: InlineErrorProps) {
  return (
    <p className="flex items-center gap-1.5 text-xs text-[#ba1a1a] mt-1">
      <AlertTriangle className="w-3.5 h-3.5" />
      {message}
    </p>
  );
}
