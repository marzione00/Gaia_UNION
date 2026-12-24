/** Che cosa il risultato dice della prova. */
import { parola } from '../../lingua.js';
import { nomeConcetto } from '../padronanza.js';
import { scopeLabel, SCORING } from '../simulazione.js';
import { esito } from '../terminale/prova.js';
import { plain } from '../testo.js';

const MESI = [
    'gennaio',
    'febbraio',
    'marzo',
    'aprile',
    'maggio',
    'giugno',
    'luglio',
    'agosto',
    'settembre',
    'ottobre',
    'novembre',
    'dicembre'
];

/** Una data per esteso, all'italiana. */
export const data = d =>
    `${d.getDate()} ${MESI[d.getMonth()]} ${d.getFullYear()}, ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;

/** Una durata in minuti e secondi, con le ore quando servono. */
export const durata = sec => {
    const s = Math.max(0, Math.round(sec)),
        h = Math.floor(s / 3600),
        m = Math.floor(s / 60) % 60,
        r = s % 60;
    return h
        ? `${h}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`
        : `${Math.floor(s / 60)}:${String(r).padStart(2, '0')}`;
};

export const num = v => String(v).replace('.', ',').replace('-', '−');

/**
 * Il contenuto del risultato di una prova consegnata, senza impaginazione: intestazione, sintesi e quesiti. `quando` è
 * il momento della stampa, `indirizzo` quello che riapre la stessa prova.
 */
export function contenuto(t, { quando = new Date(), indirizzo = '' } = {}) {
    const r = t?.report,
        run = t?.run;
    if (!r || !run?.ended) return null;
    const regola = `${num(SCORING.corretta)} per un’esatta, ${num(SCORING.omessa)} per un’omessa, ${num(SCORING.errata)} per un’errata`;
    return {
        ambito: scopeLabel(r.scope),
        seme: r.seed,
        meta: [
            ['Ambito', scopeLabel(r.scope)],
            ['Stampato il', data(quando)],
            ['Quesiti', String(r.total)],
            [
                'Tempo impiegato',
                `${durata(r.impiegato)}${run.indicativo ? ` (indicativo ${durata(run.indicativo)})` : ''}`
            ],
            ['Argomenti', r.avanzati ? 'di base e avanzati' : 'soltanto di base'],
            ['Punteggio', regola],
            ['Seme', String(r.seed)]
        ],
        voto: r.centesimi,
        sufficiente: r.centesimi >= 60,
        conti: { esatte: r.correct, errate: r.wrong, omesse: r.unanswered, grezzo: r.raw, totale: r.total },
        difficolta: r.difficolta.map(d => `${parola(d.livello)} ${d.correct}/${d.total}`).join(' · '),
        deboli: r.concetti
            .filter(c => c.correct < c.total)
            .slice(0, 10)
            .map(c => `${nomeConcetto(c.concetto)} · ${c.correct}/${c.total}`),
        ripeti: run.modelli ? 'RECUPERO' : `SEED ${r.seed} ${r.scope} ${r.total}`,
        indirizzo,
        quesiti: run.questions.map((q, i) => {
            const stato = esito(q, run.answers),
                data = run.answers[q.id] || null;
            return {
                n: i + 1,
                stato,
                testa: `${q.unita} · ${q.topic} · ${parola(q.difficulty)}`,
                domanda: plain(q.prompt),
                figura: q.figura || null,
                opzioni: q.options.map(o => ({
                    id: o.id,
                    testo: plain(o.text),
                    esatta: o.id === q.correctOptionId,
                    scelta: o.id === data
                })),
                perche: stato === 'errata' ? plain(q.distractors[data] || 'risposta errata.') : '',
                spiegazione: plain(q.explanation)
            };
        })
    };
}
