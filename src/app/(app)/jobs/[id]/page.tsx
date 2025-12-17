import { createClient } from '@supabase/supabase-js'
import { notFound } from 'next/navigation'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

type JobDetail = {
  id: string
  title: string
  description: string
  pay: string | null
  category: string | null
  type: string | null
  rating: number | null
  posted_date: string | null
  creator: {
    full_name: string | null
  }[] | null
}

export default async function JobDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const { data, error } = await supabase
    .from('jobs')
    .select(`
      id,
      title,
      description,
      pay,
      category,
      type,
      rating,
      posted_date,
      creator:profiles (
        full_name
      )
    `)
    .eq('id', params.id)
    .single()

  if (error || !data) {
    notFound()
  }

  const job = data as JobDetail

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-2">{job.title}</h1>

      <p className="text-sm text-gray-500 mb-4">
        Oleh {job.creator?.[0]?.full_name ?? 'Unknown'}
      </p>

      <div className="flex gap-4 text-sm mb-6">
        <span>{job.category}</span>
        <span>{job.type}</span>
        <span>⭐ {job.rating ?? 0}</span>
      </div>

      <p className="whitespace-pre-line mb-6">
        {job.description}
      </p>

      <div className="font-semibold">
        Bayaran: {job.pay ?? '-'}
      </div>
    </div>
  )
}
