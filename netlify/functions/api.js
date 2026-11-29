// Proxy verso API-Football: la chiave resta in APIFOOTBALL_KEY (variabile d'ambiente Netlify)
const OK = ['/fixtures', '/fixtures/statistics', '/players'];
exports.handler = async (event) => {
  const q = { ...event.queryStringParameters };
  const path = q.path; delete q.path;
  if (!OK.includes(path)) return { statusCode: 400, body: JSON.stringify({ errors: { path: 'Percorso non consentito' } }) };
  if (!process.env.APIFOOTBALL_KEY) return { statusCode: 500, body: JSON.stringify({ errors: { key: 'Manca APIFOOTBALL_KEY su Netlify' } }) };
  try {
    const r = await fetch('https://v3.football.api-sports.io' + path + '?' + new URLSearchParams(q), {
      headers: { 'x-apisports-key': process.env.APIFOOTBALL_KEY }
    });
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=300' },
      body: await r.text()
    };
  } catch (e) {
    return { statusCode: 502, body: JSON.stringify({ errors: { rete: String(e) } }) };
  }
};
