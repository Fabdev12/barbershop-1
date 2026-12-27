export function SectionHeading({
  kicker,
  title,
  description,
  light = false,
}: {
  kicker: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <p className="section-kicker mb-4">{kicker}</p>
      <h2
        className={`section-title text-4xl md:text-6xl ${light ? "text-white" : "text-neutral-950"}`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 max-w-xl text-sm leading-7 ${light ? "text-white/55" : "text-neutral-500"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
