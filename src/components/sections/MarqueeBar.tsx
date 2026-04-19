export default function MarqueeBar() {
  const text =
    "INDOOR SKYDIVING • WHY iFLY • FIND OUT MORE • INDOOR SKYDIVING • WHY iFLY • FIND OUT MORE • ";

  return (
    <div className="bg-orange overflow-hidden py-4 relative">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...Array(2)].map((_, i) => (
          <span
            key={i}
            className="text-ifly-white font-barlow font-black text-sm tracking-widest uppercase shrink-0"
            style={{ paddingRight: "2rem" }}
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
