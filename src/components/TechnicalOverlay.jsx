export default function TechnicalOverlay({ system = '01', status = 'LOAD / STABLE', className = '' }) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      <div className="absolute top-6 left-6 tech-label text-current">
        STRUCTURAL SYSTEM / {system}
      </div>
      <div className="absolute top-6 right-6 tech-label text-current">
        {status}
      </div>
      <div className="absolute bottom-6 left-6 crosshair text-current" />
      <div className="absolute bottom-6 right-6 crosshair text-current" />
    </div>
  )
}
