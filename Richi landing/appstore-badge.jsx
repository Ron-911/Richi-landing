// App Store badge component — uses official Apple horizontal badge style
// RU: uses provided official asset (assets/appstore-ru.svg)
// EN: inline SVG matching official horizontal badge proportions

function AppStoreBadge({ lang = 'en', height = 40, style = {} }) {
  if (lang === 'ru') {
    return (
      <a href="#pricing" aria-label="Загрузите в App Store" style={{display: 'inline-block', ...style}}>
        <img src={(window.__resources&&window.__resources.appstoreRu)||"assets/appstore-ru.svg"} alt="Загрузите в App Store"
          style={{height: height, width: 'auto', display: 'block'}} />
      </a>
    );
  }
  // EN — inline SVG (official horizontal badge proportions, black variant)
  const w = (height / 40) * 120;
  return (
    <a href="#pricing" aria-label="Download on the App Store" style={{display: 'inline-block', ...style}}>
      <svg width={w} height={height} viewBox="0 0 120 40" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Download on the App Store">
        {/* Outer rounded black with thin white border */}
        <rect x="0.5" y="0.5" width="119" height="39" rx="6" ry="6" fill="#000" stroke="#A6A6A6" strokeWidth="0.5"/>
        {/* Apple logo */}
        <g transform="translate(8, 9) scale(0.95)" fill="#fff">
          <path d="M14.6 11.1c0-2.4 2-3.5 2.1-3.6-1.1-1.6-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.9-1.6 0-3.2 1-4 2.5-1.7 3-.4 7.4 1.3 9.8.8 1.2 1.8 2.5 3.1 2.5 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.4 1-1.4 1.4-2.7 1.4-2.8-.1 0-2.7-1-2.7-4.1zm-2.4-7.4c.6-.8 1.1-1.9 1-3-1 0-2.2.6-2.9 1.5-.6.7-1.2 1.9-1 3 1.1.1 2.2-.6 2.9-1.5z"/>
        </g>
        {/* Text */}
        <g fill="#fff" fontFamily="-apple-system, 'SF Pro Display', 'Helvetica Neue', Helvetica, Arial, sans-serif">
          <text x="32" y="16" fontSize="7" fontWeight="400" letterSpacing="0.05">Download on the</text>
          <text x="32" y="30" fontSize="14" fontWeight="600" letterSpacing="-0.3">App Store</text>
        </g>
      </svg>
    </a>
  );
}

window.AppStoreBadge = AppStoreBadge;
