/** The commands typed in the console. */
import { scopesFromRegister } from '../../../quiz/banche.js';
import { unitaDaRipassare } from '../../../quiz/padronanza.js';
import { nuovaScelta, riallinea } from '../../../quiz/scelta.js';
import { chiaveAmbito } from '../../../quiz/simulazione.js';
import { execute as runCommand } from '../../../quiz/terminale.js';
import { say as scriviTerm } from '../../../quiz/terminale/registro.js';
import { clamp } from '../../../renderer/math.js';
import { fogli, moduleShelf, renderer } from '../../core/context.js';
import { say } from '../../core/messages.js';
import { state, store } from '../../core/state.js';
import { moduleById } from '../../core/units.js';
import { updateHash } from '../../navigation/routes.js';
import { banche, saveRun } from './bank.js';
import { stampaReferto } from './report.js';

/** Runs one line of the console, reading the banks the command needs before handing it over. */
export async function termCommand(text) {
    const t = state.terminal;
    if (!t || state.termBusy) return;
    state.termRegistro = false;
    const parts = String(text).trim().split(/\s+/),
        head = (parts[0] || '').toUpperCase();
    state.termScroll = 0;
    if (['SIM', 'SEED', 'SCOPES', 'AMBITI', 'AVANZATI', 'ADVANCED'].includes(head)) {
        state.termBusy = true;
        try {
            if (['SCOPES', 'AMBITI', 'AVANZATI', 'ADVANCED'].includes(head)) await banche.register();
            else {
                const ambito =
                    head === 'SIM'
                        ? chiaveAmbito(parts[1]) || 'tutto'
                        : chiaveAmbito(parts[2]) || t.run?.scope || t.report?.scope || 'tutto';
                await banche.need(ambito, t.avanzati);
                // 2.7.0: con una banca di meno lo stesso seme darebbe altri quesiti, quindi la prova aspetta la rete.
                const n = banche.manca(ambito, t.avanzati).length;
                if (n) {
                    state.termBusy = false;
                    scriviTerm(
                        t,
                        n === 1
                            ? 'Una banca della prova è irraggiungibile: controlla la rete e ripeti il comando.'
                            : `${n} banche della prova sono irraggiungibili: controlla la rete e ripeti il comando.`,
                        'bad'
                    );
                    return;
                }
            }
        } catch {
            say('Banca dei modelli non raggiungibile.');
        }
        state.termBusy = false;
    } else if (head === 'RECUPERO' || head === 'RECUPERA') {
        const u = unitaDaRipassare(store.data.padronanza);
        if (u.length) {
            state.termBusy = true;
            try {
                await banche.need(u.join(','), true);
            } catch {
                say('Banca dei modelli non raggiungibile.');
            }
            state.termBusy = false;
        }
    }
    const prima = t.run?.seed ?? null;
    runCommand(t, text, {
        banks: banche.loaded(),
        catalogo: banche.registerData ? scopesFromRegister(banche.registerData, t.avanzati) : null,
        now: Date.now(),
        padronanza: store.data.padronanza,
        moduli: moduleShelf?.index || null
    });
    if (t.studia) {
        const k = t.studia;
        t.studia = null;
        moduleShelf?.openModule(k, { from: 'ricerca' });
    }
    // 2.3.0: una prova che parte chiude la scelta; il comando SCEGLI la riapre.
    if (t.run && !t.run.ended && state.termScelta) state.termScelta.aperta = false;
    if (t.scegli) {
        t.scegli = false;
        apriScelta();
    }
    // 2.5.0: il referto in PDF e la mappa della prova, chiesti dalla console, si fanno sulla pagina.
    if (t.stampa) {
        t.stampa = false;
        stampaReferto();
    }
    if (t.mappa) {
        t.mappa = false;
        if (renderer.w < 1180) state.termMappa = !state.termMappa;
        else scriviTerm(t, 'La mappa della prova sta a destra della console.', 'note');
    }
    if (!t.run) state.termMappa = false;
    saveRun();
    // A prova that begins or ends changes the address, so the link always points at the prova on screen (2.1.0).
    if ((t.run?.seed ?? null) !== prima && state.scene === 'terminale') updateHash();
}

/** Apre la scelta della prova, con le unità del registro (2.3.0). */
export function apriScelta() {
    const reg = banche.registerData,
        av = !!state.terminal?.avanzati;
    if (!reg) {
        banche
            .register()
            .then(apriScelta)
            .catch(() => say('Registro delle simulazioni irraggiungibile.'));
        return;
    }
    fogli?.prepara();
    if (!state.termScelta) state.termScelta = nuovaScelta(reg, av);
    riallinea(state.termScelta, reg, av);
    state.termScelta.aperta = true;
}

/** Il nome di una unità nella scelta: il codice del catalogo e il titolo. */
export function nomeScelta(id) {
    const m = moduleById(id);
    if (!m) return id;
    return `${/^\d/.test(m.code) ? 'M' + m.code : m.code} · ${m.title}`;
}

/** Porta la finestra del registro al punto della barra di scorrimento che sta all'altezza `y` (2.5.0). */
export function scrollDaBarra(y) {
    const g = state.termGrid?.guida;
    if (!g) return;
    const k = clamp((y - g.y - g.alto / 2) / Math.max(1, g.h - g.alto), 0, 1);
    state.termScroll = Math.round(g.maxScroll * (1 - k));
}
