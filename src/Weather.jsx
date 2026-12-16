const ITEMS = { spring: '🌸', summer: '✨', autumn: '🍁', winter: '❄️', harvest: '🌾' };

// ของร่วงตามฤดู
const CODE = ['</>', '{ }', ';', '=>', '( )'];

export default function Weather({ theme, city }) {
  return (
    <div className="weather" aria-hidden="true">
      {Array.from({ length: 18 }, (_, i) => (
        <span key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${-i * 0.9}s`, animationDuration: `${9 + (i % 5) * 2}s` }}>
          {city ? CODE[i % CODE.length] : ITEMS[theme]}
        </span>
      ))}
    </div>
  );
}
