// Reusable bits for Richi landing
const { useState, useEffect, useRef, useMemo, useCallback } = React;

// Richi the parrot — official mascot art
function RichiParrot({ size = 120, style = {} }) {
  return (
    <img src={(window.__resources&&window.__resources.mascot)||"assets/Mascot.png"} alt="Richi the parrot"
      width={size} height={Math.round(size * (142/92))}
      style={{display: 'block', ...style}} />
  );
}

// Academy of Financial Sciences badge — official asset
function AcademyBadge({ size = 44, style = {} }) {
  return (
    <img src={(window.__resources&&window.__resources.academy)||"assets/Acaemy of financial shience.png"}
      alt="Academy of Financial Sciences"
      width={size} height={size}
      style={{display: 'block', flexShrink: 0, ...style}} />
  );
}

// Photo placeholder with a label
function Photo({ label, style, className = '', children }) {
  return (
    <div className={`photo-ph ${className}`} style={style}>
      <div className="label">{label}</div>
      {children}
    </div>
  );
}

// Reveal-on-scroll wrapper
function Reveal({ children, delay = 0, as: Tag = 'div', ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add('in'), delay);
          io.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);
  return <Tag ref={ref} className={`reveal ${rest.className || ''}`} {...rest}>{children}</Tag>;
}

function AppleIcon({ size = 14 }) {
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 14 17" fill="white" aria-hidden="true">
      <path d="M11.6 8.9c0-2 1.6-3 1.7-3-.9-1.4-2.4-1.5-2.9-1.5-1.2-.1-2.4.7-3 .7s-1.6-.7-2.6-.7C3.4 4.5 2 5.4 1.2 6.8-.4 9.6.8 13.7 2.4 16c.8 1.1 1.7 2.3 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.2 0 2-1.1 2.8-2.2.9-1.3 1.2-2.5 1.3-2.5-.1 0-2.5-1-2.5-3.7zM9.6 3.2c.6-.7 1-1.7.9-2.7-.8 0-1.9.6-2.5 1.3-.5.6-1 1.7-.9 2.6.9.1 1.8-.5 2.5-1.2z" />
    </svg>
  );
}
function StarsIcon() { return <span style={{ letterSpacing: 1 }}>★★★★★</span>; }

Object.assign(window, { RichiParrot, AcademyBadge, Photo, Reveal, AppleIcon, StarsIcon });
