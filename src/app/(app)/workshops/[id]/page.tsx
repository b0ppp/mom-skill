import { createClient } from '@supabase/supabase-js'
import { notFound } from 'next/navigation'
import RegisterWorkshopButton from './register-button'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

interface Props {
  params: {
    id: string
  }
}

export default async function WorkshopDetailPage({ params }: Props) {
  const { data: workshop, error } = await supabase
    .from('workshops')
    .select('*')
    .eq('id', params.id)
    .single()

  if (error || !workshop) {
    notFound()
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-2">{workshop.title}</h1>

      <p className="text-sm text-gray-600 mb-2">
        Mentor: {workshop.mentor}
      </p>

      <div className="flex gap-3 text-sm mb-4">
        <span className="px-2 py-1 bg-gray-100 rounded">
          {workshop.category}
        </span>
        <span className="px-2 py-1 bg-gray-100 rounded">
          ⭐ {workshop.rating}
        </span>
        <span className="px-2 py-1 bg-gray-100 rounded">
          📅 {workshop.date}
        </span>
      </div>

      <p className="mb-6">{workshop.description}</p>

      <RegisterWorkshopButton
        workshopId={workshop.id}
        registered={workshop.registeredUsers}
        max={workshop.maxUsers}
      />
    </div>
  )
}
