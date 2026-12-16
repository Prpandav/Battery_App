import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { cn } from '../../utils';

// ─── Input ────────────────────────────────────────────────────────────────────
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  icon?: React.ReactNode;
}

export function Input({ label, error, hint, icon, className, id, ...rest }: InputProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-[#151e16]">
          {label}
        </label>
      )}
      <div className="relative w-full">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6c7b6c] pointer-events-none">
            {icon}
          </div>
        )}
        <input
          id={inputId}
          className={cn(
            'w-full rounded-lg border border-[#bbcbba] bg-white px-4 py-2.5 text-base sm:text-sm text-[#151e16] placeholder:text-[#6c7b6c]',
            icon && 'pl-9',
            'transition-colors duration-150 focus:outline-none focus:border-[#006d34] focus:ring-2 focus:ring-[#006d34]/20',
            error && 'border-[#ba1a1a] focus:border-[#ba1a1a] focus:ring-[#ba1a1a]/20',
            className,
          )}
          {...rest}
        />
      </div>
      {error && <p className="text-xs text-[#ba1a1a]">{error}</p>}
      {!error && hint && <p className="text-xs text-[#6c7b6c]">{hint}</p>}
    </div>
  );
}

// ─── Select ───────────────────────────────────────────────────────────────────
interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

export function Select({ label, error, options, className, id, ...rest }: SelectProps) {
  const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label htmlFor={selectId} className="text-sm font-medium text-[#151e16]">
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={cn(
          'w-full rounded-lg border border-[#bbcbba] bg-white px-4 py-2.5 text-base sm:text-sm text-[#151e16]',
          'transition-colors duration-150 focus:outline-none focus:border-[#006d34] focus:ring-2 focus:ring-[#006d34]/20',
          error && 'border-[#ba1a1a]',
          className,
        )}
        {...rest}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-[#ba1a1a]">{error}</p>}
    </div>
  );
}

// ─── Textarea ─────────────────────────────────────────────────────────────────
interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function Textarea({ label, error, className, id, ...rest }: TextareaProps) {
  const textareaId = id || label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label htmlFor={textareaId} className="text-sm font-medium text-[#151e16]">
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        rows={4}
        className={cn(
          'w-full rounded-lg border border-[#bbcbba] bg-white px-4 py-2.5 text-base sm:text-sm text-[#151e16] placeholder:text-[#6c7b6c] resize-y',
          'transition-colors duration-150 focus:outline-none focus:border-[#006d34] focus:ring-2 focus:ring-[#006d34]/20',
          error && 'border-[#ba1a1a]',
          className,
        )}
        {...rest}
      />
      {error && <p className="text-xs text-[#ba1a1a]">{error}</p>}
    </div>
  );
}
