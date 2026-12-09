export function generateParticles(count = 20) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 10}s`,
    duration: `${8 + Math.random() * 12}s`,
    size: `${4 + Math.random() * 8}px`,
    color: ['#d4af37', '#e74c3c', '#9b59b6', '#f1c40f', '#ff69b4'][Math.floor(Math.random() * 5)],
  }))
}
