/** What the reader has read and solved, kept in the diary under one key for each section or exercise. */
import { setSolved, solvedKey } from '../../navigation/expeditions.js';
import { store } from './state.js';

export const hasRead = key => store.data.read.includes(key);

export function markRead(key) {
    if (hasRead(key)) return;
    store.data.read.push(key);
    store.save();
}

export const hasSolved = (unit, id) => store.data.solved.includes(solvedKey(unit, id));

/** Marks an exercise as solved, or as still to solve; true when something changed. */
export function markSolved(unit, id, value) {
    if (!setSolved(store.data, unit, id, value)) return false;
    store.save();
    return true;
}
