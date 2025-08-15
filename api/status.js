export default async function handler(req, res) {
  try {
    const r = await fetch("https://vinihp.truesecurity.com.br/radio/status.php?get=data", {
      headers: { "user-agent": "Mozilla/5.0" },
      cache: "no-store",
      // timeout padrão é suficiente; Vercel Node 18+ tem fetch nativo
    });
    const text = await r.text();
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.status(r.ok ? 200 : r.status).send(text);
  } catch (e) {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.status(500).json({ success:false, msg: "proxy error", error: String(e) });
  }
}
