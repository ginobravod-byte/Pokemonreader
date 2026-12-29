
export default async (req) => {
  const key = process.env.TCGMATCH_API_KEY;
  if (!key) return Response.json({ error: { message: 'Falta TCGMATCH_API_KEY en Netlify' } }, { status: 500 });
  const p = new URL(req.url).searchParams;
  const id = p.get('id'), q = (p.get('q') || '').slice(0, 200);
  let path;
  if (/^\d{1,12}$/.test(id || '')) path = `/cards/${id}/price`;
  else if (q) path = `/cards?game=pokemon&limit=10&q=${encodeURIComponent(q)}`;
  else return Response.json({ error: { message: 'Consulta vacía' } }, { status: 400 });
  const r = await fetch('https://api.tcgmatch.cl/v1/marketplace' + path, { headers: { Authorization: `Bearer ${key}` } });
  return new Response(await r.text(), { status: r.status, headers: { 'Content-Type': 'application/json' } });
};
export const config = { path: '/api/tcgmatch' };
