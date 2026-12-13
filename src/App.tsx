import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, Code2, Menu,
  MessageCircle, MonitorSmartphone, PenTool, RefreshCw, ShoppingBag,
  Sparkles, X,
} from 'lucide-react';

const projects = [
  {
    number: '01',
    title: 'A dining experience, online',
    category: 'Hospitality · Website concept',
    description: 'A warm, visual restaurant experience with room for the food, atmosphere and story to lead.',
    outcome: 'Designed to make exploring the experience and making an enquiry feel simple.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85',
    alt: 'Warmly lit restaurant interior prepared for guests',
    tag: 'Concept project',
    tall: true,
  },
  {
    number: '02',
    title: 'Hill Tech Hub',
    category: 'Technology · Business website concept',
    description: 'A clear digital storefront direction for a business focused on laptops, phones and device support.',
    outcome: 'A more organised way for customers to explore products and find repair support.',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1400&q=85',
    alt: 'Laptop computer on a clean desk',
    tag: 'Demo concept',
    tall: false,
  },
  {
    number: '03',
    title: 'Maison Lévêque',
    category: 'Fashion · Editorial storefront concept',
    description: 'A refined digital presentation for a fashion label, built around strong imagery and considered typography.',
    outcome: 'A more focused first impression and a cleaner way to discover collections.',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1400&q=85',
    alt: 'Editorial fashion portrait in a contemporary outfit',
    tag: 'Personal concept',
    tall: false,
  },
  {
    number: '04',
    title: 'Neuralytik',
    category: 'Digital product · SaaS concept',
    description: 'A structured product website concept that makes a technical service easier to understand.',
    outcome: 'A clearer route from learning what the product does to requesting a conversation.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=85',
    alt: 'Close-up of a modern circuit board',
    tag: 'Personal concept',
    tall: true,
  },
];

const services = [
  { icon: PenTool, n: '01', title: 'Website design', text: 'Clear structure, thoughtful layouts and a visual identity that makes your business feel credible from the first click.' },
  { icon: Code2, n: '02', title: 'Website development', text: 'Responsive, fast and carefully built websites that work smoothly across phones, tablets and desktops.' },
  { icon: RefreshCw, n: '03', title: 'Redesign & improvement', text: 'A more modern, useful experience for businesses ready to improve an existing website.' },
  { icon: ShoppingBag, n: '04', title: 'Business & e-commerce sites', text: 'Digital spaces that present your services, products and customer journey with clarity.' },
];

const initialForm = { name: '', business: '', email: '', project: 'Business website', details: '' };
type FormFields = typeof initialForm;

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState<FormFields>(initialForm);
  const [formReady, setFormReady] = useState(false);

  const updateForm = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = event.currentTarget;
    setForm((current) => ({ ...current, [name]: value }));
    setFormReady(false);
  };

  const submitEnquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = [
      'Hello BlueNiq, I would like to discuss a website project.',
      '',
      'Name: ' + form.name,
      'Business: ' + (form.business || 'Not provided'),
      'Email: ' + form.email,
      'Project: ' + form.project,
      'Project details: ' + form.details,
    ].join('\n');
    window.open('https://wa.me/?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
    setFormReady(true);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="BlueNiq home" onClick={closeMenu}>
          <span className="wordmark-symbol">B<span>.</span></span><span>BLUENIQ</span>
        </a>
        <button className="mobile-menu-button" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a href="#work" onClick={closeMenu}>Selected work</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Start a project <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> Independent web design &amp; development</p>
            <h1>Good websites make good businesses <em>stand out.</em></h1>
            <p className="hero-intro">I’m the creative mind behind BlueNiq. I design and build thoughtful digital experiences that help businesses show up clearly, earn trust and move forward.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore selected work <ArrowUpRight size={17} /></a>
              <a className="text-link" href="#contact">Let’s talk <ArrowRight size={17} /></a>
            </div>
            <div className="hero-note"><span className="note-dot" /><span>Independent studio · Based in Nigeria · Working worldwide</span></div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-frame">
              <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1500&q=90" alt="Creative workspace with a laptop and design tools" />
              <div className="image-caption"><span>Thoughtful by design.</span><span>01 / 04</span></div>
            </div>
            <div className="hero-stamp" aria-hidden="true"><span>DESIGN</span><span className="stamp-star">✳</span><span>DEVELOP</span></div>
          </div>
          <a href="#work" className="scroll-cue" aria-label="Scroll to selected work"><ArrowDown size={16} /> Scroll to explore</a>
        </section>

        <section className="intro-strip">
          <div className="section-wrap intro-strip-inner">
            <p>Not just a website.</p>
            <p>A considered first impression, a clearer customer journey and a digital home built around your business.</p>
          </div>
        </section>

        <section id="work" className="work-section section-wrap section-block">
          <div className="section-heading">
            <div><p className="eyebrow">A few things I’ve been shaping</p><h2>Selected <em>work.</em></h2></div>
            <p className="section-heading-aside">A collection of website concepts and creative explorations. Each project starts with a business need and is shaped into a clear digital experience.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className={'project-card ' + (project.tall ? 'project-card-tall' : '')} key={project.number}>
                <div className="project-image">
                  <img src={project.image} alt={project.alt} loading="lazy" />
                  <span className="project-tag">{project.tag}</span><span className="project-number">{project.number}</span>
                </div>
                <div className="project-info">
                  <div className="project-title-row">
                    <div><p className="project-category">{project.category}</p><h3>{project.title}</h3></div>
                    <span className="project-arrow"><ArrowUpRight size={19} /></span>
                  </div>
                  <p className="project-description">{project.description}</p>
                  <p className="project-result"><span>DESIGN OUTCOME</span>{project.outcome}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="work-disclaimer">Portfolio note: selected items are independent concepts and demonstrations created to showcase design direction. They are not presented as commissioned client projects, and no performance figures are implied.</p>
        </section>

        <section id="about" className="about-section">
          <div className="section-wrap about-grid">
            <div className="about-label"><p className="eyebrow">A little about BlueNiq</p><span className="about-mark">B<span>.</span></span></div>
            <div className="about-copy">
              <h2>Clarity first.<br /><em>Good design always.</em></h2>
              <p>BlueNiq is an independent web design and development brand focused on helping businesses build a stronger presence online. My approach brings together clean design, practical thinking and dependable development.</p>
              <p>I believe a website should do more than look attractive. It should tell people who you are, make your offer easy to understand and give the right customers a simple next step.</p>
              <a className="text-link text-link-light" href="#contact">A project in mind? Let’s talk <ArrowUpRight size={17} /></a>
            </div>
            <div className="about-side-note"><div className="about-side-rule" /><p>Thoughtful details.<br />Useful experiences.<br />Built for real people.</p></div>
          </div>
        </section>

        <section id="services" className="services-section section-wrap section-block">
          <div className="section-heading">
            <div><p className="eyebrow">What I can help with</p><h2>Services with <em>purpose.</em></h2></div>
            <p className="section-heading-aside">From the first idea to the final launch, the focus stays on what your business needs and what your customers need to do.</p>
          </div>
          <div className="service-list">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article className="service-row" key={service.n}>
                  <span className="service-number">{service.n}</span><span className="service-icon"><Icon size={23} strokeWidth={1.6} /></span>
                  <div className="service-copy"><h3>{service.title}</h3><p>{service.text}</p></div>
                  <a className="service-link" href="#contact" aria-label={'Enquire about ' + service.title}><ArrowUpRight size={21} /></a>
                </article>
              );
            })}
          </div>
          <div className="services-foot">
            <span><Check size={16} /> Mobile-first, responsive design</span>
            <span><Check size={16} /> Clear communication throughout</span>
            <span><Check size={16} /> Built around your goals</span>
          </div>
        </section>

        <section className="statement-section">
          <div className="section-wrap statement-inner">
            <Sparkles className="statement-spark" size={25} />
            <p>Let’s make your next<br /><em>digital move</em> a good one.</p>
            <a className="button button-light" href="#contact">Start a conversation <ArrowUpRight size={17} /></a>
          </div>
        </section>

        <section id="contact" className="contact-section section-wrap section-block">
          <div className="contact-intro">
            <p className="eyebrow">Have a project in mind?</p><h2>Let’s build<br /><em>something good.</em></h2>
            <p className="contact-lead">Tell me a little about your business and what you’re looking to create. I’ll use your brief to understand the project and the next best step.</p>
            <div className="contact-detail"><span className="contact-detail-icon"><MessageCircle size={19} /></span><div><span className="detail-label">QUICK ENQUIRIES</span><a href="https://wa.me/?text=Hello%20BlueNiq%2C%20I%20would%20like%20to%20discuss%20a%20website%20project." target="_blank" rel="noreferrer">Continue with WhatsApp <ArrowUpRight size={15} /></a></div></div>
            <div className="contact-detail"><span className="contact-detail-icon"><MonitorSmartphone size={19} /></span><div><span className="detail-label">THE FOCUS</span><p>Useful websites, carefully made.</p></div></div>
          </div>
          <form className="contact-form" onSubmit={submitEnquiry}>
            <div className="form-heading"><span>PROJECT ENQUIRY</span><span>01 — 05</span></div>
            <div className="form-row">
              <label>Your name<input name="name" value={form.name} onChange={updateForm} placeholder="e.g. Alex James" required /></label>
              <label>Business name<input name="business" value={form.business} onChange={updateForm} placeholder="Your business or brand" /></label>
            </div>
            <label>Email address<input name="email" type="email" value={form.email} onChange={updateForm} placeholder="you@example.com" required /></label>
            <label>What do you need?
              <select name="project" value={form.project} onChange={updateForm}>
                <option>Business website</option><option>Landing page</option><option>Website redesign</option><option>E-commerce website</option><option>Website maintenance</option><option>Something else</option>
              </select>
            </label>
            <label>Tell me about your project<textarea name="details" value={form.details} onChange={updateForm} placeholder="A little about your business, your goals and what you have in mind..." rows={4} required /></label>
            <button className="button button-primary form-submit" type="submit">Prepare WhatsApp enquiry <ArrowUpRight size={17} /></button>
            {formReady && <p className="form-feedback" role="status">Your message has been prepared in WhatsApp. Choose the BlueNiq contact and send it to start the conversation.</p>}
            <p className="form-privacy">Your details are used only to prepare the enquiry message. Review it in WhatsApp before sending.</p>
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-wrap footer-top">
          <a className="wordmark footer-wordmark" href="#top"><span className="wordmark-symbol">B<span>.</span></span><span>BLUENIQ</span></a>
          <p>Thoughtful websites.<br />Built with purpose.</p>
          <a className="back-top" href="#top">Back to top <ArrowUpRight size={15} /></a>
        </div>
        <div className="section-wrap footer-bottom"><span>© {new Date().getFullYear()} BlueNiq. All rights reserved.</span><span>Independent web design &amp; development</span></div>
      </footer>
    </div>
  );
}

export default App;
