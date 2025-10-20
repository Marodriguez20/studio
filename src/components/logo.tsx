import { Stethoscope } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 text-xl font-bold text-foreground", className)}>
      <div className="bg-primary p-2 rounded-md">
        <Stethoscope className="h-6 w-6 text-primary-foreground" />
      </div>
      <span className="font-headline">MediReact</span>
    </Link>
  );
}
