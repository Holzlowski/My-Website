import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { SOCIAL_LINKS } from '../constants';
import proCopy from './proCopy';
import { getMail, legalComplete } from '../legal/legalData';
import CrewPosters from '../components/CrewPosters/CrewPosters';
import avatar from '../assets/images/portrait-pro.jpg';
import spell from '../assets/images/programming/SpellDashboard1.webp';
import plugins from '../assets/images/programming/foundry-plugins.webp';
import arkmon from '../assets/images/gameDevelopment/Arkmon Logo.jpg';
import druck from '../assets/images/programming/Druckmanufaktur.jpg';
import buch from '../assets/images/digitalArt/FussballBuch.webp';
import fee from '../assets/images/penAndPaper/gute-fee.jpg';
import opBanner from '../assets/images/penAndPaper/op-banner.jpg';
// Kampagnen-Looks: alles Reise-Momente im Abendlicht, damit die Reihe zusammenpasst
import lookOp from '../assets/images/penAndPaper/look-op-deck.webp';
import lookWinter from '../assets/images/penAndPaper/look-winter-feuer.webp';
import lookRunen from '../assets/images/penAndPaper/look-runen-wald.webp';
import lookSot from '../assets/images/penAndPaper/look-sot-bruecke.webp';
import './ProHome.css';

const workImages = [spell, plugins, arkmon, druck, buch, fee];
const looks = [lookOp, lookWinter, lookRunen, lookSot];
const stack = ['TypeScript', 'Angular', 'React', 'Node.js', 'Firebase', 'Unity · C#', 'PyTorch', 'Figma', 'Blender'];

export default function ProHome() {
  const { i18n } = useTranslation();
  const lang = i18n.language?.startsWith('en') ? 'en' : 'de';
  const c = proCopy[lang];

  // Ohne Maus (Handy, Tablet): Projektbild wird farbig, sobald es mittig im Bild ist
  useEffect(() => {
    if (!window.matchMedia('(hover: none)').matches || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('is-lit', e.isIntersecting)),
      { rootMargin: '-35% 0px -35% 0px' }
    );
    document.querySelectorAll('.pro-case').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [lang]);

  return (
    <div className="pro">
      <header className="pro-header">
        <div className="pro-wrap pro-header-inner">
          <Link to="/" className="pro-logo">David Holz<span>.</span></Link>
          <nav className="pro-nav" aria-label="Hauptnavigation">
            <a href="#leistungen">{c.nav.services}</a>
            <a href="#arbeiten">{c.nav.work}</a>
            <a href="#leseseiten">{c.nav.reader}</a>
            <a href="#kontakt">{c.nav.contact}</a>
          </nav>
          <div className="pro-header-tools">
            <div className="pro-lang" role="group" aria-label="Sprache">
              <button className={lang === 'de' ? 'on' : ''} onClick={() => i18n.changeLanguage('de')}>DE</button>
              <button className={lang === 'en' ? 'on' : ''} onClick={() => i18n.changeLanguage('en')}>EN</button>
            </div>
            <Link to="/persoenlich" className="pro-switch">{c.nav.personal} <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </header>

      <main>
        <section className="pro-hero">
          <div className="pro-wrap pro-hero-grid">
            <div>
              <p className="pro-kicker"><span className="pro-dot" />{c.hero.kicker}</p>
              <h1>{c.hero.title[0]}<br /><em>{c.hero.title[1]}</em></h1>
              <p className="pro-lead">{c.hero.lead}</p>
              <div className="pro-actions">
                <a className="pro-btn" href="#kontakt">{c.hero.primary}</a>
                <a className="pro-btn ghost" href="#arbeiten">{c.hero.secondary}</a>
              </div>
            </div>
            <div className="pro-portrait">
              <img src={avatar} alt="David Holz" />
              <ul className="pro-facts">
                {c.hero.facts.map(([a, b]) => <li key={a}><strong>{a}</strong><span>{b}</span></li>)}
              </ul>
            </div>
          </div>
          <div className="pro-wrap pro-stack">
            <span>{c.stackTitle}</span>
            <ul>{stack.map(s => <li key={s}>{s}</li>)}</ul>
          </div>
        </section>

        <section id="leistungen" className="pro-section">
          <div className="pro-wrap">
            <h2 className="pro-h2">{c.services.title}</h2>
            <div className="pro-services">
              {c.services.items.map(s => (
                <article key={s.n} className="pro-service">
                  <span className="pro-num">{s.n}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="arbeiten" className="pro-section alt">
          <div className="pro-wrap">
            <div className="pro-section-head">
              <h2 className="pro-h2">{c.work.title}</h2>
              <Link to="/Programming" className="pro-more">{c.work.all} →</Link>
            </div>
            <div className="pro-work">
              {c.work.items.map((w, i) => (
                <Link key={w.title} to={w.to} className={`pro-case pro-case-${i}`}>
                  <div className="pro-case-img"><img src={workImages[i]} alt="" loading="lazy" /></div>
                  <div className="pro-case-body">
                    <span className="pro-tag">{w.tag}</span>
                    <h3>{w.title}</h3>
                    <p>{w.text}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="pro-section pro-nda">
          <div className="pro-wrap">
            <p className="pro-kicker">{c.nda.kicker}</p>
            <h2 className="pro-h2">{c.nda.title}</h2>
            <p className="pro-lead">{c.nda.lead}</p>
            <div className="pro-nda-grid">
              {c.nda.items.map(n => (
                <article key={n.title} className="pro-nda-card">
                  <span className="pro-tag">{n.tag}</span>
                  <h3>{n.title}</h3>
                  <p>{n.text}</p>
                  <ul>{n.stack.map(s => <li key={s}>{s}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="leseseiten" className="pro-section pro-reader">
          <div className="pro-wrap pro-reader-grid">
            <div>
              <p className="pro-kicker light">{c.reader.kicker}</p>
              <h2 className="pro-h2">{c.reader.title}</h2>
              <p className="pro-lead">{c.reader.lead}</p>
              <div className="pro-ps">
                <div><h4>{c.reader.problemTitle}</h4><p>{c.reader.problem}</p></div>
                <div><h4>{c.reader.solutionTitle}</h4><p>{c.reader.solution}</p></div>
              </div>
              <ul className="pro-features">
                {c.reader.features.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}
              </ul>
            </div>
            <div className="pro-showcase">
              <div className="pro-stage" style={{ backgroundImage: `url(${opBanner})` }}>
                <CrewPosters replayLabel={c.reader.showcase.replay} />
              </div>
              <p className="pro-note">{c.reader.note}</p>
              <p className="pro-looks-title">{c.reader.showcase.looks}</p>
              <div className="pro-looks">
                {looks.map((src, i) => <img key={src} src={src} alt="" loading="lazy" className={`pro-look-${i}`} />)}
              </div>
              <Link to="/Pen-and-Paper" className="pro-more light">{c.reader.showcase.more}</Link>
            </div>
          </div>
        </section>

        <section className="pro-section">
          <div className="pro-wrap">
            <h2 className="pro-h2">{c.process.title}</h2>
            <ol className="pro-steps">
              {c.process.steps.map(([t, d], i) => (
                <li key={t}><span>{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section id="kontakt" className="pro-contact">
          <div className="pro-wrap">
            <h2>{c.contact.title}</h2>
            <p>{c.contact.text}</p>
            <div className="pro-actions">
              <a className="pro-btn light" href={`mailto:${getMail()}`}>{c.contact.mail}</a>
              <a className="pro-btn ghost light" href={SOCIAL_LINKS.LINKEDIN} target="_blank" rel="noopener noreferrer">{c.contact.linkedin}</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="pro-footer">
        <div className="pro-wrap">
          <span>© {new Date().getFullYear()} David Holz · {c.footer}</span>
          <nav className="pro-footer-links" aria-label="Rechtliches">
            {legalComplete && <Link to="/impressum">Impressum</Link>}
            {legalComplete && <Link to="/datenschutz">{lang === 'en' ? 'Privacy' : 'Datenschutz'}</Link>}
            <Link to="/persoenlich">{c.nav.personal} →</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
