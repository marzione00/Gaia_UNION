/** Registra ciò che l'applicazione disegna e ricorda: ogni vista su tre schermi, ogni pulsante, ogni tasto, l'esplorazione
 * a terra, il volo, la crociera, il terminale dei quiz.
 *   node tools/confronto/applicazione.mjs <cartella dei sorgenti> <file del registro> [parti, separate da virgole]
 * Con PIENO=1 il registro porta i valori al posto delle impronte: serve a capire dove due versioni si dividono. */
import { apriPagina } from '../aiuti/pagina-finta.mjs';
import { impronta, sigla, fermaIlCaso, Registro } from './impronta.mjs';

const [, , sorgenti, uscita, scelta] = process.argv,
    PIENO = !!process.env.PIENO,
    calendario = fermaIlCaso(),
    pagina = await apriPagina({ sorgenti, indirizzo: '#/mission?unit=math-c01' }),
    { eventi, elementi } = pagina,
    GAIA = globalThis.GAIA,
    state = GAIA.state,
    tela = elementi['#gaia'],
    registro = new Registro(uscita),
    niente = () => {};

/* ---------- Che cosa si registra ---------- */

const DISEGNI =
        'rect roundRect line poly text drawImage image circle arc scissor clip drawMesh drawStars drawEnvironment snapshot drawSnapshot drawUI multiline pushClip popClip triangle quad'.split(
            ' '
        ),
    /** Campi dello stato che cambiano con la velocità della macchina. */
    INSTABILI = new Set(['toastUntil', 'lastFrameMs', 'sim', 'sweep', 'visibleDoc']);

let chiamate = null;
for (const nome of DISEGNI) {
    const disegna = GAIA.renderer[nome];
    if (typeof disegna !== 'function') continue;
    GAIA.renderer[nome] = function (...a) {
        chiamate?.push(nome + impronta(a));
        return disegna.apply(this, a);
    };
}

/** Disegna `n` fotogrammi e registra le chiamate dell'ultimo. */
async function fotogrammi(nome, n = 1, ms = 16) {
    for (let i = 0; i < n; i++) {
        calendario.avanti(ms);
        chiamate = [];
        await pagina.fotogramma(ms);
        if (i < n - 1) continue;
        const spazio = chiamate.filter(c => c.startsWith('drawMesh')),
            piano = chiamate.filter(c => !/^draw(Mesh|Stars|Env)/.test(c));
        if (PIENO) for (const c of piano) registro.scrivi('  ', nome, c);
        registro.scrivi('QUADRO', nome, piano.length, sigla(piano.join('\n')), spazio.length, sigla(spazio.join('\n')));
    }
    chiamate = null;
}

/** I pulsanti, lo stato, l'indirizzo e i testi per i lettori di schermo. */
function fotografa(nome) {
    const pulsanti = GAIA.buttons.map(b =>
            impronta([b.id, b.label, b.x, b.y, b.w, b.h, !!b.disabled, b.key, !!b.slider])
        ),
        stato = impronta(Object.fromEntries(Object.entries(state).filter(([k]) => !INSTABILI.has(k)))),
        letto = ['#semantic-text', '#status'].map(k => elementi[k].textContent || '');
    if (PIENO) for (const p of pulsanti) registro.scrivi('  P', nome, p);
    registro.scrivi('PULSANTI', nome, pulsanti.length, sigla(pulsanti.join('\n')));
    registro.scrivi('STATO', nome, PIENO ? stato : sigla(stato), location.hash, ...letto.map(PIENO ? String : sigla));
}

async function registra(nome, n = 1, ms = 16) {
    await fotogrammi(nome, n, ms);
    fotografa(nome);
}

/* ---------- I gesti ---------- */

const premi = b => pagina.tocca(b.slider ? b.x + b.w * 0.7 : b.x + b.w / 2, b.y + b.h / 2),
    pulsante = id => GAIA.buttons.find(b => b.id === id),
    lascia = tasti => tasti.forEach(key => eventi.get('window:keyup')({ key }));

function tasto(key, { tieni = false, ...altro } = {}) {
    const e = {
        key,
        ctrlKey: false,
        metaKey: false,
        altKey: false,
        shiftKey: false,
        repeat: false,
        target: tela,
        preventDefault() {
            this.fermato = true;
        },
        ...altro
    };
    eventi.get('window:keydown')(e);
    if (!tieni) eventi.get('window:keyup')?.(e);
    return e.fermato ? 'fermato' : 'libero';
}

function schermo(w, h) {
    Object.assign(tela, { clientWidth: w, clientHeight: h, width: w, height: h });
    Object.assign(globalThis, { innerWidth: w, innerHeight: h });
}

const RIPOSO = {
    ...Object.fromEntries('menu settings keyGuide explore craftListOpen'.split(' ').map(k => [k, false])),
    ...Object.fromEntries(
        'editing zoneMap chart hangar tour flight cruise lander avatar dive dissolve follow'
            .split(' ')
            .map(k => [k, null])
    )
};

/** Riparte da una galassia pulita e apre una vista. */
async function vai([scena, campi], n = 2) {
    Object.assign(state, RIPOSO, { back: [] });
    GAIA.atlas.close?.();
    GAIA.route('galaxy');
    Object.assign(state, RIPOSO);
    GAIA.route(scena, campi);
    if (campi.lab) GAIA.computeLab();
    await fotogrammi('…' + scena, n);
}

/* ---------- Le prove ---------- */

const VISTE = [
        ['galaxy', {}],
        ['system', { system: 7 }],
        ['system', { system: 13 }],
        ['orbit', { selected: 7 }],
        ['orbit', { selected: 33 }],
        ['surface', { selected: 7 }],
        ['surface', { selected: 61 }],
        ['catalogue', {}],
        ['briefing', { selected: 25 }],
        ['theory', { reader: 'math-c08', selected: 7, section: 0 }],
        ['pdf', { pdfPage: 245 }],
        ['quiz', { selected: 7 }],
        ['terminale', {}],
        ['paths', {}],
        ['journal', {}],
        ['sources', {}],
        ['research', {}],
        ['ship', {}],
        ['gaia', {}],
        ['outpost', {}],
        ['region', {}],
        ['craft', {}],
        ['mission', { selected: 0 }],
        ['pilot', { selected: 7 }],
        ...'daisyworld transform rectangle radical linear rational reserve'.split(' ').map(lab => ['lab', { lab }])
    ],
    GRANDE = [1600, 1000],
    MEDIO = [1100, 800],
    TELEFONO = [390, 844],
    TASTI = [
        ...'abcdefghijklmnopqrstuvwxyz',
        ...'ArrowUp ArrowDown ArrowLeft ArrowRight Escape Backspace Enter + - = ? / PageUp PageDown Home End Tab Shift'.split(
            ' '
        ),
        ' '
    ],
    /** Le schede delle due viste che ne hanno: il campo dello stato e i suoi valori. */
    SCHEDE = {
        journal: ['journalTab', 'studio taccuino esplorazione risultati notes diario'.split(' ')],
        gaia: ['gaiaTab', 'diagnosi mondi sintesi archivio'.split(' ')]
    },
    nomeVista = (w, [scena, campi]) => `${w}:${scena}${impronta(campi)}`;

/** Ripete una prova su più schermi. */
const suSchermi = (schermi, prova) => async () => {
    for (const [w, h] of schermi) {
        schermo(w, h);
        await prova(w);
    }
};

async function viste(w) {
    for (const vista of VISTE) {
        await vai(vista, 3);
        await registra(nomeVista(w, vista), 2, 900);
    }
    for (const pannello of ['menu', 'settings']) {
        await vai(['galaxy', {}]);
        state[pannello] = true;
        await registra(`${w}:${pannello}`, 2);
    }
    for (const [scena, [campo, valori]] of Object.entries(SCHEDE))
        for (const valore of valori) {
            await vai([scena, {}]);
            state[campo] = valore;
            await registra(`${w}:${scena}-${valore}`, 2);
        }
}

async function pulsanti(w) {
    for (const vista of VISTE) {
        await vai(vista, 3);
        for (const { id } of [...GAIA.buttons]) {
            await vai(vista);
            const b = pulsante(id);
            if (!b || b.disabled || id === 'lingua') continue;
            premi(b);
            await registra(`${nomeVista(w, vista)}#${id}`, 2, 300);
        }
    }
}

const dito = (tipo, x, y, pointerId = 1) =>
    eventi.get('gaia:' + tipo)({ clientX: x, clientY: y, pointerId, pointerType: 'touch', preventDefault: niente });

async function trascina(vista, nome) {
    await vai(vista);
    dito('pointerdown', 800, 500);
    dito('pointermove', 860, 520);
    dito('pointermove', 930, 470);
    await registra(nome + ' trascina');
    dito('pointerdown', 700, 300, 2);
    dito('pointermove', 600, 250, 2);
    await registra(nome + ' pizzica');
    dito('pointerup', 600, 250, 2);
    dito('pointerup', 930, 470);
    await registra(nome + ' lascia');
}

async function tasti(w) {
    for (const vista of VISTE.slice(0, 24)) {
        const nome = nomeVista(w, vista),
            prova = async (key, altro) => {
                await vai(vista);
                registro.scrivi('TASTO', nome, JSON.stringify(key), impronta(altro), tasto(key, altro));
                await registra(`${nome} tasto ${key}${impronta(altro)}`, 2, 300);
            };
        for (const key of TASTI) await prova(key);
        for (const altro of [{ ctrlKey: true }, { repeat: true }])
            for (const key of ['k', 'c', 'Escape', 'm']) await prova(key, altro);
        for (const deltaY of [-300, 120, 700]) {
            await vai(vista);
            eventi.get('gaia:wheel')({ deltaY, deltaMode: 0, preventDefault: niente });
            await registra(`${nome} rotella ${deltaY}`);
        }
        await trascina(vista, nome);
    }
}

async function mappaDellaZona(w) {
    tasto('m');
    await registra(`${w}:mappa`, 60, 30);
    const zone = GAIA.buttons.filter(b => b.id.startsWith('zone-')).map(b => b.id);
    for (const id of zone) {
        if (!state.zoneMap) {
            tasto('m');
            await fotogrammi('…', 3);
        }
        const b = pulsante(id);
        if (!b || b.disabled) continue;
        premi(b);
        await registra(`${w}:mappa#${id}`, 30, 60);
    }
}

async function esplorazione(w) {
    for (const selected of [7, 61]) {
        await vai(['surface', { selected }], 30);
        await fotogrammi('…', 40, 60);
        const entra = GAIA.buttons.find(b => /explore|esplora/.test(b.id));
        if (entra) premi(entra);
        await registra(`${w}:esplora ${selected}`, 20, 40);
        for (const key of ['w', 'a', 'd', 'shift', 's']) {
            tasto(key, { tieni: true });
            await fotogrammi('…', 8, 50);
        }
        lascia(['w', 'a', 'd', 's']);
        await registra(`${w}:cammina ${selected}`, 3, 50);
        for (const key of ['q', 'f', 'r', ' ', 'b', 'm', 'm', 'n', 'h', 'h']) {
            tasto(key);
            await registra(`${w}:esplora ${selected}+${key}`, 6, 120);
        }
        for (let voce = 0; voce < 8; voce++) {
            state.exploreCard = true;
            const avanti = pulsante('explore-next');
            if (avanti && !avanti.disabled) premi(avanti);
            await registra(`${w}:voce ${voce}`, 3, 80);
        }
        await mappaDellaZona(w);
    }
}

async function volo(w) {
    await vai(['orbit', { selected: 7 }], 20);
    GAIA.flyFromOrbit();
    await registra(`${w}:volo`, 260, 50);
    for (const key of ['w', 'a', 'shift', 'arrowup', 'd']) {
        tasto(key, { tieni: true });
        await fotogrammi('…', 25, 60);
    }
    lascia(['w', 'a', 'd', 'shift', 'arrowup']);
    await registra(`${w}:volo dopo i comandi`, 2);
    for (const key of ['f', 'c', 'm']) {
        tasto(key);
        await registra(`${w}:volo+${key}`, 40, 60);
    }
    for (const { id } of GAIA.buttons.filter(b => b.id.startsWith('chart-'))) {
        const b = pulsante(id);
        if (!b || b.disabled) continue;
        premi(b);
        await registra(`${w}:carta#${id}`, 40, 60);
        if (state.chart || !state.flight) continue;
        tasto('m');
        await fotogrammi('…', 5);
    }
    state.chart = null;
    for (const [key, nome] of Object.entries({ l: 'atterra', o: 'torna in orbita' })) {
        tasto(key);
        await registra(`${w}:${nome}`, 200, 60);
    }
}

async function crociera(w) {
    await vai(['system', { system: 7 }], 40);
    GAIA.startCruise();
    await registra(`${w}:crociera`, 20, 50);
    for (const key of ['w', 'a', 'c', 't', 't', 'g', 'c', 'shift', 'd']) {
        tasto(key, { tieni: true });
        await registra(`${w}:crociera+${key}`, 25, 60);
    }
    lascia(['w', 'a', 'd', 'shift']);
    tasto('g');
    await registra(`${w}:arrivo`, 900, 90);
    tasto('p');
    await registra(`${w}:attracco`, 500, 90);
    for (const key of ['i', 'i', 'k', 'n']) {
        tasto(key);
        await registra(`${w}:attracco+${key}`, 60, 80);
    }
    await registra(`${w}:navetta`, 200, 90);
}

const COMANDI = [
    'help',
    'scopes',
    'sim matematica 6',
    'a',
    'skip',
    'b',
    'mappa',
    'vai 4',
    'c',
    'pdf',
    'time',
    'stop',
    ...'review correzione studia padronanza recupero last unita discipline scegli avanzati clear'.split(' '),
    'seed 77 fisica 5',
    'd',
    'back',
    'stop',
    'xyz'
];

async function terminale(w) {
    const riga = elementi['#editor'];
    await vai(['terminale', {}], 6);
    await fotogrammi('…', 10, 200);
    for (const comando of COMANDI) {
        if (state.termScelta) state.termScelta.aperta = false;
        Object.assign(state, { editing: 'terminale', termInput: comando });
        riga.value = comando;
        eventi.get('window:keydown')({ key: 'Enter', target: riga, preventDefault: niente });
        await registra(`${w}:> ${comando}`, 10, 300);
    }
}

const PARTI = {
    viste: suSchermi([GRANDE, MEDIO, TELEFONO], viste),
    terminale: suSchermi([GRANDE, MEDIO, TELEFONO, [844, 390]], terminale),
    pulsanti: suSchermi([GRANDE, TELEFONO], pulsanti),
    tasti: suSchermi([GRANDE], tasti),
    esplorazione: suSchermi([GRANDE, TELEFONO], esplorazione),
    volo: suSchermi([GRANDE, TELEFONO], volo),
    crociera: suSchermi([GRANDE, TELEFONO], crociera)
};

for (const parte of scelta ? scelta.split(',') : Object.keys(PARTI)) await PARTI[parte]();
console.log(registro.righe, 'righe');
process.exit(0);
