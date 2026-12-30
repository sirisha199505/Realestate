// Centred section heading: small kicker, two-tone title, optional subtitle, orange rule.
export default function SectionTitle({ kicker, title, highlight, sub }) {
  return (
    <div className="text-center mb-12 sm:mb-14">
      <p className="text-orange-400 text-xs tracking-[5px] uppercase font-bold mb-3">{kicker}</p>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
        {title} <span className="text-orange-400">{highlight}</span>
      </h2>
      {sub && <p className="text-gray-400 text-sm max-w-xl mx-auto mt-4">{sub}</p>}
      <div className="mx-auto mt-4 w-20 h-[3px] rounded bg-gradient-to-r from-orange-400 to-orange-600" />
    </div>
  );
}
