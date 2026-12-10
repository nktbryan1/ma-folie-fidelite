// Réveil quotidien : interroge la base Supabase pour qu'elle ne soit jamais mise en pause
// (le forfait gratuit met en pause une base inactive pendant une semaine).
// Lancé chaque jour par la tâche planifiée déclarée dans vercel.json.
const URL_BASE = "https://rommwfibhucozktphmdv.supabase.co";
// Clé publique (la même que dans config.js) : elle ne donne accès qu'à ce que la base autorise au public.
const KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJvbW13ZmliaHVjb3prdHBobWR2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU2MTY3OTEsImV4cCI6MjExMTE5Mjc5MX0.PCHO04Eypz1bIffrfJkngDackYskT8lyxpZL2jQptkQ";

module.exports = async (req, res) => {
  try {
    const r = await fetch(URL_BASE + "/rest/v1/settings?select=stamps&id=eq.1", {
      headers: { apikey: KEY, Authorization: "Bearer " + KEY }
    });
    res.status(r.ok ? 200 : 502).json({ ok: r.ok, status: r.status, at: new Date().toISOString() });
  } catch (e) {
    res.status(502).json({ ok: false, error: String(e && e.message || e) });
  }
};
