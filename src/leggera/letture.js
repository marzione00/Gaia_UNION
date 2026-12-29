/** Moduli, capitoli e frontiera nella versione leggera. */
import { caricaArtes, posto } from '../artes.js';
import { BookReader } from '../book/reader.js';
import { creaAmmasso, indirizzo as indirizzoFrontiera } from '../frontiera/ammasso.js';
import { setReview, touchRecent } from '../moduli/biblioteca.js';
import { ModuleView, splitKey } from '../moduli/vista.js';
import { setSolved, solvedKey } from '../navigation/expeditions.js';
import { alto, diario, json, main, moduli, segnaLetto, sito, testo, titoloDi } from './fogli.js';

/** Una voce nella cronologia, così il tasto Indietro ripercorre le pagine aperte dentro il lettore. */
const segna = h => {
    if (location.hash !== h) history.pushState(null, '', h);
};

export async function apriModuli(unit, id, vivo) {
    const index = await moduli();
    if (!vivo()) return;
    sito.scaffale ||= new ModuleView({
        index,
        fetchText: testo,
        onClose: () => {
            if (location.hash.startsWith('#/moduli')) location.hash = '#/';
        },
        onChapter: (u, s) => {
            location.hash = '#/capitolo?unit=' + u + (s ? '&s=' + s : '');
        },
        onRead: (key, s) => segnaLetto('modulo:' + key + '#' + s),
        isRead: (key, s) => diario.data.read.includes('modulo:' + key + '#' + s),
        onSolved: (key, x, v) => {
            const p = splitKey(key);
            if (setSolved(diario.data, p.unit, p.id + '-' + x, v)) diario.save();
        },
        isSolved: (key, x) => {
            const p = splitKey(key);
            return diario.data.solved.includes(solvedKey(p.unit, p.id + '-' + x));
        },
        onReview: (key, x, t, v) => {
            if (setReview(diario.data.moduli, key + '#' + x, t, v)) diario.save();
        },
        isReview: (key, x) => diario.data.moduli.rivedere.some(r => r.k === key + '#' + x),
        onOpen: key => {
            touchRecent(diario.data.moduli, key);
            diario.save();
            const p = splitKey(key);
            segna(`#/moduli?unit=${p.unit}&m=${p.id}`);
            titola(p.unit, p.id);
        },
        onList: u => {
            segna('#/moduli?unit=' + u);
            titola(u);
        },
        onLibrary: () => {
            location.hash = '#/';
        },
        top: alto,
        labels: { chiudi: 'Torna alle unità', chiudiBreve: 'Unità', biblioteca: null }
    });
    main.innerHTML = '';
    if (id && sito.scaffale.entry(unit + '/' + id)) {
        sito.scaffale.openModule(unit + '/' + id);
        return;
    }
    // Un modulo sconosciuto porta all'elenco, senza lasciare nella cronologia l'indirizzo sbagliato.
    if (id) history.replaceState(null, '', '#/moduli?unit=' + unit);
    sito.scaffale.showList(unit);
}

const titola = (u, id) => {
    document.title =
        (id ? sito.scaffale?.entry(u + '/' + id)?.titolo || 'Modulo' : 'Moduli · ' + titoloDi(u)) + ' · GAIA';
};

export function apriCapitolo(unit, sezione) {
    sito.lettore ||= new BookReader({
        index: sito.capitoli,
        fetchText: testo,
        onClose: () => {
            location.hash = '#/';
        },
        onUnit: (u, s) => {
            location.hash = '#/capitolo?unit=' + u + (s ? '&s=' + s : '');
        },
        onRead: (u, s) => segnaLetto('libro:' + u + '#' + s),
        isRead: (u, s) => diario.data.read.includes('libro:' + u + '#' + s),
        onSolved: (u, x, v) => {
            if (setSolved(diario.data, u, x, v)) diario.save();
        },
        isSolved: (u, x) => diario.data.solved.includes(solvedKey(u, x)),
        after: u => {
            caricaArtes(json);
            return posto('luogo', u);
        },
        unitInfo: u => ({ title: titoloDi(u), area: '' }),
        top: alto,
        labels: { close: 'Elenco delle unità', closeShort: 'Unità' }
    });
    main.innerHTML = '';
    sito.lettore.show(unit, sezione);
    document.title = 'Capitolo · ' + titoloDi(unit) + ' · GAIA';
}

/** La frontiera (3.2.0): la stessa pagina del sito 3D, sotto l'intestazione della versione leggera. */

export async function apriFrontiera(dove, vivo) {
    if (!sito.frontiera) {
        const [{ Frontiera }, registro] = await Promise.all([
            import('../frontiera/pagina.js'),
            json('content/frontiera/index.json')
        ]);
        if (!vivo()) return;
        sito.frontiera ||= new Frontiera({
            ammasso: creaAmmasso(registro, sito.catalogo.modules),
            fetchText: testo,
            vai: d => {
                location.hash = indirizzoFrontiera(d);
            },
            esci: () => {
                location.hash = '#/';
            },
            unita: (u, s) => {
                location.hash = '#/capitolo?unit=' + u + (s ? '&s=' + s : '');
            },
            uscita: 'Elenco delle unità',
            top: alto,
            livello: () => diario.data.preferences.lettura,
            onLivello: l => {
                diario.data.preferences.lettura = l;
                diario.save();
            },
            onRead: (l, s) => segnaLetto('frontiera:' + l + '#' + s),
            isRead: (l, s) => diario.data.read.includes('frontiera:' + l + '#' + s),
            onSolved: (l, x, v) => {
                if (setSolved(diario.data, l, x, v)) diario.save();
            },
            isSolved: (l, x) => diario.data.solved.includes(solvedKey(l, x))
        });
    }
    main.innerHTML = '';
    sito.frontiera.mostra(dove);
    document.title = sito.frontiera.titolo() + ' · GAIA';
}
