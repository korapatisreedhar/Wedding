// Node + Express + SQLite backend for RSVPs and the static site.
import express from 'express'
import Database from 'better-sqlite3'
import path from 'node:path'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PORT = process.env.PORT || 3000
const ADMIN_KEY = process.env.ADMIN_KEY || 'change-me-now'
const DB_FILE = process.env.DB_FILE || path.join(__dirname, 'data', 'rsvp.db')

fs.mkdirSync(path.dirname(DB_FILE), { recursive: true })
const db = new Database(DB_FILE)
db.pragma('journal_mode = WAL')
db.exec(`CREATE TABLE IF NOT EXISTS rsvps(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL, attending TEXT NOT NULL, guests TEXT NOT NULL, blessing TEXT DEFAULT '',
  ip TEXT, created_at TEXT DEFAULT CURRENT_TIMESTAMP)`)
const insert = db.prepare('INSERT INTO rsvps(name,attending,guests,blessing,ip) VALUES(?,?,?,?,?)')
const all = db.prepare('SELECT id,name,attending,guests,blessing,created_at FROM rsvps ORDER BY id DESC')

const app = express()
app.use(express.json({ limit: '10kb' }))

// very small rate limit: 8 submissions per IP per 10 minutes
const hits = new Map()
const limited = ip => {
  const now = Date.now(), list = (hits.get(ip) || []).filter(t => now - t < 600000)
  list.push(now); hits.set(ip, list); return list.length > 8
}
const clean = (v, n) => String(v ?? '').replace(/[<>]/g, '').trim().slice(0, n)
const authed = req => (req.get('x-admin-key') || req.query.key) === ADMIN_KEY

app.post('/api/rsvp', (req, res) => {
  const ip = req.ip
  if (limited(ip)) return res.status(429).json({ error: 'Too many replies, try later' })
  const name = clean(req.body.name, 80)
  if (!name) return res.status(400).json({ error: 'Name is required' })
  insert.run(name, clean(req.body.attending, 40) || 'Joyfully attending', clean(req.body.guests, 4) || '1', clean(req.body.blessing, 400), ip)
  res.json({ ok: true })
})
app.get('/api/rsvps', (req, res) => (authed(req) ? res.json(all.all()) : res.status(401).json({ error: 'unauthorized' })))
app.get('/api/rsvps.csv', (req, res) => {
  if (!authed(req)) return res.status(401).send('unauthorized')
  const esc = v => `"${String(v ?? '').replace(/"/g, '""')}"`
  const csv = ['Name,Reply,Guests,Blessing,Received', ...all.all().map(r => [r.name, r.attending, r.guests, r.blessing, r.created_at].map(esc).join(','))].join('\n')
  res.type('text/csv').attachment('rsvps.csv').send(csv)
})

const dist = path.join(__dirname, '..', 'dist')
app.use(express.static(dist, { maxAge: '7d', index: false }))
app.use((req, res) => res.sendFile(path.join(dist, 'index.html')))
app.listen(PORT, () => console.log(`Wedding site running on http://localhost:${PORT}  (admin: /admin)`))
