import Link from 'next/link';
import { Sparkles } from 'lucide-react';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-xl font-bold font-headline text-primary">
      <Sparkles className="w-6 h-6" />
      <span>MomSkill</span>
    </Link>
  );
}
