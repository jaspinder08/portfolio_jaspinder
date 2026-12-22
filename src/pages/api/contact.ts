import type { APIRoute } from 'astro';

// Runs as a Vercel serverless function. Receives both contact forms and emails them to you through Resend.
// Settings (Vercel → Settings → Environment Variables, or .env locally):
//   RESEND_API_KEY  your Resend API key (required)
//   CONTACT_TO      the inbox that receives messages (required)
//   CONTACT_FROM    sender, e.g. "Portfolio <hello@yourdomain.com>" (optional; defaults to Resend's test sender,
//                   which can only deliver to the email address of your own Resend account)
export const prerender = false;

const LIMITS: Record<string, number> = { name: 80, email: 120, company: 100, role: 100, employment: 40, location: 100, link: 300, type: 60, timeline: 60, budget: 60, message: 3000 };
const REQUIRED = { hire: ['name', 'email', 'company', 'role', 'message'], project: ['name', 'email', 'type', 'message'] } as const;
const LABELS: Record<string, string> = { name: 'Name', email: 'Email', company: 'Company', role: 'Role', employment: 'Employment type', location: 'Location', link: 'Job link', type: 'Looking for', timeline: 'Timeline', budget: 'Budget', message: 'Message' };

const json = (status: number, body: object) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const clean = (s: string) => s.replace(/[\r\n]+/g, ' ').trim(); // no header injection via subject/reply-to

export const POST: APIRoute = async ({ request }) => {
  const key = import.meta.env.RESEND_API_KEY ?? process.env.RESEND_API_KEY;
  const to = import.meta.env.CONTACT_TO ?? process.env.CONTACT_TO;
  const from = import.meta.env.CONTACT_FROM ?? process.env.CONTACT_FROM ?? 'Portfolio <onboarding@resend.dev>';
  if (!key || !to) return json(500, { error: 'Contact form is not configured.' });

  let form: FormData;
  try { form = await request.formData(); } catch { return json(400, { error: 'Invalid form data.' }); }
  if (String(form.get('_gotcha') || '')) return json(200, { ok: true }); // spam trap: pretend success

  const kind = form.get('form') === 'Hire me (recruiter)' ? 'hire' : 'project';
  const f: Record<string, string> = {};
  for (const k of Object.keys(LIMITS)) f[k] = String(form.get(k) ?? '').trim().slice(0, LIMITS[k]);

  // same rules as the browser checks, enforced again on the server
  for (const k of REQUIRED[kind]) if (!f[k]) return json(400, { error: `${LABELS[k]} is required.` });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) return json(400, { error: 'Please enter a valid email address.' });
  if (f.message.length < 20) return json(400, { error: 'Message needs at least 20 characters.' });
  if (f.link && !/^https?:\/\//i.test(f.link)) return json(400, { error: 'The job link must start with http:// or https://.' });

  const subject = clean(kind === 'hire' ? `Hire me: ${f.role} at ${f.company}` : `Project enquiry: ${f.type}`);
  const rows = Object.keys(LABELS).filter((k) => k !== 'message' && f[k]);
  const text = `${kind === 'hire' ? 'Recruiter message' : 'Project enquiry'} from the portfolio\n\n${rows.map((k) => `${LABELS[k]}: ${f[k]}`).join('\n')}\n\n${f.message}`;
  const html = `<div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.55;color:#1d1416">
    <p style="color:#7a2633;font-size:12px;letter-spacing:.08em;text-transform:uppercase;margin:0 0 12px">${kind === 'hire' ? 'Recruiter message' : 'Project enquiry'}</p>
    <table style="border-collapse:collapse;margin-bottom:16px">${rows.map((k) => `<tr><td style="padding:3px 16px 3px 0;color:#6b5e59">${LABELS[k]}</td><td style="padding:3px 0">${esc(f[k])}</td></tr>`).join('')}</table>
    <p style="white-space:pre-wrap;margin:0">${esc(f.message)}</p></div>`;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [to], reply_to: clean(f.email), subject, text, html }),
    });
    if (!res.ok) { console.error('Resend error', res.status, await res.text()); return json(502, { error: 'Could not send right now.' }); }
  } catch (e) { console.error('Resend request failed', e); return json(502, { error: 'Could not send right now.' }); }
  return json(200, { ok: true });
};

export const ALL: APIRoute = () => json(405, { error: 'Method not allowed' });
