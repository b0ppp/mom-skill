export async function fetchJobs() {
  const res = await fetch('/api/jobs');
  return res.json();
}

export async function createJob(payload: any) {
  const res = await fetch('/api/jobs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  if (!res.ok) throw new Error('Gagal menambah job');
}
