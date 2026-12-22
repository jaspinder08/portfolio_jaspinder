/**
 * Pure gaze logic: maps a pointer offset (relative to the character's head)
 * to one of nine directions, with a dead zone and angular hysteresis so the
 * character doesn't flicker near boundaries. No DOM access here.
 */
export type Direction =
  | 'up-left' | 'up' | 'up-right'
  | 'left' | 'center' | 'right'
  | 'down-left' | 'down' | 'down-right';

export const DIRECTIONS: Direction[] = [
  'up-left', 'up', 'up-right',
  'left', 'center', 'right',
  'down-left', 'down', 'down-right',
];

// Sector centres in degrees (0 = right, counter-clockwise, screen "up" = 90).
const SECTORS: [Direction, number][] = [
  ['right', 0], ['up-right', 45], ['up', 90], ['up-left', 135],
  ['left', 180], ['down-left', -135], ['down', -90], ['down-right', -45],
];

export interface GazeOptions {
  /** Normalised radius to ENTER the centre dead zone. */
  enterCenter: number;
  /** Normalised radius to LEAVE the centre dead zone (must be > enterCenter). */
  exitCenter: number;
  /** Extra degrees the pointer must travel past a sector edge before switching. */
  hysteresisDeg: number;
}

export const DEFAULT_GAZE: GazeOptions = { enterCenter: 0.18, exitCenter: 0.26, hysteresisDeg: 9 };

const angleDiff = (a: number, b: number) => {
  let d = a - b;
  while (d > 180) d -= 360;
  while (d < -180) d += 360;
  return Math.abs(d);
};

/**
 * @param nx pointer x offset from head, divided by a reference size (e.g. viewport width)
 * @param ny pointer y offset from head (screen coords, down = positive), same scale
 * @param prev the direction currently shown
 */
export function resolveDirection(nx: number, ny: number, prev: Direction, o: GazeOptions = DEFAULT_GAZE): Direction {
  const dist = Math.hypot(nx, ny);
  if (prev === 'center' ? dist < o.exitCenter : dist < o.enterCenter) return 'center';

  const angle = (Math.atan2(-ny, nx) * 180) / Math.PI;
  if (prev !== 'center') {
    const cur = SECTORS.find(([d]) => d === prev)!;
    if (angleDiff(angle, cur[1]) <= 22.5 + o.hysteresisDeg) return prev;
  }
  let best = SECTORS[0];
  for (const s of SECTORS) if (angleDiff(angle, s[1]) < angleDiff(angle, best[1])) best = s;
  return best[0];
}
