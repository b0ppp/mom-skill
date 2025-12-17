'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Search, User, Settings, LogOut } from 'lucide-react';
import { Notifications } from './Notifications';
import { users } from '@/lib/data';

const pageTitles: { [key: string]: string } = {
  '/dashboard': 'Dashboard',
  '/jobs': 'Lowongan Pekerjaan',
  '/workshops': 'Workshop & Pelatihan',
  '/community': 'Forum Komunitas',
  '/profile': 'Profil Saya',
};

export function Header() {
  const pathname = usePathname();
  const currentUser = users[0];

  const getPageTitle = () => {
    for (const path in pageTitles) {
      if (pathname.startsWith(path)) {
        return pageTitles[path];
      }
    }
    if (pathname.startsWith('/jobs/')) return 'Detail Pekerjaan';
    if (pathname.startsWith('/workshops/')) return 'Detail Workshop';
    return 'MomSkill';
  };

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-card px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6 sm:py-4">
      <SidebarTrigger className="md:hidden" />
      <div className="flex-1">
        <h1 className="font-headline text-xl font-semibold">{getPageTitle()}</h1>
      </div>
      <div className="relative flex-1 md:grow-0">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Cari..."
          className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
        />
      </div>
      <Notifications />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="overflow-hidden rounded-full"
          >
            <Avatar>
              <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
              <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>{currentUser.name}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/profile"><User className="mr-2 h-4 w-4" />Profil</Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="#"><Settings className="mr-2 h-4 w-4" />Pengaturan</Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/"><LogOut className="mr-2 h-4 w-4" />Keluar</Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
