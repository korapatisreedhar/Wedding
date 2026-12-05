# Pavani & Kishore Babu - Wedding Invitation

Stack: React + Vite (frontend), Three.js (3D petals and lights), GSAP + ScrollTrigger (scroll animation),
Node + Express + SQLite (RSVP database and /admin page).

## 1. Change details
Edit `src/data/wedding.js` (names, dates, venue, phone, map links, photo names). Nothing else needs editing.

## 2. Add media
Put tirumala.jpg, tirumala-song.mp3 and photo1-4.jpg in `public/assets/` (see README.txt there).

## 3. Build and run
    npm install
    npm run build
    ADMIN_KEY=your-secret-key PORT=3000 npm start      (Windows: set ADMIN_KEY=... then npm start)
Open http://localhost:3000   |   RSVP replies: http://localhost:3000/admin

For development with live reload: run `npm start` in one terminal and `npx vite` in another.

## 4. Put it on your domain
A) Hosting with Node.js (VPS, cPanel "Setup Node.js App", Render, Railway, Hostinger Node):
   upload this folder (without node_modules), run `npm install && npm run build`,
   set env ADMIN_KEY and start with `npm start`. Point your domain to it. RSVPs are saved in server/data/rsvp.db
   (keep that file safe and back it up).
B) Static hosting only (no Node): upload the contents of `dist/` to public_html. Everything works except the
   database - the RSVP form then opens WhatsApp with the reply instead.

## 5. Always change ADMIN_KEY
The default key is only for testing.
"# Wedding" 
