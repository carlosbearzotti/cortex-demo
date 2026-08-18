function mockRng(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

export function MockQrCode({ seed = 20250814 }: { seed?: number }) {
  const size = 25
  const random = mockRng(seed)
  const cells: { x: number; y: number }[] = []

  const isInFinder = (x: number, y: number) => {
    const inFinder = (fx: number, fy: number) =>
      x >= fx && x < fx + 7 && y >= fy && y < fy + 7
    return inFinder(0, 0) || inFinder(size - 7, 0) || inFinder(0, size - 7)
  }

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (isInFinder(x, y)) continue
      if (random() < 0.45) cells.push({ x, y })
    }
  }

  const finderPattern = (fx: number, fy: number) => (
    <g key={`${fx}-${fy}`}>
      <rect x={fx} y={fy} width={7} height={7} fill="black" />
      <rect x={fx + 1} y={fy + 1} width={5} height={5} fill="white" />
      <rect x={fx + 2} y={fy + 2} width={3} height={3} fill="black" />
    </g>
  )

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="size-56" shapeRendering="crispEdges">
      <rect width={size} height={size} fill="white" />
      {cells.map((c, i) => (
        <rect key={i} x={c.x} y={c.y} width={1} height={1} fill="black" />
      ))}
      {finderPattern(0, 0)}
      {finderPattern(size - 7, 0)}
      {finderPattern(0, size - 7)}
    </svg>
  )
}
