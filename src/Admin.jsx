import React, { useState } from 'react'

// Private page at /admin: shows all RSVPs stored in the database.
export default function Admin() {
  const [key, setKey] = useState(sessionStorage.getItem('ak') || '')
  const [rows, setRows] = useState(null)
  const [err, setErr] = useState('')
  async function load(e) {
    e?.preventDefault()
    setErr('')
    try {
      const r = await fetch('/api/rsvps', { headers: { 'x-admin-key': key } })
      if (r.status === 401) throw new Error('Wrong key')
      if (!r.ok) throw new Error('Server error')
      sessionStorage.setItem('ak', key)
      setRows(await r.json())
    } catch (x) { setErr(x.message) }
  }
  const yes = rows?.filter(r => r.attending.startsWith('Joyfully')) || []
  const guests = yes.reduce((n, r) => n + (parseInt(r.guests) || 1), 0)
  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 24, fontFamily: 'Cormorant Garamond,serif', color: '#fff2d6' }}>
      <h1 style={{ color: '#e2b04a' }}>RSVP replies</h1>
      {!rows ? (
        <form onSubmit={load}>
          <input type="password" placeholder="Admin key" value={key} onChange={e => setKey(e.target.value)} style={{ padding: 10, marginRight: 8 }} />
          <button className="btn" type="submit">View replies</button>
          {err && <p style={{ color: '#ff9a9a' }}>{err}</p>}
        </form>
      ) : (
        <>
          <p>{rows.length} replies | {yes.length} attending | about {guests} guests</p>
          <a className="btn o" href={`/api/rsvps.csv?key=${encodeURIComponent(key)}`}>Download CSV</a>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 16, fontSize: 16 }}>
            <thead><tr>{['Name', 'Reply', 'Guests', 'Blessing', 'Received'].map(h => <th key={h} style={{ textAlign: 'left', borderBottom: '1px solid #e2b04a', padding: 6 }}>{h}</th>)}</tr></thead>
            <tbody>{rows.map(r => (
              <tr key={r.id}><td style={{ padding: 6 }}>{r.name}</td><td>{r.attending}</td><td>{r.guests}</td><td>{r.blessing}</td><td>{new Date(r.created_at + 'Z').toLocaleString()}</td></tr>
            ))}</tbody>
          </table>
        </>
      )}
    </div>
  )
}
