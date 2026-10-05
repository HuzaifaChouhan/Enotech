import IndustrialImage from "./IndustrialImage";

const COLOR_MAP = {
  teal: "text-enotech-teal",
  "deep-blue": "text-enotech-deep-blue",
  "muted-green": "text-enotech-green",
  "safety-orange": "text-enotech-orange",
  "construction-yellow": "text-enotech-yellow",
  "electric-blue": "text-enotech-electric-blue",
  burgundy: "text-enotech-burgundy",
};

export default function ServiceItem({ service }) {
  return (
    <div
      className="group relative shrink-0 w-[82vw] sm:w-[46vw] md:w-[30vw] h-[62vh] md:h-[68vh] flex flex-col justify-between border-l border-enotech-charcoal/15 pl-5 pr-2"
      data-cursor="service"
    >
      {/* Top Number & Label */}
      <div className="flex items-start justify-between">
        <span className={`font-display text-sm ${COLOR_MAP[service.color]}`}>
          {service.number}
        </span>
        <span className="tech-label text-enotech-charcoal/50">SERVICE</span>
      </div>

      {/* Fixed-height Image Container */}
      <div className="relative w-full h-[30vh] md:h-[34vh] my-4 overflow-hidden shrink-0">
        <IndustrialImage
          src={service.image}
          alt={`Representative imagery for ${service.title}`}
          tint={service.color}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>

      {/* Bottom Text Block with a fixed height or flex layout to guarantee alignment */}
      <div className="flex-1 flex flex-col justify-start">
        <h3 className="font-display uppercase text-xl md:text-2xl text-enotech-charcoal leading-tight line-clamp-2">
          {service.title}
        </h3>
        <p className="mt-2 text-sm text-enotech-charcoal/70 max-w-[26ch] line-clamp-3">
          {service.description}
        </p>
      </div>
    </div>
  );
}
