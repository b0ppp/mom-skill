import { supabaseServer } from '@/lib/supabaseServer';
import { NextResponse } from 'next/server';

export async function GET() {
  const sb = supabaseServer();
  const { data } = await sb
    .from('community_posts')
    .select('id, title, content, created_at, profiles(full_name)')
    .order('created_at', { ascending: false });

  return NextResponse.json(data);
}

export async function POST(req: Request) {
  const sb = supabaseServer();
  const { title, content } = await req.json();
  const { data: user } = await sb.auth.getUser();

  if (!user.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { error } = await sb.from('community_posts').insert({
    user_id: user.user.id,
    title,
    content
  });

  if (error) return NextResponse.json({ error }, { status: 400 });
  return NextResponse.json({ success: true });
}
