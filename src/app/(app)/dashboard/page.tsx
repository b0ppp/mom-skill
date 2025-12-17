'use client';
import { useEffect, useState } from 'react';
import { getCurrentProfile } from '@/lib/auth';

export default function Dashboard() {
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    getCurrentProfile().then(setProfile);
  }, []);

  if (!profile) return null;
  if (!profile.is_admin) return <p>Akses ditolak</p>;

  return;
}
