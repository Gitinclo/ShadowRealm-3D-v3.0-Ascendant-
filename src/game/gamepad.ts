import { computeJoystickVector } from './joystick';

export type GamepadRumblePreset =
  | 'hit'
  | 'crit'
  | 'damage'
  | 'death'
  | 'dash'
  | 'power'
  | 'domain'
  | 'nuke'
  | 'connect';

export interface RumbleEffect {
  /** Duration of the vibration effect in milliseconds. */
  duration: number;
  /** High-frequency motor intensity in [0, 1]. */
  weakMagnitude: number;
  /** Low-frequency motor intensity in [0, 1]. */
  strongMagnitude: number;
  /** Optional delay before starting in milliseconds. */
  startDelay?: number;
  /** Priority used to prevent minor pulses from overriding active ultimate/damage rumbles. */
  priority?: number;
}

export interface ConnectedGamepadInfo {
  index: number;
  id: string;
  mapping: string;
  hasVibration: boolean;
}

export interface GamepadInputFrame {
  connected: boolean;
  /** Left analog stick horizontal movement (-1..1). */
  moveX: number;
  /** Left analog stick vertical movement (+1 = forward/up, -1 = backward/down). */
  moveY: number;
  /** Right analog stick horizontal camera look (-1..1). */
  lookX: number;
  /** Right analog stick vertical camera look (-1..1, positive = pitch down). */
  lookY: number;
  /** Held sprint trigger (L3). */
  sprint: boolean;
  /** Edge-triggered action presses (true only on the frame pressed). */
  jumpPressed: boolean;
  jumpReleased: boolean;
  attackPressed: boolean;
  powerPressed: boolean;
  healPressed: boolean;
  dashPressed: boolean;
  domainPressed: boolean;
  nukePressed: boolean;
  menuPressed: boolean;
  pausePressed: boolean;
}

/**
 * Cross-browser structural interface for GamepadHapticActuator covering both
 * the W3C dual-rumble `playEffect` API (Chromium/Firefox) and legacy `pulse` API (WebKit).
 */
export interface DualRumbleActuator {
  type?: string;
  playEffect?: (
    type: string,
    params: {
      startDelay: number;
      duration: number;
      weakMagnitude: number;
      strongMagnitude: number;
    },
  ) => Promise<string> | unknown;
  pulse?: (value: number, duration: number) => Promise<boolean> | boolean;
  reset?: () => Promise<string> | unknown;
}

export interface GamepadLike {
  index: number;
  id: string;
  connected: boolean;
  mapping: string;
  axes: readonly number[];
  buttons: readonly { pressed: boolean; value: number }[];
  vibrationActuator?: DualRumbleActuator | null;
  hapticActuators?: readonly DualRumbleActuator[];
}

export interface GamepadManagerCallbacks {
  onConnected?: (info: ConnectedGamepadInfo) => void;
  onDisconnected?: (info: ConnectedGamepadInfo) => void;
}

export interface GamepadManagerOptions {
  /** Custom gamepad reader (primarily for deterministic testing). */
  getGamepads?: () => readonly (GamepadLike | null)[];
  /** Custom event target (defaults to `window` when available). */
  eventTarget?: Pick<Window, 'addEventListener' | 'removeEventListener'> | null;
  /** Custom high-resolution clock in ms (defaults to `performance.now`). */
  now?: () => number;
  /** Left/right analog stick deadzone radius (0..0.9). */
  stickDeadzone?: number;
}

export const DEFAULT_GAMEPAD_DEADZONE = 0.18;

export const RUMBLE_PRESETS: Record<GamepadRumblePreset, Required<RumbleEffect>> = {
  connect: {
    duration: 90,
    weakMagnitude: 0.35,
    strongMagnitude: 0.15,
    startDelay: 0,
    priority: 1,
  },
  hit: {
    duration: 55,
    weakMagnitude: 0.28,
    strongMagnitude: 0.12,
    startDelay: 0,
    priority: 1,
  },
  dash: {
    duration: 75,
    weakMagnitude: 0.38,
    strongMagnitude: 0.2,
    startDelay: 0,
    priority: 2,
  },
  crit: {
    duration: 125,
    weakMagnitude: 0.58,
    strongMagnitude: 0.45,
    startDelay: 0,
    priority: 3,
  },
  power: {
    duration: 210,
    weakMagnitude: 0.65,
    strongMagnitude: 0.55,
    startDelay: 0,
    priority: 4,
  },
  damage: {
    duration: 195,
    weakMagnitude: 0.52,
    strongMagnitude: 0.78,
    startDelay: 0,
    priority: 5,
  },
  domain: {
    duration: 380,
    weakMagnitude: 0.85,
    strongMagnitude: 0.78,
    startDelay: 0,
    priority: 6,
  },
  death: {
    duration: 420,
    weakMagnitude: 0.78,
    strongMagnitude: 1.0,
    startDelay: 0,
    priority: 7,
  },
  nuke: {
    duration: 560,
    weakMagnitude: 1.0,
    strongMagnitude: 1.0,
    startDelay: 0,
    priority: 8,
  },
};

const EMPTY_FRAME: GamepadInputFrame = {
  connected: false,
  moveX: 0,
  moveY: 0,
  lookX: 0,
  lookY: 0,
  sprint: false,
  jumpPressed: false,
  jumpReleased: false,
  attackPressed: false,
  powerPressed: false,
  healPressed: false,
  dashPressed: false,
  domainPressed: false,
  nukePressed: false,
  menuPressed: false,
  pausePressed: false,
};

function clampUnit(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function clampRumbleEffect(effect: RumbleEffect, intensityScale = 1): Required<RumbleEffect> {
  const scale = Number.isFinite(intensityScale) ? Math.max(0, intensityScale) : 1;
  return {
    duration: Number.isFinite(effect.duration) ? Math.max(15, Math.min(2000, Math.round(effect.duration))) : 100,
    startDelay: Number.isFinite(effect.startDelay) ? Math.max(0, Math.round(effect.startDelay ?? 0)) : 0,
    weakMagnitude: clampUnit(effect.weakMagnitude * scale),
    strongMagnitude: clampUnit(effect.strongMagnitude * scale),
    priority: effect.priority ?? 1,
  };
}

export function resolveGamepadActuator(pad: GamepadLike | null | undefined): DualRumbleActuator | null {
  if (!pad) return null;
  if (pad.vibrationActuator) return pad.vibrationActuator;
  if (Array.isArray(pad.hapticActuators) && pad.hapticActuators.length > 0) {
    return pad.hapticActuators[0] ?? null;
  }
  return null;
}

/**
 * Triggers a dual-rumble (or fallback pulse) vibration effect on a single gamepad actuator.
 * Returns true if an actuator call was successfully dispatched.
 */
export function triggerGamepadRumble(
  pad: GamepadLike | null | undefined,
  effect: RumbleEffect,
  intensityScale = 1,
): boolean {
  const actuator = resolveGamepadActuator(pad);
  if (!actuator) return false;

  const clamped = clampRumbleEffect(effect, intensityScale);

  if (typeof actuator.playEffect === 'function') {
    try {
      const result = actuator.playEffect('dual-rumble', {
        startDelay: clamped.startDelay,
        duration: clamped.duration,
        weakMagnitude: clamped.weakMagnitude,
        strongMagnitude: clamped.strongMagnitude,
      });
      if (result && typeof (result as Promise<unknown>).catch === 'function') {
        (result as Promise<unknown>).catch(() => {
          // Swallow browser rejection (e.g., unfocused tab or unsupported effect)
        });
      }
      return true;
    } catch {
      // Fall through to legacy pulse API if playEffect throws synchronously
    }
  }

  if (typeof actuator.pulse === 'function') {
    try {
      const strength = Math.max(clamped.strongMagnitude, clamped.weakMagnitude);
      const result = actuator.pulse(strength, clamped.duration);
      if (result && typeof (result as Promise<unknown>).catch === 'function') {
        (result as Promise<unknown>).catch(() => {});
      }
      return true;
    } catch {
      return false;
    }
  }

  return false;
}

function readAxis(pad: GamepadLike, index: number): number {
  const value = pad.axes[index];
  return Number.isFinite(value) ? value : 0;
}

function isButtonPressed(pad: GamepadLike, index: number, analogThreshold = 0.35): boolean {
  const btn = pad.buttons[index];
  if (!btn) return false;
  return Boolean(btn.pressed || btn.value >= analogThreshold);
}

function toGamepadInfo(pad: GamepadLike): ConnectedGamepadInfo {
  return {
    index: pad.index,
    id: pad.id || `Controller ${pad.index + 1}`,
    mapping: pad.mapping || 'unknown',
    hasVibration: resolveGamepadActuator(pad) !== null,
  };
}

function defaultGetGamepads(): readonly (GamepadLike | null)[] {
  if (typeof navigator === 'undefined' || typeof navigator.getGamepads !== 'function') {
    return [];
  }
  try {
    return navigator.getGamepads() as readonly (GamepadLike | null)[];
  } catch {
    return [];
  }
}

/**
 * Manages browser Gamepad API controller detection, per-frame analog/button polling,
 * and priority-aware dual-rumble haptic feedback.
 */
export class GamepadManager {
  private readonly callbacks: GamepadManagerCallbacks;
  private readonly readGamepads: () => readonly (GamepadLike | null)[];
  private readonly eventTarget: Pick<Window, 'addEventListener' | 'removeEventListener'> | null;
  private readonly now: () => number;
  private readonly stickDeadzone: number;

  private connectedMap = new Map<number, ConnectedGamepadInfo>();
  private prevButtons = new Map<number, boolean[]>();
  private activeRumbleUntil = 0;
  private activeRumblePriority = 0;
  private disposed = false;

  constructor(callbacks: GamepadManagerCallbacks = {}, options: GamepadManagerOptions = {}) {
    this.callbacks = callbacks;
    this.readGamepads = options.getGamepads ?? defaultGetGamepads;
    this.eventTarget =
      options.eventTarget !== undefined
        ? options.eventTarget
        : typeof window !== 'undefined'
          ? window
          : null;
    this.now = options.now ?? (() => (typeof performance !== 'undefined' ? performance.now() : Date.now()));
    this.stickDeadzone = options.stickDeadzone ?? DEFAULT_GAMEPAD_DEADZONE;

    if (this.eventTarget) {
      this.eventTarget.addEventListener('gamepadconnected', this.handleConnected as EventListener);
      this.eventTarget.addEventListener('gamepaddisconnected', this.handleDisconnected as EventListener);
    }

    // Detect any controllers already plugged in before startup
    this.syncConnectedControllers(false);
  }

  private handleConnected = (event: Event): void => {
    if (this.disposed) return;
    const pad = (event as GamepadEvent).gamepad as GamepadLike | undefined;
    if (!pad) {
      this.syncConnectedControllers(true);
      return;
    }
    this.registerPad(pad, true);
  };

  private handleDisconnected = (event: Event): void => {
    if (this.disposed) return;
    const pad = (event as GamepadEvent).gamepad as GamepadLike | undefined;
    if (!pad) {
      this.syncConnectedControllers(true);
      return;
    }
    const existing = this.connectedMap.get(pad.index);
    this.connectedMap.delete(pad.index);
    this.prevButtons.delete(pad.index);
    if (existing) {
      this.callbacks.onDisconnected?.(existing);
    }
  };

  private registerPad(pad: GamepadLike, notify: boolean): void {
    const alreadyKnown = this.connectedMap.has(pad.index);
    const info = toGamepadInfo(pad);
    this.connectedMap.set(pad.index, info);
    if (!alreadyKnown && notify) {
      this.callbacks.onConnected?.(info);
    }
  }

  private syncConnectedControllers(notify: boolean): GamepadLike[] {
    const rawPads = this.readGamepads();
    const livePads: GamepadLike[] = [];
    const liveIndices = new Set<number>();

    for (const pad of rawPads) {
      if (!pad || !pad.connected) continue;
      livePads.push(pad);
      liveIndices.add(pad.index);
      if (!this.connectedMap.has(pad.index)) {
        this.registerPad(pad, notify);
      }
    }

    for (const [idx, info] of this.connectedMap.entries()) {
      if (!liveIndices.has(idx)) {
        this.connectedMap.delete(idx);
        this.prevButtons.delete(idx);
        if (notify) {
          this.callbacks.onDisconnected?.(info);
        }
      }
    }

    return livePads;
  }

  public getConnectedGamepads(): ConnectedGamepadInfo[] {
    this.syncConnectedControllers(false);
    return Array.from(this.connectedMap.values());
  }

  public isConnected(): boolean {
    return this.getConnectedGamepads().length > 0;
  }

  /**
   * Polls the primary connected controller and returns analog movement, camera look,
   * and edge-triggered button actions for the current frame.
   */
  public poll(): GamepadInputFrame {
    if (this.disposed) return EMPTY_FRAME;

    const livePads = this.syncConnectedControllers(true);
    if (livePads.length === 0) {
      return EMPTY_FRAME;
    }

    const pad = livePads[0];
    const prev = this.prevButtons.get(pad.index) ?? [];
    const btnCount = Math.max(pad.buttons.length, 16);
    const curr: boolean[] = new Array(btnCount);

    for (let i = 0; i < btnCount; i++) {
      curr[i] = isButtonPressed(pad, i);
    }

    const justPressed = (idx: number): boolean => Boolean(curr[idx] && !prev[idx]);
    const justReleased = (idx: number): boolean => Boolean(!curr[idx] && prev[idx]);

    this.prevButtons.set(pad.index, curr);

    // Left stick (axes 0/1) with deadzone compensation
    const leftStick = computeJoystickVector(readAxis(pad, 0), readAxis(pad, 1), 1, this.stickDeadzone);
    // Right stick (axes 2/3) for camera look
    const rightStick = computeJoystickVector(readAxis(pad, 2), readAxis(pad, 3), 1, this.stickDeadzone);

    // Standard Gamepad button layout:
    // 0: A/Cross (Jump), 1: B/Circle (Dash), 2: X/Square (Attack), 3: Y/Triangle (Power)
    // 4: LB/L1 (Dash), 5: RB/R1 (Heal), 6: LT/L2 (Domain), 7: RT/R2 (Attack)
    // 8: Back/Select (Menu), 9: Start/Options (Pause), 10: L3 (Sprint), 11: R3 (Nuke)
    // 12: D-Pad Up (Nuke), 13: D-Pad Down (Heal), 14: D-Pad Left (Domain), 15: D-Pad Right (Power)
    return {
      connected: true,
      moveX: leftStick.x,
      moveY: leftStick.y,
      lookX: rightStick.x,
      lookY: -rightStick.y,
      sprint: Boolean(curr[10]),
      jumpPressed: justPressed(0),
      jumpReleased: justReleased(0),
      attackPressed: justPressed(2) || justPressed(7),
      powerPressed: justPressed(3) || justPressed(15),
      healPressed: justPressed(5) || justPressed(13),
      dashPressed: justPressed(1) || justPressed(4),
      domainPressed: justPressed(6) || justPressed(14),
      nukePressed: justPressed(11) || justPressed(12),
      menuPressed: justPressed(8),
      pausePressed: justPressed(9),
    };
  }

  /**
   * Triggers a named combat/event rumble preset across all connected controllers with vibration actuators.
   */
  public rumble(preset: GamepadRumblePreset, intensityScale = 1): boolean {
    const base = RUMBLE_PRESETS[preset];
    return this.rumbleCustom(base, intensityScale);
  }

  /**
   * Triggers a custom dual-rumble effect, respecting priority so minor hits do not
   * cut off active heavy combat or ultimate ability rumbles.
   */
  public rumbleCustom(effect: RumbleEffect, intensityScale = 1): boolean {
    if (this.disposed) return false;

    const clamped = clampRumbleEffect(effect, intensityScale);
    const currentMs = this.now();

    if (currentMs < this.activeRumbleUntil && clamped.priority < this.activeRumblePriority) {
      return false;
    }

    const livePads = this.syncConnectedControllers(false);
    let dispatched = false;
    for (const pad of livePads) {
      if (triggerGamepadRumble(pad, clamped, 1)) {
        dispatched = true;
      }
    }

    if (dispatched) {
      this.activeRumbleUntil = currentMs + clamped.startDelay + clamped.duration;
      this.activeRumblePriority = clamped.priority;
    }

    return dispatched;
  }

  /**
   * Stops any active vibration effect on connected controllers.
   */
  public stopRumble(): void {
    this.activeRumbleUntil = 0;
    this.activeRumblePriority = 0;

    const livePads = this.syncConnectedControllers(false);
    for (const pad of livePads) {
      const actuator = resolveGamepadActuator(pad);
      if (actuator && typeof actuator.reset === 'function') {
        try {
          const result = actuator.reset();
          if (result && typeof (result as Promise<unknown>).catch === 'function') {
            (result as Promise<unknown>).catch(() => {});
          }
        } catch {
          // Ignore reset failure
        }
      }
    }
  }

  public dispose(): void {
    if (this.disposed) return;
    this.stopRumble();
    this.disposed = true;
    if (this.eventTarget) {
      this.eventTarget.removeEventListener('gamepadconnected', this.handleConnected as EventListener);
      this.eventTarget.removeEventListener('gamepaddisconnected', this.handleDisconnected as EventListener);
    }
    this.connectedMap.clear();
    this.prevButtons.clear();
  }
}
