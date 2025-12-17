'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export function JobForm() {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [pay, setPay] = useState('')
  const [category, setCategory] = useState('')
  const [type, setType] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const { error } = await supabase.from('jobs').insert({
      title,
      description,
      pay,
      category,
      type,
    })

    if (!error) router.push('/jobs')
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
      <input
        className="w-full border p-2 rounded"
        placeholder="Judul Pekerjaan"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        className="w-full border p-2 rounded"
        placeholder="Deskripsi"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        className="w-full border p-2 rounded"
        placeholder="Bayaran"
        value={pay}
        onChange={(e) => setPay(e.target.value)}
      />
      <button
        disabled={loading}
        className="bg-black text-white px-4 py-2 rounded"
      >
        Simpan
      </button>
    </form>
  )
}
