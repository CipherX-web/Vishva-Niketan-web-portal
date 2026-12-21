interface SectionHeadingProps {
  label?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  light?: boolean
}

export default function SectionHeading({
  label,
  title,
  description,
  align = 'center',
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${align === 'center' ? 'text-center' : 'text-start'}`}>
      {label && (
        <p
          className={`mb-2 text-sm font-medium tracking-widest uppercase ${
            light ? 'text-gold-400' : 'text-sage-500'
          }`}
        >
          {label}
        </p>
      )}
      <h2
        className={`text-balance font-serif text-3xl font-semibold md:text-4xl ${
          light ? 'text-cream-50' : 'text-sage-900'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mx-auto mt-4 max-w-2xl text-balance text-lg leading-relaxed ${
            align === 'center' ? 'mx-auto' : ''
          } ${light ? 'text-sage-200' : 'text-sage-600'}`}
        >
          {description}
        </p>
      )}
      <div
        className={`mt-4 h-1 w-16 rounded-full bg-gold-400 ${
          align === 'center' ? 'mx-auto' : ''
        }`}
      />
    </div>
  )
}
