// Tweaks panel — primary accent color + hero variant
const { useState: utS, useEffect: utE } = React;

const ACCENT_PRESETS = [
  { name: 'Mint', mint: '#54f5c0', deep: '#2dd4a3', card: '#6df0c0' },
  { name: 'Coral', mint: '#ff9a7c', deep: '#e8624a', card: '#ffb39a' },
  { name: 'Sky', mint: '#7dd3f0', deep: '#3aaed1', card: '#9fdef0' },
  { name: 'Lemon', mint: '#ffe066', deep: '#e6b800', card: '#fff099' },
  { name: 'Lavender', mint: '#c8b5ff', deep: '#9a7ce0', card: '#d6c8ff' },
];

function TweaksPanel({ defaults, onSet, lang, onLang }) {
  const [open, setOpen] = utS(false);
  const [accent, setAccent] = utS(defaults.accent || 'Mint');
  const [variant, setVariant] = utS(defaults.heroVariant || 'photo');
  const [mounted, setMounted] = utS(false);

  utE(() => {
    function listener(e) {
      if (e.data?.type === '__activate_edit_mode') setOpen(true);
      if (e.data?.type === '__deactivate_edit_mode') setOpen(false);
    }
    window.addEventListener('message', listener);
    setMounted(true);
    window.parent.postMessage({type: '__edit_mode_available'}, '*');
    return () => window.removeEventListener('message', listener);
  }, []);

  const applyAccent = (name) => {
    setAccent(name);
    const p = ACCENT_PRESETS.find(x => x.name === name) || ACCENT_PRESETS[0];
    document.documentElement.style.setProperty('--mint', p.mint);
    document.documentElement.style.setProperty('--mint-deep', p.deep);
    document.documentElement.style.setProperty('--mint-card', p.card);
    onSet({ accent: name });
  };

  const applyVariant = (v) => {
    setVariant(v);
    onSet({ heroVariant: v });
  };

  utE(() => { applyAccent(accent); /* eslint-disable-next-line */ }, []);

  if (!open) return null;
  return (
    <div style={{
      position: 'fixed', bottom: 20, right: 20, zIndex: 100,
      background: 'white', border: '1px solid #e8e6df',
      borderRadius: 16, padding: 18, width: 280,
      boxShadow: '0 20px 50px rgba(0,0,0,.18)',
      fontFamily: 'Nunito, system-ui, sans-serif'
    }}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14}}>
        <div style={{fontWeight: 800, fontSize: 14}}>Tweaks</div>
        <button onClick={() => setOpen(false)} style={{fontSize: 18, color: '#6b6b66', padding: 0, lineHeight: 1}}>×</button>
      </div>

      <div style={{marginBottom: 16}}>
        <div style={{fontSize: 11, fontWeight: 700, color: '#6b6b66', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 8}}>Primary accent</div>
        <div style={{display: 'flex', gap: 8, flexWrap: 'wrap'}}>
          {ACCENT_PRESETS.map(p => (
            <button key={p.name}
              onClick={() => applyAccent(p.name)}
              title={p.name}
              style={{
                width: 36, height: 36, borderRadius: 10,
                background: p.mint,
                border: accent === p.name ? '2.5px solid #1a1a1a' : '2.5px solid transparent',
                cursor: 'pointer'
              }} />
          ))}
        </div>
        <div style={{fontSize: 12, color: '#6b6b66', marginTop: 6}}>{accent}</div>
      </div>

      <div style={{marginBottom: 16}}>
        <div style={{fontSize: 11, fontWeight: 700, color: '#6b6b66', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 8}}>Hero layout</div>
        <div style={{display: 'flex', gap: 6}}>
          {[
            { id: 'photo', label: 'Playful' },
            { id: 'split', label: 'Split + phone' },
          ].map(v => (
            <button key={v.id} onClick={() => applyVariant(v.id)}
              style={{
                flex: 1, padding: '10px 8px',
                fontSize: 12, fontWeight: 700,
                background: variant === v.id ? '#1a1a1a' : '#f5f4ef',
                color: variant === v.id ? 'white' : '#3a3a3a',
                borderRadius: 10, border: 'none', cursor: 'pointer'
              }}>{v.label}</button>
          ))}
        </div>
      </div>

      <div>
        <div style={{fontSize: 11, fontWeight: 700, color: '#6b6b66', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 8}}>Language</div>
        <div style={{display: 'flex', gap: 6}}>
          {['en','ru'].map(l => (
            <button key={l} onClick={() => onLang(l)}
              style={{
                flex: 1, padding: '10px 8px',
                fontSize: 12, fontWeight: 700,
                background: lang === l ? '#1a1a1a' : '#f5f4ef',
                color: lang === l ? 'white' : '#3a3a3a',
                borderRadius: 10, border: 'none', cursor: 'pointer'
              }}>{l.toUpperCase()}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

window.TweaksPanel = TweaksPanel;
window.ACCENT_PRESETS = ACCENT_PRESETS;
