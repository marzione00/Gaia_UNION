/** The keys of the keyboard (1.104.0), in one table: for each place of the site the commands that a key runs, with
 * the button that does the same, so that the buttons show their key and the guide of the keys (H) lists them.
 * The handler of the keys in src/app.js follows this table; tests/app/tasti.test.mjs checks that the two agree. */

/** How a key is written on a keycap and in the guide. */
export const KEY_NAMES = Object.freeze({ '⇧': 'Maiusc', '↵': 'Invio', '⌫': 'Backspace', Spazio: 'Spazio', Esc: 'Esc' });

/** The places of the site that have keys of their own, with the title of their part of the guide. */
export const KEY_PLACES = Object.freeze({
    galassia: 'Mappa della galassia',
    sistema: 'Vista del sistema',
    orbita: 'Orbita del pianeta',
    superficie: 'Stazione sulla superficie',
    piedi: 'Esplorazione a piedi',
    rover: 'Alla guida del rover',
    mappa: 'Mappa della zona',
    volo: 'Volo della nave',
    carta: 'Carta del pianeta',
    incrociatore: 'Comando dell’incrociatore',
    attracco: 'Attracco a una stazione',
    porto: 'Attracco a un porto polare',
    shuttle: 'Volo dello shuttle',
    frontiera: 'Ammasso e galassie della frontiera',
    pagina: 'Pagine di testo',
    terminale: 'Console delle simulazioni'
});

/** Each entry: the keys, what they do, and the id of the button that does the same (null when there is none). */
export const KEYS = Object.freeze({
    galassia: [
        [['←', '→', '↑', '↓'], 'ruotano la vista', null],
        [['+', '−'], 'avvicinano e allontanano la vista', null],
        [['↵'], 'entra nel sistema scelto', null],
        [['Home'], 'riporta la vista all’inizio', null],
        [['Spazio'], 'mette in pausa il moto e lo riprende', null]
    ],
    sistema: [
        [['↵'], 'va nell’orbita del pianeta scelto', 'orbit-unit'],
        [['C'], 'prende il comando dell’incrociatore', 'cruise'],
        [['←', '→', '↑', '↓'], 'ruotano la vista', null],
        [['+'], 'avvicina la vista', 'system-zoom-in'],
        [['−'], 'allontana la vista', 'system-zoom-out'],
        [['Spazio'], 'mette in pausa il moto e lo riprende', null],
        [['Esc'], 'torna alla mappa', 'back-galaxy']
    ],
    orbita: [
        [['↵'], 'scende in superficie', 'surface'],
        [['V'], 'pilota la nave sopra il pianeta', 'fly'],
        [['N'], 'sceglie la nave nell’hangar', 'hangar'],
        [['C'], 'torna all’incrociatore, quando è vicino', 'mothership'],
        [['←', '→', '↑', '↓'], 'ruotano la vista', null],
        [['Spazio'], 'mette in pausa il moto e lo riprende', null],
        [['Esc'], 'torna al sistema', 'back-system']
    ],
    superficie: [
        [['↵', 'E'], 'esplora il pianeta a piedi', 'explore-start'],
        [['M'], 'apre la mappa della zona', 'zone-map'],
        [['Esc'], 'torna all’orbita', 'back-planet']
    ],
    piedi: [
        [['W', 'A', 'S', 'D'], 'camminano, anche con le frecce', null],
        [['⇧'], 'tenuto, fa correre', null],
        [['Spazio'], 'salta; tenuto, accende lo zaino', 'explore-jump'],
        [['R'], 'sale sul rover', 'explore-rover'],
        [['F'], 'scanner: registra la specie o il luogo più vicino', 'explore-scan'],
        [['Q'], 'impulso dello scanner', 'explore-pulse'],
        [['B'], 'viaggio rapido alla base', 'explore-base'],
        [['N'], 'torna alla nave o decolla', 'explore-ship'],
        [['V'], 'pilota la nave sopra il pianeta', 'explore-fly'],
        [['M'], 'mappa della zona', 'zone-map'],
        [['Esc'], 'torna alle stazioni', 'explore-stop']
    ],
    rover: [
        [['W', 'A', 'S', 'D'], 'guidano il rover, anche con le frecce', null],
        [['R'], 'scende dal rover', 'explore-rover'],
        [['F'], 'scanner', 'explore-scan'],
        [['Q'], 'impulso dello scanner', 'explore-pulse'],
        [['B'], 'viaggio rapido alla base', 'explore-base'],
        [['N'], 'torna alla nave o decolla', 'explore-ship'],
        [['V'], 'pilota la nave sopra il pianeta', 'explore-fly'],
        [['M'], 'mappa della zona', 'zone-map'],
        [['Esc'], 'torna alle stazioni', 'explore-stop']
    ],
    mappa: [
        [['M'], 'chiude la mappa', 'zone-map'],
        [['Esc'], 'chiude la mappa', null]
    ],
    volo: [
        [['A', 'D'], 'virano, anche con le frecce ← →', null],
        [['↑', '↓'], 'salgono e scendono', null],
        [['W'], 'aumenta il motore', 'fly-fast'],
        [['S'], 'riduce il motore', 'fly-slow'],
        [['⇧'], 'tenuto, afterburner', 'fly-boost'],
        [['Spazio'], 'tenuto, frena', 'fly-brake'],
        [['L'], 'atterra davanti alla nave', 'fly-land'],
        [['O'], 'sale in orbita; da lì C torna all’incrociatore', 'fly-orbit'],
        [['F'], 'scanner di bordo', 'fly-scan'],
        [['M'], 'carta del pianeta', 'fly-chart'],
        [['C'], 'camera vicina o lontana', 'fly-camera'],
        [['Esc'], 'lascia il volo e sale in orbita', null]
    ],
    carta: [
        [['M'], 'chiude la carta', 'fly-chart'],
        [['Esc'], 'chiude la carta', null]
    ],
    incrociatore: [
        [['A', 'D'], 'virano, anche con le frecce ← →', null],
        [['↑', '↓'], 'salgono e scendono', null],
        [['W'], 'aumenta il motore', 'cruise-fast'],
        [['S'], 'riduce il motore', 'cruise-slow'],
        [['⇧'], 'tenuto, afterburner', 'fly-boost'],
        [['Spazio'], 'tenuto, frena', 'fly-brake'],
        [['C'], 'accende o spegne il cruise', 'cruise-drive'],
        [['T'], 'sceglie il target seguente', 'cruise-target'],
        [['G'], 'autopilot verso il target', 'cruise-auto'],
        [['P'], 'attracca alla stazione o al porto vicino', 'cruise-dock'],
        [['O'], 'entra nell’orbita del pianeta vicino', 'cruise-orbit'],
        [['Esc'], 'lascia il comando', 'cruise-exit']
    ],
    attracco: [
        [['I'], 'scheda della stazione', 'dock-info'],
        [['Esc'], 'sgancia e riparte', 'dock-leave']
    ],
    porto: [
        [['N'], 'lancia lo shuttle verso il pianeta', 'dock-shuttle'],
        [['K'], 'sceglie la nave seguente per lo shuttle', 'dock-ship'],
        [['I'], 'scheda del porto', 'dock-info'],
        [['Esc'], 'sgancia e riparte', 'dock-leave']
    ],
    shuttle: [[['Esc'], 'aspetta: lo shuttle vola da solo', null]],
    frontiera: [
        [['←', '→', '↑', '↓'], 'ruotano la vista', null],
        [['+', '−'], 'avvicinano e allontanano la vista', null],
        [['Home'], 'riporta la vista all’inizio', null],
        [['Esc'], 'risale: stazione, galassia, ammasso, sito', null]
    ],
    pagina: [
        [['↑', '↓'], 'scorrono la pagina', null],
        [['PagSu', 'PagGiù'], 'scorrono di una schermata', null],
        [['Esc'], 'torna alla vista da cui è stata aperta la pagina', 'back-page']
    ],
    // The console of the simulations (2.1.0): everything is typed, so here the keys are letters and words.
    terminale: [
        [['A', 'B', 'C', 'D', 'E'], 'registrano la risposta e passano al quesito seguente', null],
        [['↵'], 'esegue il comando scritto', null],
        [['↑', '↓'], 'scorrono il registro della console', null],
        [['PagSu', 'PagGiù'], 'scorrono il registro di una schermata', null],
        // 2.5.0: i due capi del registro, che tiene tutta la sessione.
        [['Inizio', 'Fine'], 'vanno alla prima e all’ultima riga, a comando vuoto', null],
        [['Esc'], 'lascia la console e torna indietro', null]
    ]
});

/** The keys valid everywhere, listed at the end of every part of the guide. */
export const GLOBAL_KEYS = Object.freeze([
    [['H'], 'apre e chiude questa guida dei tasti', 'key-guide'],
    [['/'], 'cerca in tutto il sito, anche Ctrl+K', null],
    [['⌫'], 'torna indietro di un livello, come Esc', null]
]);

/** The key shown on a button in a place: the first key of the entry of that place, or of the global ones, that names
 * the button; '' when none does. The same button can have a key in one place and none in another: «Torna al
 * pianeta» answers Esc at the station, and on foot Esc goes back to the stations. */
export function buttonKey(place, id) {
    const hit = (KEYS[place] || []).find(e => e[2] === id) || GLOBAL_KEYS.find(e => e[2] === id);
    return hit ? hit[0][0] : '';
}

/** Where the keyboard is now, from the state of the app. */
export function keyPlace(S) {
    if (S.scene === 'galaxy') return 'galassia';
    if (S.scene === 'system') {
        const C = S.cruise;
        if (!C) return 'sistema';
        if (C.shuttle) return 'shuttle';
        if (C.dock) return C.dock.port != null ? 'porto' : 'attracco';
        return 'incrociatore';
    }
    if (S.scene === 'terminale') return 'terminale';
    if (S.scene === 'frontiera' && !S.frontiera?.lezione && !S.frontiera?.lab && !S.frontiera?.vista)
        return 'frontiera';
    if (S.scene === 'orbit') return 'orbita';
    if (S.scene === 'surface') {
        if (S.flight) return S.chart ? 'carta' : 'volo';
        if (S.explore && S.avatar) return S.zoneMap ? 'mappa' : S.avatar.mode === 'rover' ? 'rover' : 'piedi';
        return S.zoneMap ? 'mappa' : 'superficie';
    }
    return 'pagina';
}

/** The lines of the guide for a place: the keys, written as on the keyboard, and what they do; the keys of the
 * place first, then the ones valid everywhere. */
export function keyGuideLines(place) {
    const line = ([keys, what]) => [keys.map(k => KEY_NAMES[k] || k), what];
    return {
        title: KEY_PLACES[place] || KEY_PLACES.pagina,
        own: (KEYS[place] || KEYS.pagina).map(line),
        all: GLOBAL_KEYS.map(line)
    };
}

/** The name of a pressed key in the table: letters in capitals, Invio, Spazio, Esc and the signs. */
export function keyName(e) {
    const k = e.key;
    if (k === 'Enter') return '↵';
    if (k === 'Escape') return 'Esc';
    if (k === ' ') return 'Spazio';
    if (k === '-') return '−';
    return k.length === 1 ? k.toUpperCase() : null;
}
