import IndustrialImage from './IndustrialImage'

const COLOR_MAP = {
  teal: 'text-enotech-teal',
  'deep-blue': 'text-enotech-deep-blue',
  'muted-green': 'text-enotech-green',
  'safety-orange': 'text-enotech-orange',
  'construction-yellow': 'text-enotech-yellow',
  'electric-blue': 'text-enotech-electric-blue',
  burgundy: 'text-enotech-burgundy',
}

export default function ServiceItem({ service }) {
  return (
    <div
      className="group relative flex-shrink-0 w-[82vw] sm:w-[46vw] md:w-[30vw] h-[62vh] md:h-[68vh] flex flex-col justify-between border-l border-enotech-charcoal/15 pl-5 pr-2"
      data-cursor="service"
    >
      <div className="flex items-start justify-between">
        <span className={`font-display text-sm ${COLOR_MAP[service.color]}`}>{service.number}</span>
        <span className="tech-label text-enotech-charcoal/50">SERVICE</span>
      </div>

      <div className="relative flex-1 my-5 overflow-hidden">
        <IndustrialImage
          src={service.image}
          alt={`Representative imagery for ${service.title}`}
          tint={service.color}
          className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>

      <div>
        <h3 className="font-display uppercase text-xl md:text-2xl text-enotech-charcoal leading-tight">
          {service.title}
        </h3>
        <p className="mt-2 text-sm text-enotech-charcoal/70 max-w-[26ch]">{service.description}</p>
      </div>
    </div>
  )
}
