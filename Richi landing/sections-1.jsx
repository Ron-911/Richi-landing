// Main sections for Richi landing
const { useState: uS, useEffect: uE, useRef: uR } = React;

// ============ HEADER ============
function Header({ lang, onLang, t }) {
  const [open, setOpen] = uS(false);
  const links = [
    ['#why', t.nav.features],
    ['#curriculum', t.nav.curriculum],
    ['#endorsement', t.nav.endorsement],
    ['#reviews', t.nav.reviews],
    ['#pricing', t.nav.pricing]];

  return (
    <header className="header">
      <div className="header-inner">
        <a href="#top" className="logo" aria-label="Richi"><img src={window.__resources && window.__resources.logo || "assets/Richi logo.svg"} alt="Richi" height="26" style={{ display: 'block', height: 26, width: 'auto' }} /></a>
        <nav className="nav">
          {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="header-right">
          <button className="lang" onClick={() => onLang(lang === 'en' ? 'ru' : 'en')} aria-label="Toggle language">
            <span style={{ fontSize: 14 }}>🌐</span>
            <span>{lang === 'en' ? 'EN' : 'RU'}</span>
          </button>
          <AppStoreBadge lang={lang} height={40} />
          <button className="nav-burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span className={`nb-lines ${open ? 'x' : ''}`}><i></i><i></i><i></i></span>
          </button>
        </div>
      </div>
      {open &&
      <nav className="nav-mobile">
          {links.map(([href, label]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
      }
    </header>);

}

// ============ HERO ============
function Hero({ t, variant }) {
  // variant: 'photo' (default — image card) or 'split' (left copy / right phone mock)
  if (variant === 'split') {
    return (
      <section className="hero" id="top">
        <div className="hero-wrap">
          <div className="hero-card hero-split">
            <div className="hero-split-left">
              <div className="eyebrow" style={{ color: 'var(--mint-deep)' }}>{t.hero.eyebrow}</div>
              <h1 className="h-display" style={{ color: 'var(--ink)', marginTop: 14 }}>{t.hero.title}</h1>
              <p className="lead" style={{ color: 'var(--ink-2)', marginTop: 18, marginBottom: 28, maxWidth: 480 }}>{t.hero.lead}</p>
              <div className="hero-cta-row">
                <a href="#pricing" className="btn btn-primary">{t.hero.cta}</a>
              </div>
              <div className="hero-endorse" style={{ color: 'var(--ink-2)' }}>
                <AcademyBadge size={48} />
                <div>
                  <span className="small-cap" style={{ color: 'var(--muted)' }}>{t.hero.endorseSmall}</span>
                  <span className="endorse-name" style={{ color: 'var(--ink)' }}>{t.hero.endorseName}</span>
                </div>
              </div>
            </div>
            <div className="hero-split-right">
              <PhoneShell />
              <div style={{ position: 'absolute', bottom: -10, left: -10 }}>
                <RichiParrot size={120} />
              </div>
            </div>
          </div>
          <div className="hero-chips">
            {t.chips.map((c, i) => <span key={i} className="chip">{c}</span>)}
          </div>
        </div>
      </section>);

  }

  // Default: light, playful, app-forward hero
  return (
    <section className="hero hero-playful-section" id="top">
      <div className="hero-wrap">
        <div className="hero-playful">
          <div className="hero-deco" aria-hidden="true">
            <span className="hd hd-1" />
            <span className="hd hd-2" />
            <span className="hd hd-3" />
          </div>
          <div className="hero-playful-copy">
            <div className="eyebrow">{t.hero.eyebrow}</div>
            <h1 className="h-display" style={{ color: 'var(--ink)', marginTop: 14, fontSize: 48 }}>{t.hero.title}</h1>
            <p className="lead" style={{ marginTop: 18, marginBottom: 30, maxWidth: 480 }}>{t.hero.lead}</p>
            <div className="hero-cta-row">
              <a href="#" className="btn btn-primary btn-shine">{t.hero.cta}</a>
            </div>
            <div className="hero-endorse hero-endorse-light">
              <AcademyBadge size={48} />
              <div>
                <span className="small-cap">{t.hero.endorseSmall}</span>
                <span className="endorse-name">{t.hero.endorseName}</span>
              </div>
            </div>
          </div>

          <div className="hero-scene" aria-hidden="true">
            <div className="hs-rings">
              <span className="hs-ring r1"></span>
              <span className="hs-ring r2"></span>
              <span className="hs-ring r3"></span>
            </div>
            <svg className="hs-path" viewBox="0 0 420 320" fill="none" preserveAspectRatio="xMidYMid meet">
              <path className="hs-path-line" d="M30 290 C 110 280, 130 210, 190 190 S 290 130, 330 70" stroke="var(--mint-deep)" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="2 14" />
              <circle className="hs-node n1" cx="30" cy="290" r="9" fill="var(--mint)" />
              <circle className="hs-node n2" cx="190" cy="190" r="9" fill="var(--orange)" />
              <circle className="hs-node n3" cx="330" cy="70" r="11" fill="var(--blue)" />
            </svg>
            <div className="hs-parrot">
              <RichiParrot size={190} />
            </div>
            <div className="hero-badge hero-badge-streak">
              <span className="hb-ic">🔥</span>
              <span className="hb-tx"><b>5</b> day streak</span>
            </div>
            <div className="hero-badge hero-badge-coins">
              <span className="hb-ic">🪙</span>
              <span className="hb-tx"><b>+25</b> finkoins</span>
            </div>
            <div className="hero-badge hero-badge-level">
              <span className="hb-ic">⭐</span>
              <span className="hb-tx">Level up!</span>
            </div>
            <span className="hs-coin hc1">🪙</span>
            <span className="hs-coin hc2">🪙</span>
            <span className="hs-coin hc3">⭐</span>
          </div>
        </div>

        <div className="hero-chips">
          {t.chips.map((c, i) => <span key={i} className="chip">{c}</span>)}
        </div>
      </div>
    </section>);

}

// Big polished phone for the hero — Duolingo-style lesson path home screen.
// Fills the whole 9:19 frame; the active node has a subtle pulse ring.
function HeroPhone() {
  return (
    <div className="phone-frame hero-phone-frame">
      <div className="phone-screen">
        <div className="phone-statusbar">
          <span>9:41</span>
          <span>●●● 100%</span>
        </div>
        <div className="phone-content hp2-content">
          <div className="hp2-bar">
            <div className="hp2-unit">
              <span className="hp2-unit-k">Unit 2</span>
              <span className="hp2-unit-t">Smart spending</span>
            </div>
            <div className="hp2-stats">
              <span className="hp2-pill hp2-streak"><span>🔥</span><b>5</b></span>
              <span className="hp2-pill hp2-coins"><span>🪙</span><b>142</b></span>
            </div>
          </div>

          <div className="hp2-mission">
            <span className="hp2-mission-ic">🎯</span>
            <span className="hp2-mission-tx">Today · Help Maya save up for her game</span>
          </div>

          <div className="hp2-path" role="img" aria-label="Richi lesson path">
            <span className="hp2-trail" aria-hidden="true" />
            <div className="hp2-node done" style={{ '--x': '-34px' }}><span>✓</span></div>
            <div className="hp2-node done" style={{ '--x': '30px' }}><span>✓</span></div>
            <div className="hp2-node active" style={{ '--x': '-2px' }}>
              <span className="hp2-ring" aria-hidden="true" />
              <span className="hp2-star">★</span>
              <span className="hp2-start">START</span>
            </div>
            <div className="hp2-node locked" style={{ '--x': '38px' }}><span>🔒</span></div>
            <div className="hp2-node chest" style={{ '--x': '-26px' }}><span>🎁</span></div>
          </div>
        </div>
      </div>
    </div>);

}

// Mini phone for split hero
function PhoneShell() {
  return (
    <div className="phone-frame" style={{ width: 260, margin: '0 auto' }}>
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
          <div style={{ fontSize: 13, fontWeight: 700, color: '#0e2b22', marginBottom: 6 }}>Today's mission</div>
          <div style={{ fontSize: 11, color: '#6b6b66', marginBottom: 14 }}>Allowance · Lesson 3 of 8</div>
          <div style={{
            background: 'linear-gradient(135deg, #6df0c0, #54f5c0)',
            borderRadius: 18, padding: 16, color: '#0e2b22', flex: 1,
            display: 'flex', flexDirection: 'column', justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, opacity: .7, textTransform: 'uppercase', letterSpacing: '.04em' }}>Quest</div>
              <div style={{ fontSize: 14, fontWeight: 800, marginTop: 6, lineHeight: 1.3 }}>Help Maya save up for her game</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 12 }}>
              <div style={{ flex: 1, height: 6, background: 'rgba(0,0,0,.1)', borderRadius: 3, overflow: 'hidden' }}>
                <div style={{ width: '60%', height: '100%', background: '#0e2b22' }} />
              </div>
              <div style={{ fontSize: 11, fontWeight: 700 }}>3/5</div>
            </div>
          </div>
          <button style={{
            marginTop: 12, background: '#1a1a1a', color: 'white', border: 'none',
            padding: '12px', borderRadius: 12, fontSize: 13, fontWeight: 700, fontFamily: 'inherit'
          }}>Continue →</button>
        </div>
      </div>
    </div>);

}

// ============ WHY IT WORKS ============
const WHY_IMAGES = [
{ key: 'whyGirl', src: 'uploads/Girl.png', alt: 'A girl aged about ten smiling at a short Richi mission on her phone' },
{ key: 'whyBoy', src: 'uploads/Kids.png', alt: 'A boy pausing to think in his room' },
{ key: 'whyKids', src: 'uploads/Kids1.png', alt: 'Four kids on a sofa, each playing Richi on their phones' }];

function WhyItWorks({ t }) {
  return (
    <section className="section" style={{ padding: "60px 0px" }}>
      <div className="container" style={{ textAlign: "left" }}>
        <Reveal>
          <h2 className="h-section" style={{ maxWidth: 700, margin: '0 auto', textAlign: "center" }}>{t.why.title}</h2>
        </Reveal>
        <div className="why-cards">
          {t.why.cards.map((c, i) =>
          <Reveal key={i} delay={i * 80} style={i === 0 ? { width: '100%' } : undefined}>
              <div className={`why-card ${c.flip ? 'flip' : ''} ${c.size ? 'size-' + c.size : ''}`} data-accent={c.accent} style={i === 0 ? { padding: "2px 40px 2px 2px", justifyContent: 'flex-start' } : c.flip ? { padding: "2px 2px 2px 40px" } : { padding: "2px 40px 2px 2px" }}>
                <div className="why-photo-stage">
                  <img className="why-img" src={window.__resources && window.__resources[WHY_IMAGES[i].key] || WHY_IMAGES[i].src} alt={WHY_IMAGES[i].alt} loading="lazy" style={i === 0 ? { width: '100%' } : undefined} />
                </div>
                <div className="why-text">
                  <div className="small-cap">{c.small}</div>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>);

}

// Phone-mockup placeholder for each "why" card — sample app screens, to be animated later
function WhyPhone({ i }) {
  return (
    <div className="phone-frame why-phone">
      <div className="phone-screen">
        <div className="phone-statusbar"><span>9:41</span><span>100%</span></div>
        <div className="phone-content">
          {i === 0 &&
          <>
              <div className="hp-top">
                <div className="phone-avatar">🦜</div>
                <span className="phone-coins">142</span>
              </div>
              <div className="wp-pill wp-pill-orange">⏱ 6 min mission</div>
              <div className="wp-h">Help Maya save up for her game</div>
              <div className="wp-scene wp-scene-orange">
                <div className="wp-coin-stack">🪙🪙🪙</div>
                <div className="wp-scene-label">Tap to add this week's allowance</div>
              </div>
              <button className="hp-continue">Start mission →</button>
            </>
          }
          {i === 1 &&
          <>
              <div className="hp-top">
                <div className="phone-avatar">🦜</div>
                <span className="phone-coins">142</span>
              </div>
              <div className="wp-pill">Wants vs. needs</div>
              <div className="wp-q">Which one is a <b>need</b>?</div>
              <div className="wp-opts">
                <div className="wp-opt wp-opt-on">🥦 Groceries <span>✓</span></div>
                <div className="wp-opt">🎮 New game</div>
                <div className="wp-opt">🍭 Candy</div>
              </div>
            </>
          }
          {i === 2 &&
          <>
              <div className="hp-top">
                <div className="phone-avatar">🦜</div>
                <span className="phone-coins">167</span>
              </div>
              <div className="wp-trophy">🏆</div>
              <div className="wp-earned">Mission complete!</div>
              <div className="wp-earned-row"><span>🪙 +25</span><span>⭐ +1</span></div>
              <div className="wp-unlock">
                <span className="wp-unlock-tag">Unlocked</span>
                <span>The grocery store challenge</span>
              </div>
            </>
          }
        </div>
      </div>
    </div>);

}

// ============ MASCOT INTRO ============
function MascotIntro({ t }) {
  return (
    <section className="section-tight" style={{ padding: "20px 0px" }}>
      <div className="container">
        <Reveal>
          <div className="mascot-card">
            <h2>{t.mascot.title}</h2>
            <div className="mascot-scene" style={{ margin: "0px" }}>
              <div className="meditation-stage" role="img" aria-label="Richi the parrot meditating with floating learning icons">
                <div className="aura aura-a" />
                <div className="aura aura-b" />
                <div className="aura aura-c" />
                <div className="orbit orbit-1">
                  <div className="orbit-arm"><div className="orbit-upright"><img src={window.__resources && window.__resources.orbitBooks || "assets/orbit-books.png"} alt="" /></div></div>
                </div>
                <div className="orbit orbit-2">
                  <div className="orbit-arm"><div className="orbit-upright"><img src={window.__resources && window.__resources.orbitCoin || "assets/orbit-coin.png"} alt="" /></div></div>
                </div>
                <div className="orbit orbit-3">
                  <div className="orbit-arm"><div className="orbit-upright"><img src={window.__resources && window.__resources.orbitFruits || "assets/orbit-fruits.png"} alt="" /></div></div>
                </div>
                <div className="orbit orbit-4">
                  <div className="orbit-arm"><div className="orbit-upright"><img src={window.__resources && window.__resources.orbitMap || "assets/orbit-map.png"} alt="" /></div></div>
                </div>
                <div className="orbit orbit-5">
                  <div className="orbit-arm"><div className="orbit-upright"><img src={window.__resources && window.__resources.orbitTooth || "assets/orbit-tooth.png"} alt="" /></div></div>
                </div>
                <div className="orbit orbit-6">
                  <div className="orbit-arm"><div className="orbit-upright"><img src={window.__resources && window.__resources.orbitAchievement || "assets/orbit-achievement.png"} alt="" /></div></div>
                </div>
                <div className="meditation-richi">
                  <img src={window.__resources && window.__resources.richiMeditation || "assets/richi-meditation.png"} alt="Richi the parrot meditating" />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>);

}

// ============ PILLARS (4 tabs) ============
function Pillars({ t }) {
  const [active, setActive] = uS(0);
  const cur = t.pillars[active];
  return (
    <section className="section" id="why" style={{ padding: "60px 0px" }}>
      <div className="container">
        <Reveal>
          <h2 className="h-section" style={{ textAlign: 'center' }}>{t.pillarsTitle}</h2>
        </Reveal>
        <div className="pillars">
          <div className="pillar-tabs" style={{ margin: "0px 30px 30px" }}>
            {t.pillars.map((p, i) =>
            <button key={i}
            className={`pillar-tab ${active === i ? 'active' : ''}`}
            onClick={() => setActive(i)}>
                <span className="pic">{p.icon}</span>
                <span className="name">{p.name}</span>
              </button>
            )}
          </div>
          <Reveal key={active}>
            <div className="pillar-stage">
              <div className="pillar-copy">
                <h3>{cur.h}</h3>
                <p>{cur.p}</p>
                <ul>{cur.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>
              </div>
              <div className="pillar-visual">
                <PillarMock pillar={active} />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>);

}

// Mock app visualization for each pillar — all rendered inside a phone placeholder
function PillarMock({ pillar }) {
  const tints = ['#6df0c0', '#ffd86b', '#ffb38a', '#9fd8ff'];
  const tint = tints[pillar];
  return (
    <div className="pillar-phone-stage" style={{ background: `linear-gradient(135deg, ${tint}40, ${tint}12)` }}>
      <div className="pillar-glow" aria-hidden="true" style={{ background: `radial-gradient(circle, ${tint}88, transparent 65%)` }} />
      <div className="phone-frame pillar-phone">
        <div className="phone-screen">
          <div className="phone-statusbar"><span>9:41</span><span>100%</span></div>
          <div className="phone-content">
            {pillar === 0 &&
            <>
                <div className="pm-eyebrow">Quest 3 of 5</div>
                <div className="pm-h">Pick a piggy bank</div>
                <div className="pm-grid">
                  {['🐷', '🏦', '💰', '🎁'].map((e, i) =>
                <div key={i} className={`pm-cell ${i === 1 ? 'on' : ''}`}>{e}</div>
                )}
                </div>
                <button className="hp-continue" style={{ marginTop: 'auto' }}>Continue →</button>
              </>
            }
            {pillar === 1 &&
            <>
                <div className="pm-row">
                  <div className="pm-h" style={{ margin: 0 }}>This week</div>
                  <div className="pm-streak">5-day 🔥</div>
                </div>
                <div className="pm-week">
                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) =>
                <div key={i} className="pm-day">
                      <span className="pm-day-l">{d}</span>
                      <span className={`pm-day-c ${i < 5 ? 'done' : i === 5 ? 'cur' : ''}`}>{i < 5 ? '✓' : i === 5 ? '•' : ''}</span>
                    </div>
                )}
                </div>
                <div className="pm-note">Next lesson opens <b>Saturday at 4 PM</b></div>
              </>
            }
            {pillar === 2 &&
            <>
                <div className="pm-eyebrow">Stuck? Try again</div>
                <div className="pm-hint-q">"You can almost see it — what costs $5 and you use every day?"</div>
                <div className="pm-hint">
                  <div className="pm-hint-av">🦜</div>
                  <div className="pm-hint-tx"><b>Richi:</b> Hint, not the answer. You've got this.</div>
                </div>
              </>
            }
            {pillar === 3 &&
            <>
                <div className="pm-eyebrow">Weekly digest · parents</div>
                {[
              { name: 'Saving', val: 92, c: '#2dd4a3' },
              { name: 'Budgeting', val: 74, c: '#3ec3e0' },
              { name: 'Earning', val: 58, c: '#ff8a4c' }].
              map((s, i) =>
              <div key={i} className="pm-stat">
                    <div className="pm-stat-top"><span>{s.name}</span><span>{s.val}%</span></div>
                    <div className="pm-stat-bar"><div style={{ width: `${s.val}%`, background: s.c }} /></div>
                  </div>
              )}
                <div className="pm-talk">💬 <b>Talk about:</b> "What would you save up for first?"</div>
              </>
            }
          </div>
        </div>
      </div>
    </div>);

}

Object.assign(window, { Header, Hero, WhyItWorks, MascotIntro, Pillars, PhoneShell });