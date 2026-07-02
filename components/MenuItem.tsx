interface MenuItemProps {
  name: string;
  description: string;
  price: number;
  weight?: string;
}

export default function MenuItem({ name, description, price, weight }: MenuItemProps) {
  return (
    <div
      className="group py-5"
      style={{ borderBottom: '1px solid rgba(201,162,86,0.08)' }}
    >
      <div className="flex items-baseline gap-2">
        <h3
          className="shrink-0 transition-colors duration-300 group-hover:text-[#C9A256]"
          style={{
            fontFamily: 'var(--font-cormorant), serif',
            fontStyle: 'italic',
            fontSize: '1.08rem',
            color: '#ECE7DF',
            lineHeight: 1.4,
          }}
        >
          {name}
        </h3>
        <span className="leader" />
        <span
          className="shrink-0 transition-colors duration-300 group-hover:text-[#C9A256]"
          style={{
            fontFamily: 'var(--font-lato), sans-serif',
            fontSize: '0.78rem',
            color: '#C9A256',
            opacity: 0.85,
            letterSpacing: '0.05em',
            whiteSpace: 'nowrap',
          }}
        >
          {price % 1 === 0 ? price : price.toFixed(1)} lei
          {weight && (
            <span style={{ color: '#55483C', marginLeft: 8 }}>· {weight}</span>
          )}
        </span>
      </div>
      {description && (
        <p
          className="mt-1.5 leading-relaxed"
          style={{
            fontFamily: 'var(--font-cormorant), serif',
            fontSize: '0.88rem',
            color: '#55483C',
          }}
        >
          {description}
        </p>
      )}
    </div>
  );
}
