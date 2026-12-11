interface SectionHeadingProps {
  title: string;
  description: string;
}

export default function SectionHeading({
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="border-b border-[#493b28] pb-5">
      <h2 className="font-serif text-2xl font-semibold text-[#e8d5ad]">
        {title}
      </h2>
      <p className="mt-2 text-sm text-stone-400">{description}</p>
    </div>
  );
}
