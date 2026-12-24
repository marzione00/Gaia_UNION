/** The menu and the settings. */
import { docKey, DOCUMENTS } from '../../documents.js';
import { cambiaLingua } from '../../lingua.js';
import { color } from '../../renderer.js';
import { MIN_STARS } from '../../scene/systems.js';
import { C, caseLabel, T } from '../../ui/toolkit.js';
import { atlas, education, renderer, ui } from '../core/context.js';
import { editor } from '../core/dom.js';
import { say } from '../core/messages.js';
import { nav, navActive, navNote } from '../core/names.js';
import { state, store } from '../core/state.js';
import { finishEdit } from '../input/editing.js';
import { resumeLast, resumeText } from '../navigation/resume.js';
import { entraFrontiera, route } from '../navigation/routes.js';
import { openSearch } from '../navigation/search.js';
import { openTour, tourUI } from '../navigation/tour.js';
import { sounds } from '../sound/sounds.js';
import { toggleSound } from '../sound/voice.js';
import { OTHER_LANGUAGE } from './bars.js';
import { messageBand } from './messages.js';

export function overlay() {
    const w = renderer.w,
        h = renderer.h;
    if (state.menu) {
        ui.panel(15, 108, w - 30, h - 161, C.cyan, 0.97);
        // «Riprendi» and the search of the whole site (1.92.0) come first; each page has its line on one column.
        const L = store.data.ultimo,
            entries = [
                ...(L ? [['resume', 'RIPRENDI · ' + L.t]] : []),
                ['site-search', 'CERCA NEL SITO'],
                ...nav,
                ['sources', 'FONTI'],
                ['access', 'ACCESSIBILITÀ'],
                ['tour', 'VISITA GUIDATA'],
                ...(w >= 350 ? [] : [['lingua', OTHER_LANGUAGE[2]]])
            ],
            passo = entries.length * 50 <= h - 195 ? 50 : 47,
            rows = Math.max(1, Math.floor((h - 195) / passo)),
            columns = Math.ceil(entries.length / rows),
            bw = (w - 70 - (columns - 1) * 8) / columns;
        entries.forEach(([id, label], i) => {
            const bx = 35 + Math.floor(i / rows) * (bw + 8),
                by = 132 + (i % rows) * passo,
                note = columns === 1 && nav.some(n => n[0] === id) ? navNote(id) : '';
            ui.button(
                'mobile-' + id,
                columns === 1 ? '' : label,
                bx,
                by,
                bw,
                44,
                () =>
                    id === 'access'
                        ? atlas.open('access')
                        : id === 'site-search'
                          ? openSearch()
                          : id === 'resume'
                            ? resumeLast()
                            : id === 'tour'
                              ? openTour()
                              : id === 'lingua'
                                ? cambiaLingua()
                                : id === 'frontiera'
                                  ? entraFrontiera()
                                  : route(id),
                {
                    active: ['resume', 'site-search', 'tour', 'lingua'].includes(id) ? false : navActive(id),
                    small: columns > 1
                }
            );
            // On one column the names line up at the left and what one does there at the right (2.8.0).
            if (columns === 1) {
                const on = !['resume', 'site-search', 'tour', 'lingua'].includes(id) && navActive(id),
                    room = bw - 32 - (note ? renderer.textWidth(note, 'micro') + 12 : 0);
                ui.buttons.at(-1).label = label + (note ? ': ' + note : '');
                ui.text(
                    education.short(caseLabel(label), room, 'mini'),
                    bx + 16,
                    by + 14,
                    'mini',
                    on ? color(T.ink) : C.pale
                );
                if (note)
                    ui.text(note, bx + bw - 16, by + 15, 'micro', on ? color(T.ink) : C.muted, { align: 'right' });
            }
            if (id === 'resume') ui.buttons.at(-1).label = resumeText(L);
        });
    }
    if (state.settings) {
        const pw = Math.min(480, w - 32),
            x = w - pw - 16,
            y = 111;
        ui.panel(x, y, pw, 416, C.cyan, 0.97);
        ui.tag('RENDERING E ACCESSIBILITÀ', x + 19, y + 21);
        [
            ['high', 'DETTAGLIO ALTO · 1.000.000 STELLE'],
            ['balanced', 'BILANCIATO · 1.000.000 STELLE'],
            ['low', 'LEGGERO · 1.000.000 STELLE']
        ].forEach(([mode, label], i) =>
            ui.button(
                'graphics-' + mode,
                label,
                x + 18,
                y + 61 + i * 45,
                pw - 36,
                36,
                () => {
                    state.graphics = mode;
                    store.data.preferences.graphics = mode;
                    store.data.preferences.graphicsSet = true;
                    store.data.preferences.quality = MIN_STARS;
                    store.save();
                },
                { active: state.graphics === mode }
            )
        );
        // Movement and voice of the ship side by side; sounds beside the accessibility (1.95.0).
        const half = (pw - 44) / 2,
            voiceOn = store.data.preferences.voice !== false,
            soundOn = store.data.preferences.sound === true;
        ui.button(
            'toggle-motion',
            state.paused ? 'MOVIMENTO: RIDOTTO' : 'MOVIMENTO: PIENO',
            x + 18,
            y + 208,
            half,
            36,
            () => {
                state.paused = !state.paused;
                store.data.preferences.motion = !state.paused;
                store.save();
            }
        );
        ui.buttons.at(-1).label = state.paused ? 'Attiva il movimento' : 'Riduci il movimento';
        ui.button(
            'toggle-voice',
            voiceOn ? 'VOCE DI BORDO: SÌ' : 'VOCE DI BORDO: NO',
            x + 26 + half,
            y + 208,
            half,
            36,
            () => {
                store.data.preferences.voice = !voiceOn;
                store.save();
            },
            { active: voiceOn }
        );
        ui.buttons.at(-1).label = voiceOn ? 'Spegni la voce di bordo' : 'Accendi la voce di bordo';
        ui.button('open-sources', 'FONTI', x + 18, y + 254, (pw - 44) / 2, 36, () => route('sources'));
        ui.buttons.at(-1).label = 'Fonti, materiali e limiti';
        // The first visit (1.93.0), again.
        ui.button('open-tour', 'VISITA GUIDATA', x + 26 + (pw - 44) / 2, y + 254, (pw - 44) / 2, 36, () => openTour());
        ui.buttons.at(-1).label = 'Prima visita guidata, in tre passi';
        ui.button('open-access', 'ACCESSIBILITÀ', x + 18, y + 300, half, 44, () => atlas.open('access'));
        ui.buttons.at(-1).label = 'Testo, contrasto e navigazione';
        ui.button('toggle-sound', soundOn ? 'SUONI: SÌ' : 'SUONI: NO', x + 26 + half, y + 300, half, 44, toggleSound, {
            active: soundOn
        });
        ui.buttons.at(-1).label = soundOn ? 'Spegni i suoni' : 'Accendi i suoni leggeri, sintetizzati nel browser';
        ui.button('close-settings', 'CHIUDI', x + 18, y + 352, pw - 36, 44, () => (state.settings = false));
    }
    if (state.editing === 'page') {
        const x = Math.max(15, (w - 420) / 2),
            pw = Math.min(420, w - 30);
        ui.panel(x, 180, pw, 180, C.cyan, 0.97);
        ui.tag(`PAGINA PDF 1–${DOCUMENTS[docKey(state.pdfDoc)].pages}`, x + 20, 205);
        ui.text(editor.value || '…', x + 20, 246, 'number', C.pale);
        ui.button('confirm-page', 'VAI ALLA PAGINA', x + 20, 301, pw - 40, 38, () => finishEdit());
    }
    // The first visit (1.93.0) frames one control at a time over everything else.
    if (state.tour) tourUI();
    if (state.toastNext && !(performance.now() < state.toastUntil)) {
        const q = state.toastNext;
        state.toastNext = null;
        say(q.t ?? q, !!q.voice);
        if (q.voice) sounds.play('voice');
    }
    messageBand();
}
