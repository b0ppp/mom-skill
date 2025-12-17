import { createClient } from '@supabase/supabase-js'
import Link from 'next/link'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

type Job = {
  id: string
  title: string
  pay: string | null
  category: string | null
  type: string | null
  rating: number | null
  posted_date: string | null
  creator: {
    full_name: string | null
  }[] | null
}

export default async function JobsPage() {
  const { data, error } = await supabase
    .from('jobs')
    .select(`
      id,
      title,
      pay,
      category,
      type,
      rating,
      posted_date,
      creator:profiles (
        full_name
      )
    `)
    .order('created_at', { ascending: false })

  if (error) {
    return <div className="p-6">Gagal memuat data jobs</div>
  }

  const jobs = data as Job[]

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Daftar Pekerjaan</h1>

      <div className="space-y-4">
        {jobs.map((job) => (
          <Link
            key={job.id}
            href={`/jobs/${job.id}`}
            className="block border rounded-lg p-4 hover:shadow transition"
          >
            <h2 className="text-lg font-semibold">{job.title}</h2>

            <p className="text-sm text-gray-600 mt-1">
              {job.category} • {job.type}
            </p>

            <div className="flex justify-between items-center mt-3">
              <span className="font-medium">{job.pay ?? '-'}</span>

              <span className="text-sm text-gray-500">
                ⭐ {job.rating ?? 0}
              </span>
            </div>

            <p className="text-sm text-gray-500 mt-2">
              Oleh: {job.creator?.[0]?.full_name ?? 'Unknown'}
            </p>
          </Link>
        ))}
      </div>
    </div>
  )
}
