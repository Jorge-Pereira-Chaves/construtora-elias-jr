import nodemailer from 'nodemailer';

function json(status: number, message: string, headers?: HeadersInit) {
  return Response.json({ message }, { status, headers });
}

export default async function sendEmail(request: Request) {
  if (request.method !== 'POST') {
    return json(405, 'Método não permitido.', { Allow: 'POST' });
  }
  if (!request.headers.get('content-type')?.startsWith('application/json')) {
    return json(415, 'Formato não suportado.');
  }

  const raw = await request.text();
  if (raw.length > 12_000) return json(413, 'Mensagem muito longa.');

  const data: unknown = await new Response(raw).json().catch(() => null);
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return json(400, 'Dados inválidos.');
  }
  const fields = data as Record<string, unknown>;
  const name = typeof fields.name === 'string' ? fields.name.trim() : '';
  const email = typeof fields.email === 'string' ? fields.email.trim() : '';
  const subject = typeof fields.subject === 'string' ? fields.subject.trim() : '';
  const message = typeof fields.message === 'string' ? fields.message.trim() : '';

  if (fields.website) return json(200, 'Mensagem enviada com sucesso.');
  if (name.length < 2 || name.length > 100 || email.length > 254 ||
      !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) ||
      subject.length < 2 || subject.length > 120 || /[\r\n]/.test(subject) ||
      message.length < 10 || message.length > 2500) {
    return json(400, 'Confira o nome, o e-mail, o assunto e a mensagem.');
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM, CONTACT_TO } = process.env;
  const port = Number(SMTP_PORT || 587);
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !MAIL_FROM || !CONTACT_TO ||
      !Number.isInteger(port) || port < 1 || port > 65535) {
    return json(503, 'O serviço de contato está temporariamente indisponível.');
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST, port, secure: port === 465, requireTLS: port !== 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 5000, greetingTimeout: 5000, socketTimeout: 8000,
  });

  try {
    const result = await transporter.sendMail({
      from: MAIL_FROM, to: CONTACT_TO, replyTo: email,
      subject: `[Contato] ${subject}`,
      text: `Nome: ${name}\nE-mail: ${email}\nAssunto: ${subject}\n\n${message}`,
    });
    if (!result.accepted.length) return json(502, 'Falha no envio. Tente novamente.');
    return json(200, 'Mensagem enviada com sucesso.');
  } catch {
    return json(502, 'Falha no envio. Tente novamente.');
  }
}
