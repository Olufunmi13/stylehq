export default function Marquee() {
  const items = [
    "Bridal Couture", "Owambe Elegance", "Traditional Wedding", 
    "Aso-Ebi Collection", "Made in Nigeria", "Limited Drops"
  ];

  return (
    <div className="marquee-strip">
      <div className="marquee-inner">
        {/* Render twice for seamless loop */}
        {[...items, ...items].map((item, index) => (
          <span key={index}>
            {item}<span className="dot">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
