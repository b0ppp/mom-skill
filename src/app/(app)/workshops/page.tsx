import { createClient } from '@supabase/supabase-js'
import Link from 'next/link'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export default async function WorkshopsPage() {
  const { data: workshops, error } = await supabase
    .from('workshops')
    .select('id, title, mentor, category, date, rating, registeredUsers, maxUsers')
    .order('date', { ascending: true })

  if (error) {
    return <div className="p-6">Gagal memuat workshop</div>
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Daftar Workshop</h1>

      <div className="grid gap-4">
        {workshops?.map((w) => (
          <Link
            key={w.id}
            href={`/workshops/${w.id}`}
            className="border rounded-lg p-4 hover:shadow transition"
          >
            <h2 className="text-lg font-semibold">{w.title}</h2>

            <div className="text-sm text-gray-600 mt-1">
              {w.category} • Mentor: {w.mentor}
            </div>

            <div className="flex justify-between items-center mt-3">
              <span className="text-sm">
                📅 {w.date}
              </span>
              <span className="text-sm">
                👥 {w.registeredUsers}/{w.maxUsers}
              </span>
            </div>

            <div className="text-sm text-gray-500 mt-2">
              ⭐ {w.rating}
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
