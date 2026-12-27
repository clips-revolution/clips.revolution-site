const SUPABASE_URL = 'https://qkektomkkoyhhiymfwaz.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_lrdTNG07cLrN3sWwCXliBA_hORExTbw';

module.exports = async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret && req.headers.authorization !== `Bearer ${cronSecret}`) {
    return res.status(401).json({ ok: false, error: 'Unauthorized' });
  }

  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/keep_alive?select=id,label&limit=1`,
      {
        headers: {
          apikey: SUPABASE_PUBLISHABLE_KEY,
        },
      }
    );

    const body = await response.json();
    const ok =
      response.ok &&
      Array.isArray(body) &&
      body.some((row) => row && row.label === 'heartbeat');

    return res.status(ok ? 200 : 502).json({
      ok,
      status: response.status,
      heartbeat: ok,
      checkedAt: new Date().toISOString(),
    });
  } catch (err) {
    return res.status(502).json({
      ok: false,
      error: err && err.message ? err.message : 'Supabase ping failed',
    });
  }
};
