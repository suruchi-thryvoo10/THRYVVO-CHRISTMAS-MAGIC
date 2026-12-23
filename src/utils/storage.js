import { STORAGE_KEYS } from '../config/eventConfig';

const safeGet = (key) => {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
};

const safeSet = (key, value) => {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
};

const safeRemove = (key) => {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // ignore storage errors
  }
};

export function loadVisitorName() {
  const raw = safeGet(STORAGE_KEYS.VISITOR_NAME);
  return raw ? raw.trim() : '';
}

export function saveVisitorName(name) {
  const clean = name.trim();
  if (clean) {
    safeSet(STORAGE_KEYS.VISITOR_NAME, clean);
  }
  return clean;
}

export function clearVisitorName() {
  safeRemove(STORAGE_KEYS.VISITOR_NAME);
}

export function loadRSVP() {
  const raw = safeGet(STORAGE_KEYS.RSVP);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (parsed && parsed.choice) return parsed;
    return null;
  } catch {
    return null;
  }
}

export function saveRSVP(name, choice) {
  const payload = {
    name: name.trim(),
    choice,
    timestamp: new Date().toISOString(),
  };
  safeSet(STORAGE_KEYS.RSVP, JSON.stringify(payload));
  return payload;
}

export function clearRSVP() {
  safeRemove(STORAGE_KEYS.RSVP);
}

export function loadWishCount() {
  const raw = safeGet(STORAGE_KEYS.WISHES_META);
  const parsed = Number.parseInt(raw || '0', 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

export function incrementWishCount() {
  const next = loadWishCount() + 1;
  safeSet(STORAGE_KEYS.WISHES_META, String(next));
  return next;
}

export function savePrivateWish(wishText) {
  // Stored privately ONLY on this device's localStorage so wishes remain private
  // and are never sent anywhere or displayed publicly.
  const count = incrementWishCount();
  try {
    const existing = JSON.parse(safeGet('thryvvo_xmas_2026_private_wishes') || '[]');
    const updated = [
      ...existing,
      { id: Date.now(), text: wishText.trim(), sentAt: new Date().toISOString() },
    ].slice(-20);
    safeSet('thryvvo_xmas_2026_private_wishes', JSON.stringify(updated));
  } catch {
    // ignore storage errors
  }
  return count;
}

export function resetExperienceStorage() {
  // Keep private wishes count optional or clear session choice for replay
  clearRSVP();
}
