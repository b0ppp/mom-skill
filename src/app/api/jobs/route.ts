import { NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabaseServer';

export async function GET() {
  const sb = supabaseServer();
  const { data, error } = await sb
    .from('jobs')
    .select(`
      id, title, description, pay, category, type, rating, posted_date,
      profiles ( full_name )
    `)
    .order('created_at', { ascending: false });

  if (error) return NextResponse.json({ error }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  const body = await req.json();
  const sb = supabaseServer();

  const { data: user } = await sb.auth.getUser();
  if (!user.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { error } = await sb.from('jobs').insert({
    creator_id: user.user.id,
    title: body.title,
    description: body.description,
    pay: body.pay,
    category: body.category,
    type: body.type
  });

  if (error) return NextResponse.json({ error }, { status: 403 });
  return NextResponse.json({ success: true });
}
