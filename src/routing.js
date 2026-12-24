/** From the address in the browser to a view of the site, and back to a safe view when the address is wrong. */
import { systemForPlanet, indicesForSystem, SYSTEM_COUNT } from './scene/systems.js';
import { DOCUMENTS, docKey, docOf } from './documents.js';
import { leggiIndirizzo } from './frontiera/ammasso.js';
/** Resolve current and previous-edition deep links without trusting URL numbers. */
export function resolveRoute(hash, modules, lessonIds) {
    const [path = '', query = ''] = String(hash).replace(/^#\/?/, '').split('?');
    const parts = path.split('/');
    const q = new URLSearchParams(query);
    const aliases = {
        study: 'theory',
        planet: 'orbit',
        archive: 'catalogue',
        notebook: 'journal',
        nave: 'ship',
        nucleo: 'gaia',
        avamposto: 'outpost',
        regione: 'region',
        modelli: 'craft'
    };
    const allowed = [
        'galaxy',
        'system',
        'orbit',
        'surface',
        'research',
        'catalogue',
        'briefing',
        'theory',
        'pdf',
        'lab',
        'quiz',
        'journal',
        'sources',
        'terminale',
        'mission',
        'pilot',
        'paths',
        'libro',
        'moduli',
        'frontiera',
        'ship',
        'gaia',
        'outpost',
        'region',
        'craft'
    ];
    const name = aliases[parts[0]] || parts[0];
    let scene = allowed.includes(name) ? name : 'galaxy';
    const moduleId = q.get('unit') || (['study', 'planet', 'briefing'].includes(parts[0]) ? parts[1] : null);
    let selected = Math.max(
        0,
        modules.findIndex(m => m.id === (moduleId || 'math-c08'))
    );
    if (scene === 'pilot')
        selected = Math.max(
            0,
            modules.findIndex(m => m.id === 'math-c08')
        );
    const unit = modules[selected];
    let reader = q.get('reader') || (parts[0] === 'study' ? parts[1] : null) || unit.id;
    const labs = ['daisyworld', 'transform', 'rectangle', 'radical', 'linear', 'reserve', 'rational'];
    const oldLabs = {
        'function-transform': 'transform',
        'rectangle-area': 'rectangle',
        'radical-domain': 'radical',
        'linear-system': 'linear',
        'exponential-reserve': 'reserve',
        'rational-signs': 'rational'
    };
    const candidate = q.get('model') || oldLabs[parts[1]];
    const lab = labs.includes(candidate) ? candidate : 'daisyworld';
    const integer = (key, fallback, min, max) => {
        const n = Number(q.get(key));
        return q.has(key) && Number.isFinite(n) ? Math.max(min, Math.min(max, Math.floor(n))) : fallback;
    };
    let pdfDoc = docKey(q.get('doc')),
        pdfPage = integer('page', DOCUMENTS[pdfDoc].defaultPage, 1, DOCUMENTS[pdfDoc].pages),
        courseStage = null;
    if (scene === 'quiz' && unit.id !== 'math-c08' && unit.curriculum) {
        scene = 'mission';
        courseStage = 4;
    }
    if (scene === 'theory' && !lessonIds.includes(reader)) {
        const target = modules.find(m => m.id === reader) || unit;
        // The mathematics chapters open their handout; physics units keep their guided course,
        // and reach the physics handout from the course or the briefing.
        if (target.source && docOf(target.source) === 'mat') {
            scene = 'pdf';
            pdfDoc = docOf(target.source);
            pdfPage = target.source.pdfPages[0];
        } else {
            scene = target.curriculum ? 'mission' : 'briefing';
            if (scene === 'mission') courseStage = 1;
        }
        reader = 'math-c08';
    }
    let system = systemForPlanet(selected);
    // The 3D catalogue of stations and ships (1.51.0) opens on one model, named by its identifier; since 1.69.0
    // also the models of the living worlds: species, buildings and natives of a planet, colonists and rovers.
    const craftModel =
        scene === 'craft' &&
        (/^s\d{2}-\d{1,3}$/.test(q.get('model') || '') ||
            /^(m\d{1,3}-(s\d{1,2}|[cv]-[a-z]{2,12}|n)|colono-(tuta|maschera|leggero)-(adulto|zaino|bambino)-[0-3]|rover-(sigillato|simbiotico|adattato))$/.test(
                q.get('model') || ''
            ))
            ? q.get('model')
            : null;
    if (scene === 'system' && q.has('system')) {
        system = integer('system', system, 0, SYSTEM_COUNT - 1);
        if (systemForPlanet(selected) !== system) selected = indicesForSystem(system)[0];
    }
    // A shared simulation (2.1.0): scope, seed and number of questions, so the same prova can be opened by anybody.
    // 2.3.0: l'ambito può essere un elenco di unità separate da virgole, fino a una sessantina di codici.
    const ambito =
        scene === 'terminale' &&
        /^[A-Za-z][A-Za-z0-9-]{1,30}(,[A-Za-z][A-Za-z0-9-]{1,30}){0,59}$/.test(q.get('ambito') || '')
            ? q.get('ambito')
            : null;
    const seme = ambito ? integer('seme', null, 0, 999999) : null;
    const quesiti = ambito ? integer('quesiti', null, 1, 200) : null;
    const avanzati = ambito ? q.get('avanzati') === '1' : false;
    // An open teaching module (1.106.0): its key in the address, so that it can be saved, shared and reloaded.
    const modulo = /^[a-z]+-[a-z0-9]{1,4}\/m\d{2}$/.test(q.get('modulo') || '') ? q.get('modulo') : null;
    // The frontier (3.2.0): a laboratory, or a lesson with its section.
    const frontiera = scene === 'frontiera' ? leggiIndirizzo(q) : null;
    return {
        frontiera,
        modulo,
        ambito,
        seme,
        quesiti,
        avanzati,
        scene,
        selected,
        system,
        reader,
        section: integer('section', 0, 0, 100),
        pdfDoc,
        pdfPage,
        lab,
        courseStage,
        explore: scene === 'surface' && q.get('mode') === 'esplora',
        bookSection: scene === 'libro' && /^[\w-]{1,80}$/.test(q.get('sezione') || '') ? q.get('sezione') : null,
        craftModel
    };
}
