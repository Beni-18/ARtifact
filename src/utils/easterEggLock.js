/**
 * Module-level easter egg lock.
 * Only one egg can be "active" at a time — first-come, first-served.
 * Using a plain variable (not React state) so it's synchronous and
 * shared across all component instances without any context overhead.
 */

let _active = null

export function acquireEgg(name) {
  if (_active && _active !== name) return false
  _active = name
  return true
}

export function releaseEgg(name) {
  if (_active === name) _active = null
}

export function activeEgg() {
  return _active
}
