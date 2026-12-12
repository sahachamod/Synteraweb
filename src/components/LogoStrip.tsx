const logos = [
  "Acme Corp", "TechVault", "NovaSoft", "DataPulse",
  "CloudBridge", "Nexion", "Orbitra", "ZenithLabs",
];

export default function LogoStrip() {
  const doubled = [...logos, ...logos];

  return (
    <section className="py-9 border-b border-gray-100">
      <div className="max-w-[1180px] mx-auto px-6">
        <p className="text-center text-xs font-semibold uppercase tracking-wider text-gray-400 mb-5">
          Relied on by engineering teams at
        </p>
        <div
          className="overflow-hidden"
          style={{
            maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          }}
        >
          <div className="logo-scroll-track flex gap-14 w-max">
            {doubled.map((name, i) => (
              <span
                key={i}
                className="text-[15px] font-bold text-gray-300 uppercase tracking-wider whitespace-nowrap select-none"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
