"""Il sorgente di una lezione della frontiera: italiano e inglese affiancati, in un file di testo solo.

In testa le voci `titolo`, `sottotitolo`, `applica`, `approfondisci`, con le due lingue divise da « ¦ »; la galassia si
ricava dal registro. Poi una riga vuota e il testo:

    # problema                       una sezione, con il suo nome interno
    Un paragrafo italiano.
    @ An English paragraph.          la riga inglese segue sempre quella italiana
    = $x=1$, ⟦quindi¦so⟧ $x>0$       una riga uguale nelle due lingue, con le parole diverse fra parentesi
    ::: idea Titolo ¦ Title          un blocco, chiuso da «:::»
    ```python Titolo ¦ Title         un programma, con le parole diverse scritte ⟦it¦en⟧
    {{fig:nome}}                     una figura di figure/

Formule, tabelle di soli numeri, righe JSON e separatori valgono per entrambe le lingue, con ⟦it¦en⟧ dove cambia una
parola; in inglese la virgola decimale delle formule diventa un punto. Il dialetto dei blocchi è descritto in docs/didattica/FRONTIERA.md."""

import json
import re
from functools import cache
from pathlib import Path

SEZIONI = {
    'problema': ('Il problema', 'The problem'),
    'idea': ("L'idea in parole", 'The idea in words'),
    'esperimento': ("L'esperimento guidato", 'The guided experiment'),
    'formalismo': ('Il formalismo', 'The formalism'),
    'dimostrazione': ('Le dimostrazioni', 'The proofs'),
    'esempi': ('Esempi svolti', 'Worked examples'),
    'errori': ('Gli errori tipici', 'Common mistakes'),
    'esercizi': ('Esercizi', 'Exercises'),
    'domande': ('Hai capito?', 'Did you get it?'),
    'sintesi': ('Sintesi e legami', 'Summary and links'),
}
# Ciò che si legge sopra il titolo di una lezione, secondo la galassia della sua stazione.
VOLUMI = {
    'matematica': ('Numerantia, galassia della matematica', 'Numerantia, galaxy of mathematics'),
    'informatica': ("Logimachina, galassia dell'informatica", 'Logimachina, galaxy of computer science'),
    'dati': ("Cogitastra, galassia dei dati e dell'IA", 'Cogitastra, galaxy of data and AI'),
    'quantum': ('Quantumbra, galassia del quantum', 'Quantumbra, galaxy of quantum'),
    'cybersecurity': ('Vallarcana, galassia della cybersecurity', 'Vallarcana, galaxy of cybersecurity'),
}
REGISTRO = Path(__file__).resolve().parents[2] / 'content/frontiera/index.json'
DIVISA = re.compile(r'⟦([^¦⟧]*)¦([^⟧]*)⟧')

TIPI = [
    ('apre', re.compile(r'::: ')),
    ('chiude', re.compile(r':::\s*$')),
    ('separa', re.compile(r'---\s*$')),
    ('esito', re.compile(r'>>>')),
    ('elenco', re.compile(r'- |\d+\. ')),
    ('tabella', re.compile(r'\|')),
    ('alternativa', re.compile(r'\((x| )\) ')),
    ('simbolo', re.compile(r'\[\w+\] ')),
    ('json', re.compile(r'\{')),
    ('formula', re.compile(r'\$\$.*\$\$\s*$')),
    ('sezione', re.compile(r'# ')),
]


def tipo(riga):
    return next((nome for nome, forma in TIPI if forma.match(riga)), 'paragrafo')


def lato(riga, lingua):
    """La riga in una lingua sola: 0 italiano, 1 inglese."""
    return DIVISA.sub(lambda m: m.group(lingua + 1), riga)


def punto(testo):
    return testo.replace('{,}', '.')


@cache
def galassie():
    """La galassia di ogni stazione."""
    registro = json.loads(REGISTRO.read_text(encoding='utf8'))
    return {x['id']: g['id'] for g in registro['galassie'] for s in g['settori'] for x in s['stazioni']}


def due(testo):
    """Le due versioni di un titolo «it ¦ en»; se la seconda manca vale la prima."""
    a, _, b = testo.partition(' ¦ ')
    return a, b or a


def senza_parole(riga):
    """Una riga di tabella che contiene soltanto numeri, formule e trattini."""
    return re.match(r'^[|\-: ]+$', riga) or not re.search(r'[A-Za-zÀ-ÿ]{2}', re.sub(r'\$[^$]*\$', '', riga))


def versione_inglese(t, italiana, inglese):
    """La riga inglese con il segno iniziale di quella italiana, quando il sorgente lo lascia sottinteso."""
    if t == 'elenco' and not re.match(r'- |\d+\. ', inglese):
        return re.match(r'- |\d+\. ', italiana).group(0) + inglese
    if t == 'alternativa' and not re.match(r'\((x| )\) ', inglese):
        return italiana[:4] + inglese
    if t == 'simbolo' and not inglese.startswith('['):
        return punto(lato(re.match(r'\[\w+\] .+? : ', italiana).group(0), 1)) + inglese
    return inglese


def intestazione(nome, voci):
    testate = []
    for lingua in (0, 1):
        righe = [
            f'unit: {nome}',
            f'titolo: {due(voci["titolo"])[lingua]}',
            f'sottotitolo: {due(voci["sottotitolo"])[lingua]}',
            f'volume: {VOLUMI[galassie()[nome.rsplit("-", 1)[0]]][lingua]}',
            f'applica: {voci.get("applica", "formalismo esempi esercizi")}',
        ]
        if 'approfondisci' in voci:
            righe.append(f'approfondisci: {voci["approfondisci"]}')
        testate.append('---\n' + '\n'.join(righe) + '\n---')
    return testate


def programma(righe, i):
    """Un programma fra tre apici inversi: restituisce le due versioni e la riga che lo segue."""
    lingua, _, titolo = righe[i][3:].partition(' ')
    a, b = due(titolo)
    fine = next(k for k in range(i + 1, len(righe)) if righe[k].startswith('```'))
    corpo = righe[i + 1 : fine]
    return (
        '\n'.join([f'```{lingua} {a}', *(lato(r, 0) for r in corpo), '```']),
        '\n'.join([f'```{lingua} {b}', *(lato(r, 1) for r in corpo), '```']),
        fine + 1,
    )


def apertura(riga, numero, avvisi):
    nome, titolo, livello = re.match(r'^::: (\w+)(?: (.*?))?( \[\w+\])?$', riga).groups()
    if titolo and ' ¦ ' not in titolo and nome != 'laboratorio':
        avvisi.append(f'riga {numero}: titolo senza inglese: {riga[:70]}')
    return [f'::: {nome} {t}'.rstrip() + (livello or '') for t in due(titolo or '')]


def pezzi(righe, da, avvisi):
    """Le parti della lezione, ciascuna con il suo tipo e le due versioni."""
    i = da
    while i < len(righe):
        riga = righe[i]
        if not riga.strip():
            i += 1
            continue
        if riga.startswith('```'):
            a, b, i = programma(righe, i)
            yield 'programma', a, b
            continue
        t = tipo(riga)
        seguente = righe[i + 1] if i + 1 < len(righe) else ''
        i += 1
        if t == 'sezione':
            nome = riga[2:].strip()
            yield t, *(f'## {titolo} {{#{nome}}}' for titolo in SEZIONI[nome])
        elif t == 'apre':
            yield t, *apertura(riga, i, avvisi)
        elif t in ('chiude', 'separa', 'esito'):
            yield t, riga, riga
        elif t == 'json':
            yield t, lato(riga, 0), lato(riga, 1)
        elif t == 'formula':
            yield t, lato(riga, 0), punto(lato(riga, 1))
        elif riga.startswith('= '):
            yield tipo(riga[2:]), lato(riga[2:], 0), punto(lato(riga[2:], 1))
        elif seguente.startswith('@ '):
            yield t, lato(riga, 0), versione_inglese(t, riga, seguente[2:])
            i += 1
        elif t == 'tabella' and senza_parole(riga):
            yield t, riga, punto(riga)
        else:
            avvisi.append(f"riga {i}: manca l'inglese: {riga[:80]}")
            yield t, riga, '???'


def attaccati(prima, dopo):
    """Se fra due parti basta un a capo, invece di una riga vuota."""
    return (
        prima in ('apre', 'separa', 'esito', 'testata')
        or dopo in ('chiude', 'separa', 'esito', 'alternativa')
        or (prima == dopo and dopo in ('elenco', 'tabella', 'alternativa', 'simbolo'))
        or (prima == 'paragrafo' and dopo == 'simbolo')
    )


def componi(nome, testo):
    """Da un sorgente alle due lezioni: (italiano, inglese, avvisi)."""
    righe = testo.strip('\n').split('\n')
    fine = righe.index('')
    voci = dict(r.split(': ', 1) for r in righe[:fine])
    # una tabulazione al posto di \t in \tfrac: la formula sarebbe rotta, e a occhio la riga sembra giusta
    avvisi = [
        f'riga {k}: carattere invisibile: {r[:80]!r}' for k, r in enumerate(righe, 1) if re.search(r'[\x00-\x1f]', r)
    ]
    parti = [('testata', *intestazione(nome, voci)), *pezzi(righe, fine, avvisi)]
    versioni = []
    for lingua in (1, 2):
        uscita, prima = parti[0][lingua], 'testata'
        for parte in parti[1:]:
            uscita += ('\n' if attaccati(prima, parte[0]) else '\n\n') + parte[lingua]
            prima = parte[0]
        versioni.append(uscita + '\n')
        avvisi += [f'resta un segno di traduzione: {r[:80]}' for r in uscita.split('\n') if re.search('[⟦¦⟧]', r)]
    return *versioni, avvisi
