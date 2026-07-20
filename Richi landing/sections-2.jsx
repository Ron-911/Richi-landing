// Lower sections: curriculum, demo, endorsement, stats, reviews, pricing, final CTA, footer
const { useState: usS, useEffect: usE, useRef: usR } = React;

// ============ CURRICULUM ============
function Curriculum({ t }) {
  return (
    <section className="section" id="curriculum" style={{ padding: "60px 0px" }}>
      <div className="container">
        <Reveal>
          <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto' }}>
            <div className="eyebrow">{t.curriculum.eyebrow}</div>
            <h2 className="h-section" style={{ marginTop: 12 }}>{t.curriculum.title}</h2>
            <p className="lead" style={{ marginTop: 14 }}>{t.curriculum.sub}</p>
          </div>
        </Reveal>
        <div className="curriculum-grid">
          {t.curriculum.lessons.map((l, i) =>
          <Reveal key={i} delay={i * 60}>
              <div className="lesson-card" tabIndex={0}>
                <div className="row">
                  <span className="dot" />
                  <span>{l.tag}</span>
                </div>
                <h4>{l.title}</h4>
                <p>{l.desc}</p>
                <div className="meta">
                  <span>⏱ {l.mins}</span>
                  <span className="coin">🪙 {l.coins}</span>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>);

}

// ============ MINI DEMO ============
function Demo({ t }) {
  const [picked, setPicked] = usS(null);
  const reset = () => setPicked(null);
  const cur = picked != null ? t.demo.opts[picked] : null;
  return (
    <section className="section" style={{ padding: "60px 0px" }}>
      <div className="container">
        <Reveal>
          <div className="demo">
            <div className="demo-copy">
              <div className="eyebrow">{t.demo.eyebrow}</div>
              <h3 style={{ marginTop: 10 }}>{t.demo.title}</h3>
              <p>{t.demo.sub}</p>
              <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                <a href="#pricing" className="btn btn-primary">{t.hero.cta}</a>
                {picked != null &&
                <button className="btn btn-ghost" onClick={reset}>↺ {t.demo.again}</button>
                }
              </div>
            </div>
            <div>
              <div className="phone-frame">
                <div className="phone-screen">
                  <div className="phone-statusbar">
                    <span>9:41</span>
                    <span>●●● 100%</span>
                  </div>
                  <div className="phone-content">
                    <div className="phone-header">
                      <div className="phone-avatar">🦜</div>
                      <div className="phone-coins">142</div>
                    </div>
                    <div className="quiz">
                      <div className="quiz-progress">
                        <span className="done"></span>
                        <span className="done"></span>
                        <span className="cur"></span>
                        <span></span>
                        <span></span>
                      </div>
                      <div className="quiz-q">
                        <span className="lesson-pill">{t.demo.lesson}</span>
                        <div>{t.demo.q}</div>
                      </div>
                      <div className="quiz-options">
                        {t.demo.opts.map((o, i) => {
                          let cls = 'quiz-opt';
                          if (picked != null) {
                            if (i === picked && o.good) cls += ' correct';else
                            if (i === picked && !o.good) cls += ' wrong';else
                            if (o.good) cls += ' correct';
                          }
                          return (
                            <button key={i}
                            className={cls}
                            disabled={picked != null}
                            onClick={() => setPicked(i)}>
                              <span>{o.text}</span>
                              <span className="check">✓</span>
                            </button>);

                        })}
                      </div>
                      {cur &&
                      <div className={`quiz-feedback show`} style={{
                        background: cur.good ? '#f0fbf6' : '#fff5ed',
                        borderLeftColor: cur.good ? '#2dd4a3' : '#ff8a4c',
                        color: cur.good ? '#0c4a35' : '#6a2a08'
                      }}>
                          <strong>🦜 {cur.good ? 'Richi: ' : 'Richi: '}</strong>{cur.fb}
                        </div>
                      }
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>);

}

// ============ ENDORSEMENT + STATS ============
function Endorsement({ t }) {
  return (
    <section className="endorsement-section" id="endorsement" style={{ padding: "60px 0px" }}>
      <div className="container">
        <Reveal>
          <div style={{ textAlign: 'center', maxWidth: 720, margin: '0 auto' }}>
            <div className="eyebrow">{t.endorsement.eyebrow}</div>
            <h2 className="h-section" style={{ marginTop: 12 }}>{t.endorsement.title}</h2>
            <p className="lead" style={{ marginTop: 14 }}>{t.endorsement.sub}</p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="quote-card">
            <div className="quote-text">{t.endorsement.quote}</div>
            <div className="quote-author">
              <div className="quote-avatar">👩‍🏫</div>
              <div>
                <p className="name">{t.endorsement.author}</p>
                <p className="role">{t.endorsement.role}</p>
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal>
          <div className="stats">
            {t.stats.map((s, i) =>
            <div className="stat" key={i}>
                <div className="num">{s.num}</div>
                <div className="label">{s.label}</div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>);

}

// ============ TESTIMONIALS ============
function Reviews({ t }) {
  return (
    <section className="section" id="reviews" style={{ padding: "60px 0px" }}>
      <div className="container">
        <Reveal>
          <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto' }}>
            <h2 className="h-section">{t.reviews.title}</h2>
            <p className="lead" style={{ marginTop: 14 }}>{t.reviews.sub}</p>
          </div>
        </Reveal>
        <div className="testimonials-grid">
          {t.reviews.items.map((r, i) =>
          <Reveal key={i} delay={i * 80}>
              <div className="testimonial">
                <div className="stars"><StarsIcon /></div>
                <p>"{r.q}"</p>
                <div className="who">
                  <div className="av">{r.initial}</div>
                  <div className="meta">
                    <div className="name">{r.name}</div>
                    <div className="loc">{r.loc}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>);

}

// ============ PRICING ============
function Pricing({ t }) {
  return (
    <section className="section" id="pricing" style={{ padding: "60px 0px" }}>
      <div className="container">
        <Reveal>
          <div className="pricing">
            <div className="badge">{t.pricing.badge}</div>
            <h2>{t.pricing.title}</h2>
            <p className="lead">{t.pricing.sub}</p>
            <div className="pricing-grid">
              {t.pricing.feats.map((f, i) =>
              <div className="price-feat" key={i}>
                  <div className="icon">{f.icon}</div>
                  <div>
                    <div className="label">{f.label}</div>
                    <div className="desc">{f.desc}</div>
                  </div>
                </div>
              )}
            </div>
            <a href="#" className="btn btn-primary">{t.pricing.cta}</a>
            <div style={{ marginTop: 14, fontSize: 13, color: 'var(--muted)' }}>{t.pricing.foot}</div>
          </div>
        </Reveal>
      </div>
    </section>);

}

// ============ FINAL CTA — merged with registration band ============
function FinalCta({ t, lang }) {
  const f = t.final.form;
  return (
    <section className="final-cta" style={{ padding: "80px 0px 0px" }}>
      <div className="cta-band">
        <div className="cta-band-inner cta-band-merged">
          <div className="cta-band-copy">
            <h2 className="cta-band-title">{t.final.title}</h2>
            <p>{f.sub}</p>
            <div className="cta-store-row">
              <AppStoreBadge lang={lang} height={48} />
              <span className="cta-store-foot">{t.final.foot}</span>
            </div>
          </div>
          <div className="cta-phone" aria-hidden="true">
            <img src={window.__resources && window.__resources.ctaIphone || "uploads/iPhone.png"} alt="" loading="lazy" />
          </div>
        </div>
      </div>
    </section>);

}

// ============ FOOTER ============
function Footer({ t, lang, onLang }) {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <a href="#top" className="logo" aria-label="Richi"><img src={window.__resources && window.__resources.logo || "assets/Richi logo.svg"} alt="Richi" height="26" style={{ display: 'block', height: 28, width: 'auto' }} /></a>
          <p style={{ maxWidth: 280, marginTop: 14, color: '#a3a29c', fontSize: 14, lineHeight: 1.5 }}>{t.footer.tagline}</p>
          <AppStoreBadge lang={lang} height={40} style={{ marginTop: 18 }} />
        </div>
        <div>
          <h4>{t.footer.product.title}</h4>
          <ul>{t.footer.product.items.map((i, k) => <li key={k}><a href="#">{i}</a></li>)}</ul>
        </div>
        <div>
          <h4>{t.footer.company.title}</h4>
          <ul>{t.footer.company.items.map((i, k) => <li key={k}><a href="#">{i}</a></li>)}</ul>
        </div>
        <div>
          <h4>{t.footer.legal.title}</h4>
          <ul>{t.footer.legal.items.map((i, k) => <li key={k}><a href="#">{i}</a></li>)}</ul>
          <div style={{ marginTop: 16, fontSize: 13 }}>
            <a href={`mailto:${t.footer.contact}`} style={{ color: 'var(--mint)' }}>{t.footer.contact}</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>{t.footer.copyright}</span>
        <div className="badges">
          <span className="kidsafe-badge">🛡 KidSAFE Certified</span>
          <button className="lang" onClick={() => onLang(lang === 'en' ? 'ru' : 'en')} style={{ background: 'rgba(255,255,255,.08)', color: 'white' }}>
            <span style={{ fontSize: 14 }}>🌐</span>
            <span>{lang === 'en' ? 'EN' : 'RU'}</span>
          </button>
        </div>
      </div>
    </footer>);

}

Object.assign(window, { Curriculum, Demo, Endorsement, Reviews, Pricing, FinalCta, Footer });