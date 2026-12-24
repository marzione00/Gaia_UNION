/** Interactive activities of the hand-written units. Pure logic: no rendering, no network.
 * Each activity keeps a small, validated state and declares when it is complete.
 * 'cards', 'fit' and 'steps' are data-driven: their content lives in the unit file and is validated here. */
import { bisectionIds } from './activities/bisection.js';
import { ionicIds } from './activities/ions.js';
import { statementIds } from './activities/logic.js';
import { vseprIds } from './activities/molecules.js';
import { ids, plain, slug } from './activities/shared.js';

export const ACTIVITY_KINDS = Object.freeze([
    'vsepr',
    'punnett',
    'logic',
    'cards',
    'bisection',
    'ionic',
    'fit',
    'steps'
]);

/** Kinds whose content lives in the unit file: their goal and item ids come from it. */
export const DATA_KINDS = Object.freeze(['cards', 'fit', 'steps']);

export const ACTIVITY_GOALS = Object.freeze({ vsepr: 4, punnett: 3, logic: 6, bisection: 4, ionic: 6 });

// ---------- State ----------
export function freshActivity(kind) {
    if (!ACTIVITY_KINDS.includes(kind)) throw Error('Attività sconosciuta');
    return { kind, solved: [], attempts: 0 };
}

export function cleanActivity(value, kind) {
    const s = freshActivity(kind);
    if (!plain(value) || value.kind !== kind) return s;
    const allowed = { vsepr: vseprIds, logic: statementIds, bisection: bisectionIds, ionic: ionicIds }[kind];
    s.solved = allowed
        ? ids(value.solved, allowed, 20)
        : DATA_KINDS.includes(kind)
          ? Array.isArray(value.solved)
              ? [...new Set(value.solved.filter(slug))].slice(0, 8)
              : []
          : Array.isArray(value.solved)
            ? value.solved.filter(id => typeof id === 'string' && /^mistero-[1-9]$/.test(id)).slice(0, 9)
            : [];
    s.attempts = Number.isInteger(value.attempts) ? Math.max(0, Math.min(99999, value.attempts)) : 0;
    return s;
}

export function recordSolved(state, id) {
    state.attempts++;
    if (!state.solved.includes(id)) state.solved.push(id);
}

/** activity: the unit's activity object, or a kind name for the activities with fixed content. */
export function activityGoal(activity) {
    const kind = typeof activity === 'string' ? activity : activity?.kind;
    return DATA_KINDS.includes(kind) ? activity.goal : ACTIVITY_GOALS[kind];
}

const itemsOf = a => (a.kind === 'steps' ? a.problems : a.rounds);

export function activityProgress(activity, state) {
    const kind = typeof activity === 'string' ? activity : activity.kind,
        goal = activityGoal(activity);
    const known = DATA_KINDS.includes(kind) ? new Set(itemsOf(activity).map(r => r.id)) : null;
    const solved = state?.kind === kind ? state.solved.filter(id => !known || known.has(id)).length : 0;
    return { solved: Math.min(solved, goal), goal, done: solved >= goal };
}
