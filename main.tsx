import { StrictMode, useEffect, useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const instagram = 'https://www.instagram.com/eliasmoraisjr/';
const links = [
  ['#servicos', 'Serviços'], ['#obras', 'Obras'], ['#opcoes', 'Como contratar'], ['#contato', 'Contato'],
];
type FotoObra = { image: string; detail: string; alt: string; url: string };
type Obra = { title: string; fotos: FotoObra[] };

const obras: Obra[] = [
  {
    title: 'Vila Firenze',
    fotos: [
      { image: 'fachada', detail: 'Fachada residencial', alt: 'Sobrado com fachada bege e esquadrias escuras, visto da rua', url: instagram + 'reel/DcWMIvRxmCh/' },
      { image: 'estrutura', detail: 'Estrutura em execução', alt: 'Estrutura de sobrado em execução com escoramento de madeira', url: instagram + 'reel/DNWgRJjO5OR/' },
      { image: 'obra-firenze-maninho', detail: 'Acabamento interno', alt: 'Ambiente interno em acabamento com lareira revestida e abertura de vidro', url: 'https://www.instagram.com/stories/highlights/18094778855098120/' },
    ],
  },
  {
    title: 'Tropical 3',
    fotos: [{ image: 'obra-tropical-3', detail: 'Fachada em execução', alt: 'Fachada de concreto em obra com andaime e materiais no terreno', url: 'https://www.instagram.com/stories/highlights/18124618273846787/' }],
  },
  {
    title: 'Tropical 2',
    fotos: [{ image: 'obra-tropical-2', detail: 'Preparação do interior', alt: 'Ambiente em obra com paredes revestidas de argamassa e uma janela', url: 'https://www.instagram.com/stories/highlights/18396265570129700/' }],
  },
];
const services = [
  { title: 'Construções ou reformas', description: 'Construção de imóveis e renovação de espaços existentes.' },
  { title: 'Molduras em gesso', description: 'Instalação de molduras para o acabamento dos ambientes.' },
  { title: 'Porcelanatos', description: 'Assentamento de porcelanato para revestir ambientes.' },
  { title: 'Pinturas', description: 'Pintura para renovar e dar acabamento às superfícies.' },
];

function Brand() {
  return <a className="brand" href="#inicio"><img src="/logo-elias.png" alt="Construtora Elias Jr. — início" width="72" height="72" /></a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); menu.current?.focus(); }
    };
    const desktop = window.matchMedia('(min-width: 801px)');
    const resize = () => { if (desktop.matches) setOpen(false); };
    const before = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    window.addEventListener('keydown', close);
    desktop.addEventListener('change', resize);
    return () => {
      document.documentElement.style.overflow = before;
      window.removeEventListener('keydown', close);
      desktop.removeEventListener('change', resize);
    };
  }, [open]);
  return <header className="header"><div className="container header-inner">
    <Brand />
    <button className="menu-toggle" ref={menu} type="button" aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>{open ? 'Fechar menu' : 'Menu'}</button>
    <nav className={open ? 'nav open' : 'nav'} id="navigation" aria-label="Principal">
      {links.map(([href, label]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
    </nav>
    <a className="button header-cta" href="#contato">Solicitar orçamento</a>
  </div></header>;
}

function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="container hero-grid">
      <div className="hero-copy">
        
        <h1 id="hero-title">Construções e reformas em Cascavel</h1>
        <p>A Elias Jr. faz construções e reformas, molduras em gesso, instalação de porcelanato e pinturas. Solicite um orçamento para o serviço que você precisa.</p>
        <div className="hero-actions"><a className="button" href="#contato">Solicitar orçamento</a><a className="text-link" href="#obras">Ver obras</a></div>
      </div>
      <figure className="hero-photo">
        <img src="/fachada.jpg" alt={obras[0].fotos[0].alt} width="1080" height="1920" fetchPriority="high" />
        <figcaption>Obra residencial em Cascavel, PR</figcaption>
      </figure>
    </div>
  </section>;
}

function Card({ title, children }: { title: string; children: ReactNode }) {
  return <article className="card"><h3>{title}</h3>{children}</article>;
}

function Solutions() {
  return <section id="servicos" className="section container">
    <h2>Serviços</h2>
    <div className="three service-grid">
      {services.map(({ title, description }) => (
        <Card key={title} title={title}><p>{description}</p></Card>
      ))}
    </div>
  </section>;
}

function WorkCard({ obra }: { obra: Obra }) {
  const [index, setIndex] = useState(0);
  const total = obra.fotos.length;
  const foto = obra.fotos[index];

  function move(step: number) {
    setIndex(current => (current + step + total) % total);
  }

  return <article className="work" aria-label={obra.title}>
    <div className="work-media">
      <a href={foto.url} target="_blank" rel="noopener noreferrer" aria-label={`Ver ${foto.detail || obra.title} no Instagram`}>
        <img src={`/${foto.image}.jpg`} alt={foto.alt} loading="lazy" />
      </a>
      {total > 1 && <>
        <button className="work-arrow previous" type="button" aria-label={`Foto anterior de ${obra.title}`} onClick={() => move(-1)} />
        <button className="work-arrow next" type="button" aria-label={`Próxima foto de ${obra.title}`} onClick={() => move(1)} />
      </>}
    </div>
    <div className="work-caption">
      <h3>{obra.title}</h3>
      <div className="work-photo-detail" aria-live="polite" aria-atomic="true">
        {foto.detail && <small>{foto.detail}</small>}
        {total > 1 && <small className="work-count" aria-label={`Foto ${index + 1} de ${total}`}>{index + 1} / {total}</small>}
      </div>
    </div>
  </article>;
}

function Portfolio() {
  return <section id="obras" className="section portfolio"><div className="container">
    <div className="section-head"><div><h2>Obras em Cascavel</h2></div><a className="text-link" href={instagram} target="_blank" rel="noopener noreferrer">Ver no Instagram</a></div>
    <div className="three">{obras.map(obra => <WorkCard key={obra.title} obra={obra} />)}</div>
  </div></section>;
}

const testimonials = [
  { service: 'Reforma', rating: 5, quote: 'A reforma deixou a sala mais clara e aproveitou melhor o espaço.' },
  { service: 'Porcelanatos', rating: 5, quote: 'O porcelanato ficou bem alinhado, com juntas uniformes e bom acabamento.' },
  { service: 'Pinturas', rating: 4, quote: 'A pintura renovou os ambientes e a cor ficou como a gente imaginava.' },
];

function TestimonialCard({ quote, service, rating }: typeof testimonials[number]) {
  return (
    <figure className="testimonial">
      <p className="rating">Avaliação de {rating} de 5</p>
      <blockquote>“{quote}”</blockquote>
      <figcaption>{service}</figcaption>
    </figure>
  );
}

function Testimonials() {
  return (
    <section className="section container testimonials">
      <h2>Depoimentos</h2>
      <p className="testimonial-note">Avaliações ilustrativas</p>
      <div className="three">
        {testimonials.map(testimonial => <TestimonialCard key={testimonial.service} {...testimonial} />)}
      </div>
    </section>
  );
}

type Plan = { title: string; description: string; items: string[] };

function Plans({ onChoose }: { onChoose: (value: string) => void }) {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const abort = new AbortController();
    fetch('/planos.json', { signal: abort.signal }).then(response => {
      if (!response.ok) throw new Error('Falha ao carregar opções');
      return response.json() as Promise<Plan[]>;
    }).then(setPlans).catch(() => { if (!abort.signal.aborted) setFailed(true); });
    return () => abort.abort();
  }, []);
  return <section id="opcoes" className="section plans"><div className="container">
    <h2>Como contratar</h2>
    {failed ? <p>As opções estão indisponíveis. <a href="#contato">Fale com a construtora.</a></p> : !plans.length && <p role="status">Carregando opções…</p>}
    <div className="three service-grid">{plans.map(plan => <article className="card plan" key={plan.title}>
      <h3>{plan.title}</h3><p>{plan.description}</p><ul>{plan.items.map(item => <li key={item}>{item}</li>)}</ul>
      <a className="text-link" href="#contato" onClick={() => onChoose(plan.title)}>Pedir orçamento</a>
    </article>)}</div>
  </div></section>;
}

const requiredMessages: Record<string, string> = {
  name: 'Informe seu nome.',
  email: 'Informe seu e-mail.',
  subject: 'Selecione um assunto.',
  message: 'Escreva uma mensagem.',
};

type ContactField = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

function validationMessage(field: ContactField) {
  const { typeMismatch, valid } = field.validity;
  const length = field.value.trim().length;
  if (field.required && length === 0) return requiredMessages[field.name] ?? 'Preencha este campo.';
  if (typeMismatch) return 'Informe um e-mail válido, como nome@exemplo.com.';
  if ('minLength' in field && length < field.minLength) return `Digite pelo menos ${field.minLength} caracteres.`;
  if ('maxLength' in field && field.maxLength >= 0 && length > field.maxLength) return `Digite no máximo ${field.maxLength} caracteres.`;
  return valid ? '' : 'Verifique o valor deste campo.';
}

function Contact({ subject, setSubject }: { subject: string; setSubject: (value: string) => void }) {
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState({ message: '', error: false });
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const fields = form.querySelectorAll<ContactField>('input[required], select[required], textarea[required]');
    for (const field of fields) {
      const message = validationMessage(field);
      if (message) {
        setFeedback({ message, error: true });
        field.focus();
        return;
      }
    }
    setSending(true);
    setFeedback({ message: '', error: false });
    try {
      const response = await fetch('/.netlify/functions/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const body = await response.json() as { message: string };
      setFeedback({ message: body.message, error: !response.ok });
      if (response.ok) {
        form.reset();
        setSubject('');
      }
    } catch {
      setFeedback({ message: 'Não foi possível enviar. Tente novamente em instantes.', error: true });
    } finally {
      setSending(false);
    }
  }
  return <section id="contato" className="section contact"><div className="container contact-grid">
    <div><h2>Fale com a construtora</h2><p>Descreva o serviço que você precisa para pedir um orçamento.</p><a className="text-link" href={instagram} target="_blank" rel="noopener noreferrer">@eliasmoraisjr</a></div>
    <form noValidate onSubmit={submit}>
      <div className="field-grid"><label>Seu nome<input name="name" autoComplete="name" required minLength={2} maxLength={100} /></label>
      <label>Seu e-mail<input name="email" type="email" autoComplete="email" required maxLength={254} /></label></div>
      <label>Assunto<select name="subject" value={subject} onChange={event => setSubject(event.target.value)} required><option value="">Selecione uma opção</option>{services.map(({ title }) => <option key={title}>{title}</option>)}<option>Outro assunto</option></select></label>
      <label>Mensagem<textarea name="message" rows={5} required minLength={10} maxLength={2500} placeholder="Descreva o que você pretende fazer." /></label>
      <label hidden>Site<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <button className="button" type="submit" disabled={sending}>{sending ? 'Enviando…' : 'Enviar mensagem'}</button>
      <div className={feedback.error ? 'feedback error' : 'feedback'} role="status">{feedback.message}</div>
    </form>
  </div></section>;
}

function Footer() {
  return <footer className="footer"><div className="container footer-inner"><Brand /><p>Cascavel, Paraná</p><nav aria-label="Rodapé"><a href={instagram} target="_blank" rel="noopener noreferrer">Instagram</a><a href="#inicio">Voltar ao topo</a></nav></div></footer>;
}

function App() {
  const [subject, setSubject] = useState('');
  return <div id="inicio"><a className="skip" href="#conteudo">Pular para o conteúdo</a><Header /><main id="conteudo"><Hero /><Solutions /><Portfolio /><Testimonials /><Plans onChoose={setSubject} /><Contact subject={subject} setSubject={setSubject} /></main><Footer /></div>;
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
