const words = [
  "Quality Education",
  "Essential Healthcare",
  "Leadership Development",
  "Equitable Access",
  "Community Power",
];

const Row = () => (
  <div className="flex shrink-0 items-center">
    {words.map((w) => (
      <div key={w} className="flex items-center">
        <span className="whitespace-nowrap px-8 font-serif text-4xl font-light italic text-foreground/80 md:px-14 md:text-6xl">
          {w}
        </span>
        <span className="h-2 w-2 shrink-0 rounded-full bg-primary" />
      </div>
    ))}
  </div>
);

export default function Marquee() {
  return (
    <section
      aria-hidden="true"
      data-testid="editorial-marquee"
      className="overflow-hidden border-y border-border py-8 md:py-10"
    >
      <div
        className="marquee-track flex w-max"
        style={{ "--marquee-duration": "80s" }}
      >
        <Row />
        <Row />
      </div>
    </section>
  );
}
