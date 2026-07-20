// App root
const { useState: aS, useEffect: aE } = React;

function App() {
  const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
    "accent": "Mint",
    "heroVariant": "photo"
  }/*EDITMODE-END*/;

  const [lang, setLang] = aS(() => {
    try { return localStorage.getItem('richi_lang') || 'en'; } catch { return 'en'; }
  });
  const [tweaks, setTweaks] = aS(TWEAK_DEFAULTS);

  aE(() => {
    try { localStorage.setItem('richi_lang', lang); } catch {}
    document.documentElement.lang = lang;
  }, [lang]);

  const onSet = (edits) => {
    setTweaks(t => ({...t, ...edits}));
    window.parent.postMessage({type: '__edit_mode_set_keys', edits}, '*');
  };

  const t = window.RICHI_CONTENT[lang];

  return (
    <>
      <Header lang={lang} onLang={setLang} t={t} />
      <main>
        <Hero t={t} variant={tweaks.heroVariant} />
        <WhyItWorks t={t} />
        <MascotIntro t={t} />
        <Pillars t={t} />
        <Curriculum t={t} />
        <Endorsement t={t} />
        <Reviews t={t} />
        <FinalCta t={t} lang={lang} />
      </main>
      <Footer t={t} lang={lang} onLang={setLang} />
      <TweaksPanel defaults={tweaks} onSet={onSet} lang={lang} onLang={setLang} />
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
