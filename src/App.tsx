import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, Copy, Download } from 'lucide-react';
import { ZynoLogo, downloadZynoSvg } from './components/ZynoLogo';
import { CONTENT, Lang } from './data/content';

const LOCKUPS = [
  {
    id: 'mint-paper',
    label: 'Mint / Paper',
    bg: '#F7F4EE',
    color: '#16D3A5',
    textColor: '#1D2924',
    file: 'zyno-mark-mint.svg',
  },
  {
    id: 'forest-white',
    label: 'Forest / White',
    bg: '#FFFFFF',
    color: '#226B57',
    textColor: '#1D2924',
    file: 'zyno-mark-forest.svg',
  },
  {
    id: 'ink-paper',
    label: 'Ink / Paper',
    bg: '#F1ECE2',
    color: '#1D2924',
    textColor: '#1D2924',
    file: 'zyno-mark-ink.svg',
  },
  {
    id: 'mint-forest',
    label: 'Mint / Forest',
    bg: '#226B57',
    color: '#16D3A5',
    textColor: '#FFFFFF',
    file: 'zyno-mark-mint.svg',
  },
];

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [scrolled, setScrolled] = useState(false);
  const [activeVoice, setActiveVoice] = useState(0);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  /* Motion section temporarily hidden — re-enable when custom assets are ready
  const [pullOffset, setPullOffset] = useState(0);
  const dragStartY = useRef<number | null>(null);
  */

  const t = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCopyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1400);
  };

  /* Motion section temporarily hidden — re-enable when custom assets are ready
  const handleElasticPointerDown = (e: React.PointerEvent) => {
    dragStartY.current = e.clientY;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handleElasticPointerMove = (e: React.PointerEvent) => {
    if (dragStartY.current === null) return;
    const delta = Math.max(0, Math.min(44, e.clientY - dragStartY.current));
    setPullOffset(delta * 0.14);
  };

  const handleElasticPointerUp = () => {
    if (dragStartY.current !== null && pullOffset < 0.5) {
      // Quick click bounce
      setPullOffset(4.5);
      window.setTimeout(() => setPullOffset(0), 180);
    } else {
      setPullOffset(0);
    }
    dragStartY.current = null;
  };
  */

  const currentVoice = t.presence.voices[activeVoice];

  return (
    <div className="zy-app">
      {/* Minimal Sticky Navigation */}
      <header className={`zy-nav ${scrolled ? 'zy-nav--scrolled' : ''}`}>
        <div className="zy-nav__inner">
          <a href="#top" className="zy-nav__brand">
            <ZynoLogo size={28} color={scrolled ? '#226B57' : '#16D3A5'} />
            <span>{t.nav.brand}</span>
          </a>

          <nav className="zy-nav__links" aria-label="Brand book sections">
            <a href="#presence">{t.nav.presence}</a>
            <a href="#mark">{t.nav.mark}</a>
            <a href="#imagery">{t.nav.photos}</a>
            <a href="#color">{t.nav.color}</a>
            <a href="#typography">{t.nav.type}</a>
            {/* <a href="#motion">{t.nav.motion}</a> */}
          </nav>

          <div className="zy-nav__actions">
            <button
              type="button"
              className="zy-pill-btn"
              onClick={() => setLang((prev) => (prev === 'en' ? 'fa' : 'en'))}
              aria-label="Toggle language"
            >
              {lang === 'en' ? 'FA' : 'EN'}
            </button>
            <button
              type="button"
              className="zy-pill-btn"
              onClick={() => downloadZynoSvg('#16D3A5', 'zyno-mark.svg')}
            >
              <Download size={13} />
              <span>{t.nav.downloadSvg}</span>
            </button>
          </div>
        </div>
      </header>

      {/* 00 Full-Bleed Cover Hero */}
      <section id="top" className="zy-hero">
        <img
          src="/images/physio-knee.jpg"
          alt="Zyno physiotherapy care"
          className="zy-hero__bg"
        />
        <div className="zy-hero__veil" />
        <div className="zy-hero__content">
          <div className="zy-hero__left">
            <div className="zy-hero__eyebrow">
              <span className="zy-hero__dot" />
              <span>{t.hero.eyebrow}</span>
            </div>
            <h1 className="zy-hero__title">{t.hero.title}</h1>
            <p className="zy-hero__sub">{t.hero.subtitle}</p>
          </div>

          <a href="#presence" className="zy-hero__scroll">
            <span>{t.hero.scroll}</span>
            <ArrowDown size={14} />
          </a>
        </div>
      </section>

      {/* 01 Full-Bleed Split: "I Am Here." */}
      <section id="presence" className="zy-split">
        <div className="zy-split__media">
          {t.presence.voices.map((v, i) => (
            <img
              key={v.id}
              src={v.image}
              alt={v.label}
              className={`zy-split__img ${i === activeVoice ? 'zy-split__img--active' : ''}`}
            />
          ))}
          <div className="zy-split__media-badge">
            <ZynoLogo size={20} color="#226B57" sparkle={currentVoice.sparkle} />
            <span>{currentVoice.label}</span>
          </div>
        </div>

        <div className="zy-split__panel">
          <div className="zy-head__left" style={{ marginBottom: 14 }}>
            <span className="zy-index">{t.presence.index}</span>
            <h2 className="zy-title">{t.presence.title}</h2>
          </div>
          <p className="zy-subtitle">{t.presence.subtitle}</p>

          <div className="zy-voices" role="tablist" aria-label="Ecosystem voices">
            {t.presence.voices.map((v, idx) => (
              <button
                key={v.id}
                type="button"
                role="tab"
                aria-selected={idx === activeVoice}
                className={`zy-voice-pill ${idx === activeVoice ? 'zy-voice-pill--active' : ''}`}
                onClick={() => setActiveVoice(idx)}
              >
                {v.label}
              </button>
            ))}
          </div>

          <div className="zy-quote-box">
            <ZynoLogo
              size={36}
              color="#16D3A5"
              sparkle={currentVoice.sparkle}
            />
            <p className="zy-quote-text">{currentVoice.quote}</p>
          </div>
        </div>
      </section>

      {/* 02 The Mark & Construction Grid */}
      <section id="mark" className="zy-section">
        <div className="zy-wrap">
          <div className="zy-head">
            <div className="zy-head__left">
              <span className="zy-index">{t.mark.index}</span>
              <h2 className="zy-title">{t.mark.title}</h2>
            </div>
            <p className="zy-subtitle">{t.mark.subtitle}</p>
          </div>

          <div className="zy-lockups">
            {LOCKUPS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="zy-lockup"
                style={{ backgroundColor: item.bg, color: item.textColor }}
                onClick={() => downloadZynoSvg(item.color, item.file)}
                title={t.mark.downloadHint}
              >
                <ZynoLogo size={72} color={item.color} />
                <div className="zy-lockup__meta">
                  <span>{item.label}</span>
                  <Download size={13} />
                </div>
              </button>
            ))}
          </div>

          <div className="zy-grid-spread">
            <figure className="zy-grid-figure">
              <img
                src="/brand/logo-grid.jpg"
                alt={t.mark.gridCaption}
              />
            </figure>

            <div className="zy-specs">
              {t.mark.specs.map((spec) => (
                <div key={spec.value} className="zy-spec-card">
                  <div className="zy-spec-card__val">{spec.value}</div>
                  <div className="zy-spec-card__lbl">{spec.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03 Full-Bleed Visual World */}
      <section id="imagery" className="zy-gallery-section">
        <div className="zy-wrap">
          <div className="zy-head">
            <div className="zy-head__left">
              <span className="zy-index">{t.photography.index}</span>
              <h2 className="zy-title">{t.photography.title}</h2>
            </div>
            <p className="zy-subtitle">{t.photography.subtitle}</p>
          </div>
        </div>

        <div className="zy-mosaic">
          {t.photography.frames.map((frame) => (
            <div
              key={frame.src}
              className={`zy-frame zy-frame--${frame.span ?? 'normal'}`}
            >
              <img src={frame.src} alt={frame.caption} loading="lazy" />
              <span className="zy-frame__label">{frame.caption}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 04 Color System */}
      <section id="color" className="zy-section">
        <div className="zy-wrap">
          <div className="zy-head">
            <div className="zy-head__left">
              <span className="zy-index">{t.color.index}</span>
              <h2 className="zy-title">{t.color.title}</h2>
            </div>
          </div>

          <div className="zy-swatches">
            {t.color.swatches.map((swatch) => {
              const isCopied = copiedHex === swatch.hex;
              return (
                <button
                  key={swatch.hex}
                  type="button"
                  className="zy-swatch"
                  style={{
                    backgroundColor: swatch.hex,
                    color: swatch.darkText ? '#1D2924' : '#FFFFFF',
                  }}
                  onClick={() => handleCopyHex(swatch.hex)}
                >
                  <div className="zy-swatch__top">
                    <span dir="ltr">{isCopied ? t.color.copied : swatch.hex}</span>
                    {isCopied ? <Check size={13} /> : <Copy size={13} />}
                  </div>
                  <div>
                    <div className="zy-swatch__name">{swatch.name}</div>
                    <div className="zy-swatch__role">{swatch.role}</div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="zy-color-note">
            <span className="zy-color-note__dot" />
            <span>{t.color.note}</span>
          </div>
        </div>
      </section>

      {/* 05 Typography */}
      <section id="typography" className="zy-section zy-section--surface">
        <div className="zy-wrap">
          <div className="zy-head">
            <div className="zy-head__left">
              <span className="zy-index">{t.typography.index}</span>
              <h2 className="zy-title">{t.typography.title}</h2>
            </div>
            <p className="zy-subtitle">{t.typography.subtitle}</p>
          </div>

          <div className="zy-type-grid">
            <div className="zy-type-hero">
              <div className="zy-type-glyph">{t.typography.specimen}</div>
              <p className="zy-type-name">{t.typography.primaryName}</p>
              <p className="zy-type-meta">{t.typography.primaryMeta}</p>
            </div>

            <div className="zy-type-scale">
              {t.typography.scale.map((row) => (
                <div key={row.label} className="zy-type-row">
                  <div className="zy-type-row__label">{row.label}</div>
                  <p className={row.cls}>{row.sample}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 06 Motion & Micro-Interactions (temporarily hidden until custom assets are ready)
      <section id="motion" className="zy-section zy-section--deep">
        <div className="zy-wrap">
          <div className="zy-head">
            <div className="zy-head__left">
              <span className="zy-index">{t.motion.index}</span>
              <h2 className="zy-title">{t.motion.title}</h2>
            </div>
            <p className="zy-subtitle">{t.motion.subtitle}</p>
          </div>

          <div className="zy-motion-grid">
            {t.motion.items.map((item) => {
              const isElastic = item.id === 'elastic';
              return (
                <div
                  key={item.id}
                  className={`zy-motion-card ${
                    isElastic ? 'zy-motion-card--interactive' : ''
                  }`}
                  onPointerDown={
                    isElastic ? handleElasticPointerDown : undefined
                  }
                  onPointerMove={
                    isElastic ? handleElasticPointerMove : undefined
                  }
                  onPointerUp={isElastic ? handleElasticPointerUp : undefined}
                  onPointerCancel={
                    isElastic ? handleElasticPointerUp : undefined
                  }
                >
                  <div className="zy-motion-stage">
                    <ZynoLogo
                      size={64}
                      color="#226B57"
                      mode={item.id}
                      pullOffset={isElastic ? pullOffset : 0}
                    />
                    {isElastic && (
                      <span className="zy-motion-hint">
                        {t.motion.elasticHint}
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="zy-motion-title">{item.title}</h3>
                    <p className="zy-motion-desc">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      */}

      {/* 07 Full-Bleed Closing Spread */}
      <footer className="zy-closing">
        <img
          src="/images/human-hands.jpg"
          alt="Human care"
          className="zy-closing__bg"
        />
        <div className="zy-closing__veil" />

        <div className="zy-closing__center">
          <ZynoLogo size={54} color="#16D3A5" />
          <h2 className="zy-closing__quote">{t.closing.quote}</h2>
          <div className="zy-closing__actions">
            <a
              href="https://zyno.me/"
              target="_blank"
              rel="noreferrer"
              className="zy-btn-primary"
            >
              <span>{t.closing.visit}</span>
              <ArrowUpRight size={16} />
            </a>
            <button
              type="button"
              className="zy-btn-ghost"
              onClick={() => downloadZynoSvg('#16D3A5', 'zyno-mark.svg')}
            >
              <Download size={15} />
              <span>{t.closing.download}</span>
            </button>
          </div>
        </div>

        <div className="zy-closing__footer">{t.closing.edition}</div>
      </footer>
    </div>
  );
}
