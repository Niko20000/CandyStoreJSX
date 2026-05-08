export default function CandyBackground() {
  const candies = [
    { emoji: '🍭', left: '5%',  delay: '0s',   duration: '12s' },
    { emoji: '🍬', left: '15%', delay: '2s',   duration: '9s'  },
    { emoji: '🍫', left: '28%', delay: '5s',   duration: '14s' },
    { emoji: '🧁', left: '40%', delay: '1s',   duration: '11s' },
    { emoji: '🍭', left: '55%', delay: '4s',   duration: '10s' },
    { emoji: '🍩', left: '65%', delay: '7s',   duration: '13s' },
    { emoji: '🍪', left: '75%', delay: '3s',   duration: '8s'  },
    { emoji: '🍬', left: '88%', delay: '6s',   duration: '15s' },
    { emoji: '🧁', left: '93%', delay: '0.5s', duration: '10s' },
    { emoji: '🍫', left: '48%', delay: '8s',   duration: '12s' },
  ]

  return (
    <div className="candy-bg">
      {candies.map((c, i) => (
        <span
          key={i}
          style={{
            left: c.left,
            animationDelay: c.delay,
            animationDuration: c.duration,
            fontSize: `${1.2 + (i % 3) * 0.5}rem`,
          }}
        >
          {c.emoji}
        </span>
      ))}
    </div>
  )
}
