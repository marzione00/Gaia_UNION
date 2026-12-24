# Aiuti per scrivere una banca di modelli parametrici (2.2.0): gli stessi campi che
# src/quiz/modelli.js controlla, più la scrittura del file e il conto dei modelli.
import json
import pathlib
import subprocess

RADICE = pathlib.Path(__file__).resolve().parents[2]


def v(name, a, b, step=None):
    d = {'name': name, 'from': a, 'to': b}
    if step:
        d['step'] = step
    return d


def vs(name, values):
    return {'name': name, 'values': list(values)}


def carta(unit):
    """I concetti dichiarati dalla carta dell'unità, nella forma esatta che il registro controlla."""
    testo = (RADICE / 'content/moduli' / unit / 'carta.md').read_text(encoding='utf8')
    for riga in testo.split('\n'):
        if riga.startswith('concetti:'):
            return [c.strip() for c in riga[len('concetti:') :].split(';') if c.strip()]
    raise ValueError(unit + ': la carta non dichiara i concetti')


def cerca(concetti, *pezzi):
    """Il concetto della carta che contiene tutti i pezzi dati, con le virgolette e gli accenti della carta."""
    trovati = [c for c in concetti if all(p.lower() in c.lower() for p in pezzi)]
    # Un concetto scritto per intero vince sui concetti che lo contengono dentro una frase più lunga.
    esatti = [c for c in trovati if c.lower() == ' '.join(pezzi).lower()]
    if esatti:
        return esatti[0]
    if len(trovati) != 1:
        raise ValueError(
            '«%s» trova %d concetti: %s' % (' '.join(pezzi), len(trovati), ', '.join(trovati) or 'nessuno')
        )
    return trovati[0]


def pianeta(unit):
    """La posizione dell'unità nel catalogo, la stessa che il sito usa per il suo pianeta."""
    moduli = json.loads((RADICE / 'content/catalogue.json').read_text())['modules']
    return next(m['planetIndex'] for m in moduli if m['id'] == unit)


class Banca:
    def __init__(self, unit, planet, discipline, livello, title):
        # 2.4.0: il numero passato a mano non conta più, perché diverse banche lo portavano sbagliato; il pianeta
        # è quello del catalogo.
        planet = pianeta(unit)
        self.dati = {
            'schemaVersion': 1,
            'unit': unit,
            'planet': planet,
            'discipline': discipline,
            'livello': livello,
            'title': title,
            'nota': 'Ogni modello dichiara i parametri, i vincoli che tengono i numeri puliti, la formula della risposta, '
            'una verifica indipendente e la formula di ciascun distrattore. Un seme estrae un quesito concreto.',
            'templates': [],
        }

    def modello(
        self,
        id,
        topic,
        concepts,
        difficulty,
        seconds,
        vars,
        guards,
        answer,
        check,
        prompt,
        explanation,
        format=None,
        distractors=None,
        choices=None,
        avanzato=False,
        figura=None,
    ):
        # Il testo del quesito e la spiegazione sono facili da scambiare, e lo scambio passerebbe inosservato:
        # la risposta finirebbe dentro la domanda. Qui il controllo ferma la generazione.
        if '{{risposta}}' in prompt:
            raise ValueError(f'{id}: la risposta compare nel testo del quesito; prompt e spiegazione sono scambiati')
        if explanation.rstrip().endswith('?') and not prompt.rstrip().endswith('?'):
            raise ValueError(f'{id}: la spiegazione è una domanda; prompt e spiegazione sono scambiati')
        t = {
            'id': id,
            'topic': topic,
            'concepts': list(concepts),
            'difficulty': difficulty,
            'seconds': seconds,
            'vars': vars,
            'guards': guards,
            'answer': answer,
            'check': check,
            'prompt': prompt,
            'explanation': explanation,
        }
        # Un argomento che il liceo non affronta resta fuori dalle prove di base, anche dentro un'unità di base.
        if avanzato:
            t['avanzato'] = True
        if figura:
            t['figura'] = figura
        if choices is not None:
            t['choices'] = [
                {'text': c[0], 'correct': True} if c[1] is None else {'text': c[0], 'why': c[1]} for c in choices
            ]
        else:
            t['format'] = format
            t['distractors'] = [{'value': d[0], 'why': d[1]} for d in distractors]
        self.dati['templates'].append(t)

    def scrivi(self):
        # 2.7.0: i modelli di tools/quiz/aggiunte/ tornano nella banca a ogni riscrittura.
        from aggiunte import applica

        applica(self)
        p = RADICE / 'content/quiz-modelli' / (self.dati['unit'] + '.json')
        p.write_text(json.dumps(self.dati, ensure_ascii=False, indent=1) + '\n')
        return p


def controlla(unit):
    """Riserva, segni accostati, coefficienti unitari e stile di una banca appena scritta."""
    codice = (
        """
const fs = require('fs');
Promise.all([import('./src/quiz/modelli.js'), import('./src/quiz/testo.js')]).then(([M, X]) => {
    const b = JSON.parse(fs.readFileSync('content/quiz-modelli/%s.json', 'utf8'));
    const unit = /(?:^|[^0-9A-Za-zà-ù.,])1(?=[a-z][^a-z])/u;
    let guai = 0;
    for (const t of b.templates) {
        const r = M.reserveOf(t);
        if (r.valid < 20) { console.log('RISERVA', t.id, r.valid); guai++; }
        for (let seme = 1; seme <= 25; seme++) {
            let q; try { q = M.drawQuestion(t, seme); } catch (e) { console.log('ESTRAZIONE', t.id, String(e.message).slice(0, 80)); guai++; break; }
            if (!q) continue;
            for (const s of [q.prompt, q.explanation, ...q.options.map(o => o.text)]) {
                const p = X.plain(s);
                if (/\\+-|--|\\+\\+/.test(p)) { console.log('SEGNI', t.id, p.slice(0, 70)); guai++; }
                const m = p.match(unit);
                if (m) { console.log('UNITARIO', t.id, p.slice(Math.max(0, m.index - 10), m.index + 24)); guai++; }
                if (p.includes('\\\\')) { console.log('COMANDO', t.id, p.slice(0, 70)); guai++; }
            }
        }
    }
    console.log(guai ? 'guai: ' + guai : 'banca pulita');
});
"""
        % unit
    )
    r = subprocess.run(['node', '-e', codice], cwd=RADICE, capture_output=True, text=True)
    righe = [l for l in (r.stdout + r.stderr).split('\n') if l.strip()]
    visti = set()
    for l in righe[:40]:
        if l in visti:
            continue
        visti.add(l)
        print(l)
    return 'banca pulita' in r.stdout
