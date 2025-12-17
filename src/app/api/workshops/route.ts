import { supabaseServer } from '@/lib/supabaseServer';
import { NextResponse } from 'next/server';

export async function GET() {
  const sb = supabaseServer();
  const { data } = await sb.from('workshops').select('*');
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  const sb = supabaseServer();
  const { workshop_id } = await req.json();
  const { data: user } = await sb.auth.getUser();

  if (!user.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { error } = await sb.from('workshop_registrations').insert({
    workshop_id,
    user_id: user.user.id
  });

  if (error) return NextResponse.json({ error }, { status: 400 });
  return NextResponse.json({ success: true });
}
