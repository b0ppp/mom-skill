'use client';

import { useState } from 'react';
import { Bell, Briefcase, GraduationCap, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { getSmartNotifications } from '@/lib/actions';
import type { AIPoweredNotificationsOutput } from '@/ai/flows/ai-powered-notifications';
import { Skeleton } from '../ui/skeleton';
import { Separator } from '../ui/separator';

export function Notifications() {
  const [notifications, setNotifications] = useState<AIPoweredNotificationsOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const fetchNotifications = async () => {
    if (notifications) return;
    setLoading(true);
    try {
      const result = await getSmartNotifications();
      setNotifications(result);
    } catch (error) {
      console.error("Failed to fetch notifications:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (open && !notifications) {
      fetchNotifications();
    }
  };

  return (
    <Popover open={isOpen} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Button variant="outline" size="icon" className="relative rounded-full">
          <Bell className="h-4 w-4" />
          <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">3</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80" align="end">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Notifikasi Cerdas</h4>
            <p className="text-sm text-muted-foreground">
              Saran yang dipersonalisasi untuk Anda.
            </p>
          </div>
          <Separator />
          <div className="grid gap-2">
            {loading ? (
                <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                    <Skeleton className="h-4 w-full" />
                </div>
            ) : notifications ? (
              <>
                <div className="flex items-start gap-3">
                  <Briefcase className="w-4 h-4 mt-1 text-primary" />
                  <div className="text-sm">
                    <p className="font-semibold">Saran Pekerjaan</p>
                    <p className="text-muted-foreground">{notifications.suggestedJobs}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <GraduationCap className="w-4 h-4 mt-1 text-primary" />
                  <div className="text-sm">
                    <p className="font-semibold">Saran Workshop</p>
                    <p className="text-muted-foreground">{notifications.suggestedWorkshops}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="w-4 h-4 mt-1 text-primary" />
                  <div className="text-sm">
                    <p className="font-semibold">Post Komunitas</p>
                    <p className="text-muted-foreground">{notifications.suggestedCommunityPosts}</p>
                  </div>
                </div>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">Tidak ada notifikasi baru.</p>
            )}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
