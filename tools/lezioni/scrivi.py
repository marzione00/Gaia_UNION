"""Scrive le lezioni della frontiera nelle due lingue a partire dai sorgenti di sources/frontiera/lezioni/.

    python3 tools/lezioni/scrivi.py ortogonalita          le lezioni il cui nome comincia così
    python3 tools/lezioni/scrivi.py --tutte               tutte
    python3 tools/lezioni/scrivi.py --controlla           dice quali lezioni pubblicate differiscono dal sorgente
    python3 tools/lezioni/scrivi.py --uscite sistemi-lineari-3      esegue i programmi e scrive ciò che stampano

Dopo la scrittura aggiorna il registro content/frontiera/index.json e i titoli inglesi, e dice per ogni lezione quante
parole contiene. Il formato dei sorgenti è in bilingue.py, la guida in LEGGIMI.md."""

import argparse
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

from bilingue import componi, lato
from figure import FIGURE

RADICE = Path(__file__).resolve().parents[2]
SORGENTI = RADICE / 'sources/frontiera/lezioni'
LEZIONI = {'it': RADICE / 'content/frontiera/lezioni', 'en': RADICE / 'lingue/en/contenuti/frontiera/lezioni'}
REGISTRO = RADICE / 'content/frontiera/index.json'
TITOLI_INGLESI = RADICE / 'lingue/en/contenuti/frontiera/frontiera.json'

# Il minimo di una lezione: parole di testo, e parole più formule dentro le righe (docs/didattica/FRONTIERA.md).
PAROLE, PAROLE_E_FORMULE = 1450, 1800


def leggi(percorso):
    """Il testo di un file; vuoto se il file ancora manca."""
    return percorso.read_text(encoding='utf8') if percorso.exists() else ''


def con_figure(testo, inglese):
    def disegna(m):
        return json.dumps(FIGURE[m.group(1)](inglese), ensure_ascii=False, separators=(',', ':'))

    return re.sub(r'\{\{fig:(\w+)\}\}', disegna, testo)


def versioni(sorgente):
    """Le due lezioni di un sorgente, complete di figure, e gli avvisi del lettore."""
    italiano, inglese, avvisi = componi(sorgente.stem, leggi(sorgente))
    return {'it': con_figure(italiano, False), 'en': con_figure(inglese, True)}, avvisi


def parole(nome):
    """Parole di testo e formule in riga, contate come le conta il sito."""
    programma = (
        "import{readFileSync as r}from'node:fs';import{leggiLezione as l}from'./src/frontiera/lezione.js';"
        "const s=r(process.argv[1],'utf8');console.log(l(s).words,(s.match(/\\$[^$\\n]+\\$/g)||[]).length)"
    )
    comando = ['node', '--input-type=module', '-e', programma, str(LEZIONI['it'] / f'{nome}.md')]
    return map(int, subprocess.run(comando, cwd=RADICE, check=True, capture_output=True, text=True).stdout.split())


def titolo(nome, lingua):
    testo = leggi(LEZIONI[lingua] / f'{nome}.md')
    return re.search(r'^titolo: (.+)$', testo, re.M).group(1).replace("'", '’')


def aggiorna_registro():
    """Il registro elenca, stazione per stazione, le lezioni che esistono; i titoli inglesi stanno nel dizionario."""
    registro, inglesi, stazioni = leggi(REGISTRO), json.loads(leggi(TITOLI_INGLESI)), {}
    for f in sorted(LEZIONI['it'].glob('*.md')):
        stazione, passo = f.stem.rsplit('-', 1)
        voce = {
            'id': f.stem,
            'passo': int(passo),
            'titolo': titolo(f.stem, 'it'),
            'file': f'content/frontiera/lezioni/{f.name}',
        }
        stazioni.setdefault(stazione, []).append(voce)
        inglesi[voce['titolo']] = titolo(f.stem, 'en')
    for stazione, voci in stazioni.items():
        trovata = re.search(r'(\{"id":"%s","titolo":"[^"]*","lezioni":)\[.*?\]\}' % stazione, registro)
        if not trovata:
            sys.exit(f'Il registro non ha la stazione {stazione}')
        elenco = json.dumps(voci, ensure_ascii=False, separators=(',', ':'))
        registro = registro.replace(trovata.group(0), trovata.group(1) + elenco + '}')
    json.loads(registro)
    REGISTRO.write_text(registro, encoding='utf8')
    TITOLI_INGLESI.write_text(json.dumps(inglesi, ensure_ascii=False, indent=1) + '\n', encoding='utf8')


def scrivi(sorgente):
    testi, avvisi = versioni(sorgente)
    for lingua, testo in testi.items():
        (LEZIONI[lingua] / f'{sorgente.stem}.md').write_text(testo, encoding='utf8')
    testo, formule = parole(sorgente.stem)
    corta = testo < PAROLE or testo + formule < PAROLE_E_FORMULE
    print(f'{sorgente.stem}: {testo} parole, {testo + formule} con le formule' + (', troppo corta' if corta else ''))
    for avviso in avvisi:
        print('  ' + avviso)
    return not avvisi


def controlla(sorgente):
    testi, avvisi = versioni(sorgente)
    diverse = [lingua for lingua, testo in testi.items() if leggi(LEZIONI[lingua] / f'{sorgente.stem}.md') != testo]
    if diverse or avvisi:
        print(f'{sorgente.stem}: diversa in {" e ".join(diverse) or "nessuna lingua"}', *avvisi, sep='\n  ')
    return not diverse and not avvisi


PROGRAMMA = re.compile(
    r'(```(python|qiskit|qsharp|cpp|asm|sql) [^\n]*\n)((?:(?!```).)*?)>>> uscita\n(?:(?!```).)*?```', re.S
)


def compila(programma):
    """Compila un programma in C++ e restituisce ciò che stampa."""
    with tempfile.TemporaryDirectory() as d:
        file = Path(d) / 'p.cpp'
        file.write_text(programma, encoding='utf8')
        comandi = [['g++', '-std=c++17', '-Wall', '-Wextra', '-o', str(file.with_suffix('')), str(file)]]
        comandi.append([str(file.with_suffix(''))])
        for comando in comandi:
            esito = subprocess.run(comando, capture_output=True, text=True)
            if esito.returncode or esito.stderr:
                sys.exit(esito.stderr)
        return esito.stdout


def stampe(lingua, programmi):
    """Ciò che stampano i programmi di una lezione in un linguaggio; quelli in SQL lavorano sulla stessa base."""
    if lingua in ('python', 'qiskit'):
        comandi = [([sys.executable, '-c', p], None) for p in programmi]
    elif lingua == 'cpp':
        return [compila(p) for p in programmi]
    else:
        qui = Path(__file__).parent
        comando = {
            'asm': ['node', str(qui / 'esegui_asm.mjs')],
            'sql': [sys.executable, str(qui / 'esegui_sql.py')],
            'qsharp': [sys.executable, str(qui / 'esegui_qsharp.py')],
        }[lingua]
        comandi = [(comando, json.dumps(programmi))]
    fuori = []
    for comando, entra in comandi:
        esito = subprocess.run(comando, input=entra, capture_output=True, text=True)
        if esito.returncode:
            sys.exit(esito.stderr)
        fuori += [esito.stdout] if lingua in ('python', 'qiskit') else json.loads(esito.stdout)
    return fuori


def uscite(sorgente):
    """Mette dopo «>>> uscita» ciò che ogni programma stampa davvero, nelle due lingue."""
    testo = leggi(sorgente)
    trovati = [m.groups() for m in PROGRAMMA.finditer(testo)]
    pronte = {}
    for linguaggio in {g[1] for g in trovati}:
        miei = [k for k, g in enumerate(trovati) if g[1] == linguaggio]
        per_lingua = [stampe(linguaggio, [lato(trovati[k][2], lingua) for k in miei]) for lingua in (0, 1)]
        for k, a, b in zip(miei, *per_lingua, strict=True):
            righe = zip(a.rstrip().split('\n'), b.rstrip().split('\n'), strict=True)
            pronte[k] = '\n'.join(x if x == y else f'⟦{x}¦{y}⟧' for x, y in righe)
    ordine = iter(range(len(trovati)))
    nuovo = PROGRAMMA.sub(lambda m: f'{m[1]}{m[3]}>>> uscita\n{pronte[next(ordine)]}\n```', testo)
    if nuovo != testo:
        sorgente.write_text(nuovo, encoding='utf8')
        print(f'{sorgente.stem}: uscite aggiornate')
    return True


def main():
    opzioni = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    opzioni.add_argument('nomi', nargs='*', help='inizio del nome delle lezioni')
    opzioni.add_argument('--tutte', action='store_true')
    opzioni.add_argument('--controlla', action='store_true')
    opzioni.add_argument('--uscite', action='store_true')
    scelte = opzioni.parse_args()
    if not (scelte.nomi or scelte.tutte or scelte.controlla):
        opzioni.error('indica il nome di una lezione, --tutte oppure --controlla')
    scelti = [f for f in sorted(SORGENTI.glob('*.txt')) if f.stem.startswith(tuple(scelte.nomi or ['']))]
    azione = controlla if scelte.controlla else uscite if scelte.uscite else scrivi
    esiti = [azione(f) for f in scelti]
    if azione is scrivi:
        aggiorna_registro()
    if scelte.controlla:
        print(f'{sum(esiti)} lezioni su {len(esiti)} uguali al loro sorgente')
    sys.exit(0 if all(esiti) else 1)


if __name__ == '__main__':
    main()
