// Vercel serverless function: POST /api/contact
// Sends the contact form to your inbox using Resend (https://resend.com).
// Required env vars: RESEND_API_KEY, CONTACT_TO_EMAIL
// Optional env var:  CONTACT_FROM_EMAIL (default: onboarding@resend.dev)

const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
  const { name = '', phone = '', email = '', service = '', message = '', website = '' } = body;

  // Honeypot: bots fill this hidden field, humans don't
  if (website) return res.status(200).json({ ok: true });

  if (!name.trim() || !phone.trim() || !message.trim()) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  if (name.length > 200 || phone.length > 50 || email.length > 200 || service.length > 300 || message.length > 5000) {
    return res.status(400).json({ error: 'Input too long' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || 'onboarding@resend.dev';
  if (!apiKey || !to) {
    return res.status(500).json({ error: 'Server email is not configured' });
  }

  const html = `
    <div dir="rtl" style="font-family:Tahoma,Arial,sans-serif;line-height:1.8">
      <h2>رسالة جديدة من موقع إيتاك</h2>
      <p><strong>الاسم:</strong> ${esc(name)}</p>
      <p><strong>الهاتف:</strong> <span dir="ltr">${esc(phone)}</span></p>
      <p><strong>البريد الإلكتروني:</strong> ${esc(email) || '—'}</p>
      <p><strong>الخدمة المطلوبة:</strong> ${esc(service) || '—'}</p>
      <p><strong>الرسالة:</strong></p>
      <p style="white-space:pre-wrap">${esc(message)}</p>
    </div>`;

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: `ETAC Website <${from}>`,
        to: [to],
        reply_to: /^\S+@\S+\.\S+$/.test(email) ? email : undefined,
        subject: `رسالة جديدة من ${name} - موقع إيتاك`,
        html,
      }),
    });
    if (!r.ok) {
      console.error('Resend error', r.status, await r.text());
      return res.status(502).json({ error: 'Failed to send email' });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Unexpected error' });
  }
};
