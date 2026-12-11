/** Where a book sits around the centre. Lengths are in radii, angles in degrees. */
export type Pose = { x: number; y: number; z: number; yaw: number; pitch: number; s: number }
export type Shape = 'sphere' | 'helix' | 'barrel' | 'ring'

const DEG = 180 / Math.PI

/** Stand on a vertical cylinder, facing outwards. */
const around = (a: number, radius: number, y: number, s = 1): Pose => ({
  x: Math.sin(a) * radius, y, z: Math.cos(a) * radius, yaw: a * DEG, pitch: 0, s,
})

export const POSES: Record<Shape, (i: number, n: number) => Pose> = {
  sphere: (i, n) => {
    // Fibonacci sphere: even spacing without crowding the poles
    const y = (1 - (2 * (i + 0.5)) / n) * 0.97
    const r = Math.sqrt(1 - y * y)
    const a = i * Math.PI * (3 - Math.sqrt(5))
    const x = Math.sin(a) * r
    const z = Math.cos(a) * r
    return { x, y, z, yaw: Math.atan2(x, z) * DEG, pitch: -Math.asin(y) * DEG, s: 1 }
  },
  // two turns: a third would put the levels closer together than a book is tall
  helix: (i, n) => around((i / n) * Math.PI * 2 * 2, 0.95, (i / (n - 1) - 0.56) * 1.2, 0.9),
  barrel: (i, n) => {
    const perRow = Math.ceil(n / 3)
    const row = Math.floor(i / perRow)
    return around(((i % perRow) + (row % 2) / 2) * ((Math.PI * 2) / perRow), 1, (row - 1) * 0.55, 0.9)
  },
  ring: (i, n) => around((i / n) * Math.PI * 2, 1.65, 0, 0.84),
}

export const HIDDEN: Pose = { x: 0, y: 0, z: 0, yaw: 0, pitch: 0, s: 0 }

/** Blend two poses, turning the short way round. */
export function mix(a: Pose, b: Pose, t: number): Pose {
  const l = (p: number, q: number) => p + (q - p) * t
  const turn = ((((b.yaw - a.yaw) % 360) + 540) % 360) - 180
  return { x: l(a.x, b.x), y: l(a.y, b.y), z: l(a.z, b.z), yaw: a.yaw + turn * t, pitch: l(a.pitch, b.pitch), s: l(a.s, b.s) }
}
