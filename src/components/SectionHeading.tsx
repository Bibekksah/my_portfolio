type SectionHeadingProps = {
<<<<<<< HEAD
=======
  index: string;
>>>>>>> 24b6454d (this is for testing portfolio)
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
  id?: string;
};

<<<<<<< HEAD
export function SectionHeading({ eyebrow, title, description, className = "", id }: SectionHeadingProps) {
  return (
    <div className={`section-heading ${className}`} data-reveal>
      <div className="section-kicker"><span>{eyebrow}</span></div>
=======
export function SectionHeading({ index, eyebrow, title, description, className = "", id }: SectionHeadingProps) {
  return (
    <div className={`section-heading ${className}`} data-reveal>
      <div className="section-kicker"><span>{index}</span><span>{eyebrow}</span></div>
>>>>>>> 24b6454d (this is for testing portfolio)
      <h2 id={id}>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}
