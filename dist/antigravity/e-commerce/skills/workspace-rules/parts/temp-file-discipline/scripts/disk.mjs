// Free disk space, shared by sweep.mjs and the superuser hook, which loads this on every event and so must stay tiny
import { statfsSync } from "node:fs";

export const LOW_DISK_GB = 20;   // below this, finished work is cleared sooner
export const freeGb = (path) => { try { const s = statfsSync(path); return (s.bavail * s.bsize) / 1024 ** 3; } catch { return null; } };
