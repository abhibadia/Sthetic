import type { ReactElement } from 'react'

const U = 40
const ISO_X = 0.8660254

/** Project a point in room space (x right-down, y left-down, z up) to 2D. */
function p(x: number, y: number, z = 0) {
  return [(x - y) * ISO_X * U, (x + y) * 0.5 * U - z * U] as const
}

function poly(points: ReadonlyArray<readonly [number, number]>) {
  return points.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ')
}

const ROOM_W = 8
const ROOM_D = 6
const ROOM_H = 4

type BoxProps = {
  x: number
  y: number
  w: number
  d: number
  h: number
  top: string
  right: string
  left: string
}

/** A cuboid drawn as its three visible faces. */
function Box({ x, y, w, d, h, top, right, left }: BoxProps) {
  const topFace = poly([p(x, y, h), p(x + w, y, h), p(x + w, y + d, h), p(x, y + d, h)])
  const rightFace = poly([p(x + w, y, h), p(x + w, y, 0), p(x + w, y + d, 0), p(x + w, y + d, h)])
  const leftFace = poly([p(x, y + d, h), p(x, y + d, 0), p(x + w, y + d, 0), p(x + w, y + d, h)])

  return (
    <g>
      <polygon points={leftFace} fill={left} />
      <polygon points={rightFace} fill={right} />
      <polygon points={topFace} fill={top} />
    </g>
  )
}

function FloorGrid() {
  const lines: ReactElement[] = []

  for (let i = 0; i <= ROOM_W; i += 1) {
    const [x1, y1] = p(i, 0)
    const [x2, y2] = p(i, ROOM_D)
    lines.push(<line key={`gx-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} />)
  }
  for (let j = 0; j <= ROOM_D; j += 1) {
    const [x1, y1] = p(0, j)
    const [x2, y2] = p(ROOM_W, j)
    lines.push(<line key={`gy-${j}`} x1={x1} y1={y1} x2={x2} y2={y2} />)
  }

  return (
    <g stroke="#cbbfae" strokeWidth={0.7} opacity={0.75}>
      {lines}
    </g>
  )
}

export default function RoomScene({ className = '' }: { className?: string }) {
  const floor = poly([p(0, 0), p(ROOM_W, 0), p(ROOM_W, ROOM_D), p(0, ROOM_D)])
  const wallRight = poly([p(0, 0, 0), p(ROOM_W, 0, 0), p(ROOM_W, 0, ROOM_H), p(0, 0, ROOM_H)])
  const wallLeft = poly([p(0, 0, 0), p(0, ROOM_D, 0), p(0, ROOM_D, ROOM_H), p(0, 0, ROOM_H)])

  const rug = poly([p(1.9, 2.6), p(6.3, 2.6), p(6.3, 5.6), p(1.9, 5.6)])

  const windowPane = poly([p(2.1, 0, 1.4), p(5.1, 0, 1.4), p(5.1, 0, 3.2), p(2.1, 0, 3.2)])

  const art = poly([p(0, 1.5, 1.9), p(0, 3.3, 1.9), p(0, 3.3, 3.1), p(0, 1.5, 3.1)])

  return (
    <svg
      viewBox="-420 -190 840 620"
      className={className}
      role="img"
      aria-label="Isometric 3D plan of a living room with sofa, table, shelving and measurements"
    >
      <defs>
        <linearGradient id="floorFill" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#f1ece3" />
          <stop offset="100%" stopColor="#e4dccf" />
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#dce7ee" />
          <stop offset="100%" stopColor="#eef4f7" />
        </linearGradient>
      </defs>

      {/* room shell */}
      <polygon points={wallLeft} fill="#e8e1d6" />
      <polygon points={wallRight} fill="#ded5c8" />
      <polygon points={floor} fill="url(#floorFill)" />
      <FloorGrid />

      {/* wall openings */}
      <polygon points={windowPane} fill="url(#glass)" stroke="#c9bdac" strokeWidth={1.5} />
      <polygon points={art} fill="#f4e2d6" stroke="#dfa781" strokeWidth={1.5} />

      {/* rug */}
      <polygon points={rug} fill="#e6ebe3" opacity={0.95} />
      <polygon points={rug} fill="none" stroke="#93a488" strokeWidth={1.2} strokeDasharray="6 5" />

      {/* shelving against the right wall */}
      <Box x={6.4} y={0.25} w={1.6} d={0.8} h={2.6} top="#efe7db" right="#d8ccbb" left="#c9bcaa" />

      {/* sofa */}
      <Box x={0.55} y={2.5} w={0.55} d={3.1} h={1.75} top="#3c3630" right="#2c2722" left="#241f1b" />
      <Box x={1.1} y={2.5} w={1.5} d={3.1} h={0.95} top="#4a423a" right="#39322c" left="#2f2924" />
      <Box x={1.25} y={2.75} w={0.55} d={0.55} h={1.25} top="#c4713f" right="#a95c2f" left="#8f4c26" />

      {/* coffee table */}
      <Box x={3.4} y={3.4} w={1.7} d={1.5} h={0.85} top="#f0e6d9" right="#dccfbd" left="#cbbca8" />

      {/* armchair */}
      <Box x={5.9} y={2.7} w={1.2} d={1.3} h={1.05} top="#93a488" right="#7c8d72" left="#6a7b60" />

      {/* media console */}
      <Box x={3.1} y={0.3} w={2.4} d={0.7} h={0.85} top="#efe7db" right="#d8ccbb" left="#c9bcaa" />

      {/* plant */}
      <Box x={7.05} y={5.05} w={0.7} d={0.7} h={0.7} top="#dfa781" right="#c4713f" left="#a95c2f" />
      <circle cx={p(7.4, 5.4, 1.55)[0]} cy={p(7.4, 5.4, 1.55)[1]} r={30} fill="#6a7b60" />
      <circle cx={p(7.4, 5.4, 2.05)[0]} cy={p(7.4, 5.4, 2.05)[1]} r={21} fill="#93a488" />

      {/* floor lamp */}
      <line
        x1={p(1.4, 1.1, 0)[0]}
        y1={p(1.4, 1.1, 0)[1]}
        x2={p(1.4, 1.1, 2.4)[0]}
        y2={p(1.4, 1.1, 2.4)[1]}
        stroke="#3c3630"
        strokeWidth={3}
      />
      <circle cx={p(1.4, 1.1, 2.55)[0]} cy={p(1.4, 1.1, 2.55)[1]} r={20} fill="#f4e2d6" />

      {/* measurement along the front-right edge */}
      <g stroke="#c4713f" strokeWidth={1.6}>
        <line x1={p(0, ROOM_D + 0.55)[0]} y1={p(0, ROOM_D + 0.55)[1]} x2={p(ROOM_W, ROOM_D + 0.55)[0]} y2={p(ROOM_W, ROOM_D + 0.55)[1]} />
        <line x1={p(0, ROOM_D + 0.3)[0]} y1={p(0, ROOM_D + 0.3)[1]} x2={p(0, ROOM_D + 0.8)[0]} y2={p(0, ROOM_D + 0.8)[1]} />
        <line
          x1={p(ROOM_W, ROOM_D + 0.3)[0]}
          y1={p(ROOM_W, ROOM_D + 0.3)[1]}
          x2={p(ROOM_W, ROOM_D + 0.8)[0]}
          y2={p(ROOM_W, ROOM_D + 0.8)[1]}
        />
      </g>
      <text
        x={p(ROOM_W / 2, ROOM_D + 1.35)[0]}
        y={p(ROOM_W / 2, ROOM_D + 1.35)[1]}
        textAnchor="middle"
        fontSize={19}
        fontWeight={500}
        fill="#a95c2f"
        letterSpacing="0.08em"
      >
        4.20 m
      </text>

      {/* vertical measurement on the left wall */}
      <g stroke="#8b8178" strokeWidth={1.4} strokeDasharray="5 5">
        <line x1={p(0, ROOM_D, 0)[0]} y1={p(0, ROOM_D, 0)[1]} x2={p(0, ROOM_D, ROOM_H)[0]} y2={p(0, ROOM_D, ROOM_H)[1]} />
      </g>
      <text
        x={p(0, ROOM_D, ROOM_H / 2)[0] - 14}
        y={p(0, ROOM_D, ROOM_H / 2)[1]}
        textAnchor="end"
        fontSize={17}
        fill="#8b8178"
        letterSpacing="0.08em"
      >
        2.7 m
      </text>
    </svg>
  )
}
