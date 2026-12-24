/** The short messages to the reader, on screen and in the status line read by screen readers. */
import { state } from './state.js';

/** Writes a text in the status line, which screen readers speak. */
export function announce(t) {
    document.querySelector('#status').textContent = t;
}

/** A message to the reader: on screen for six and a half seconds, and announced. */
export function say(t, voice = false) {
    state.toast = t;
    state.toastVoice = voice;
    state.toastUntil = performance.now() + 6500;
    announce(t);
}

/** A notice of less weight (the graphics made lighter) waits for the message on screen to end instead of replacing it. */
export function sayAfter(t, voice = false) {
    if (state.toast && performance.now() < state.toastUntil) state.toastNext = { t, voice };
    else say(t, voice);
}

/** A second message in the same moment as the first one is added to it instead of replacing it. */
export function sayMore(t) {
    if (state.toast && performance.now() + 6500 - (state.toastUntil || 0) < 80) say(state.toast + ' ' + t);
    else say(t);
}
