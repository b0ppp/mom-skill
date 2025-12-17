'use client'

import { useState } from 'react'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

interface Props {
  workshopId: string
  registered: number
  max: number
}

export default function RegisterWorkshopButton({
  workshopId,
  registered,
  max
}: Props) {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  const handleRegister = async () => {
    setLoading(true)
    setMessage(null)

    const {
      data: { user }
    } = await supabase.auth.getUser()

    if (!user) {
      setMessage('Silakan login terlebih dahulu.')
      setLoading(false)
      return
    }

    if (registered >= max) {
      setMessage('Kuota workshop sudah penuh.')
      setLoading(false)
      return
    }

    const { error } = await supabase.from('workshop_registrations').insert({
      workshop_id: workshopId,
      user_id: user.id
    })

    if (error) {
      setMessage(error.message)
    } else {
      setMessage('Berhasil mendaftar workshop.')
    }

    setLoading(false)
  }

  return (
    <div>
      <button
        onClick={handleRegister}
        disabled={loading || registered >= max}
        className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 disabled:opacity-50"
      >
        {registered >= max ? 'Kuota Penuh' : 'Daftar Workshop'}
      </button>

      {message && (
        <p className="text-sm mt-2 text-red-600">{message}</p>
      )}
    </div>
  )
}
