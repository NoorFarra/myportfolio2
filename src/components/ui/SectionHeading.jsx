export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}) {
  const alignment =
    align === 'center' ? 'mx-auto text-center items-center' : 'items-start text-left'

  return (
    <div className={`mb-12 flex max-w-3xl flex-col ${alignment}`}>
      {eyebrow ? (
        <p className="text-sm tracking-[0.24em] text-blue-200/70 uppercase">{eyebrow}</p>
      ) : null}

      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-5xl">
        {title}
      </h2>

      {description ? (
        <p className="mt-5 text-base leading-8 text-white/65 md:text-lg">{description}</p>
      ) : null}
    </div>
  )
}