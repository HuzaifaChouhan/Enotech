const TINTS = {
  'deep-blue': '#173F8A',
  'electric-blue': '#1677FF',
  'safety-orange': '#F26A21',
  'construction-yellow': '#F4C430',
  teal: '#008C95',
  concrete: '#8a8478',
  charcoal: '#242424',
  burgundy: '#8E3040',
  'muted-green': '#4F8A5B',
}

export default function IndustrialImage({
  src,
  alt,
  tint = 'charcoal',
  className = '',
  eager = false,
  style = {},
}) {
  return (
    <div
      className={`img-industrial-wrap ${className}`}
      style={{ '--tint': TINTS[tint] || tint, ...style }}
    >
      <img
        className="img-industrial"
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </div>
  )
}
