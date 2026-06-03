import { cn } from '../../utils';

type BadgeVariant =
  | 'green'
  | 'blue'
  | 'amber'
  | 'red'
  | 'gray'
  | 'success'
  | 'danger'
  | 'warning'
  | 'primary'
  | 'outline'
  | 'default';

interface BadgeProps {
  variant?: BadgeVariant;
  children: string;
  dot?: boolean;
  className?: string;
}

const variantMap: Record<BadgeVariant, string> = {
  green: 'bg-[#e7f1e4] text-[#006d34] border-[#bbcbba]',
  blue: 'bg-[#dae2fd] text-[#3f465c] border-[#bec6e0]',
  amber: 'bg-amber-50 text-amber-700 border-amber-200',
  red: 'bg-[#ffdad6] text-[#93000a] border-[#ffdad6]',
  gray: 'bg-[#dce5d9] text-[#3c4a3d] border-[#bbcbba]',
  success: 'bg-[#e7f1e4] text-[#006d34] border-[#bbcbba]',
  danger: 'bg-[#ffdad6] text-[#93000a] border-[#ffdad6]',
  warning: 'bg-amber-50 text-amber-700 border-amber-200',
  primary: 'bg-[#dae2fd] text-[#3f465c] border-[#bec6e0]',
  outline: 'border border-[#bbcbba] text-[#3c4a3d] bg-transparent',
  default: 'bg-[#dce5d9] text-[#3c4a3d] border-[#bbcbba]',
};

const dotMap: Record<BadgeVariant, string> = {
  green: 'bg-[#00d26a]',
  blue: 'bg-[#565e74]',
  amber: 'bg-amber-500',
  red: 'bg-[#ba1a1a]',
  gray: 'bg-[#6c7b6c]',
  success: 'bg-[#00d26a]',
  danger: 'bg-[#ba1a1a]',
  warning: 'bg-amber-500',
  primary: 'bg-[#565e74]',
  outline: 'bg-[#6c7b6c]',
  default: 'bg-[#6c7b6c]',
};

export function Badge({ variant = 'green', children, dot = false, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border',
        variantMap[variant],
        className,
      )}
    >
      {dot && <span className={cn('w-1.5 h-1.5 rounded-full', dotMap[variant])} />}
      {children}
    </span>
  );
}
