# Le metriche dei caratteri standard del PDF per il referto della console (2.5.0): larghezze di Helvetica e
# Helvetica-Bold nella codifica WinAnsi e quelle dei simboli di Symbol, lette dai file AFM dei quattordici caratteri
# di base di Adobe, che si possono usare e ridistribuire liberamente. Uso:
#   python3 tools/figure/metriche_pdf.py <cartella con Helvetica.afm, Helvetica-Bold.afm e Symbol.afm> > src/quiz/metriche.js
import json
import pathlib
import sys

from fontTools import agl

cartella = pathlib.Path(sys.argv[1])


def larghezze(nome):
    per_nome, per_codice = {}, {}
    for riga in (cartella / nome).read_text(encoding='latin-1').splitlines():
        if not riga.startswith('C '):
            continue
        campi = dict(p.strip().split(' ', 1) for p in riga.split(';') if p.strip() and ' ' in p.strip())
        per_nome[campi['N']] = int(float(campi['WX']))
        per_codice[int(campi['C'])] = int(float(campi['WX']))
    return per_nome, per_codice


def winansi(per_nome):
    out = []
    for b in range(32, 256):
        try:
            u = bytes([b]).decode('cp1252')
        except UnicodeDecodeError:
            out.append(0)
            continue
        nome = {0xA0: 'space', 0xAD: 'hyphen'}.get(b) or agl.UV2AGL.get(ord(u))
        out.append(per_nome.get(nome, 0))
    return out


helv, _ = larghezze('Helvetica.afm')
grassetto, _ = larghezze('Helvetica-Bold.afm')
simbolo, _ = larghezze('Symbol.afm')
codici_simbolo = {}
for riga in (cartella / 'Symbol.afm').read_text(encoding='latin-1').splitlines():
    if riga.startswith('C '):
        campi = dict(p.strip().split(' ', 1) for p in riga.split(';') if p.strip() and ' ' in p.strip())
        codici_simbolo[campi['N']] = int(campi['C'])
# I caratteri che il referto prende da Symbol: lettere greche e segni della matematica.
NOMI = {
    'Γ': 'Gamma',
    'Δ': 'Delta',
    'Θ': 'Theta',
    'Λ': 'Lambda',
    'Ξ': 'Xi',
    'Π': 'Pi',
    'Σ': 'Sigma',
    'Φ': 'Phi',
    'Ψ': 'Psi',
    'Ω': 'Omega',
    'α': 'alpha',
    'β': 'beta',
    'γ': 'gamma',
    'δ': 'delta',
    'ε': 'epsilon',
    'ζ': 'zeta',
    'η': 'eta',
    'θ': 'theta',
    'ι': 'iota',
    'κ': 'kappa',
    'λ': 'lambda',
    'ν': 'nu',
    'ξ': 'xi',
    'ο': 'omicron',
    'π': 'pi',
    'ρ': 'rho',
    'σ': 'sigma',
    'ς': 'sigma1',
    'τ': 'tau',
    'υ': 'upsilon',
    'φ': 'phi',
    'χ': 'chi',
    'ψ': 'psi',
    'ω': 'omega',
    'μ': 'mu',
    '√': 'radical',
    '≤': 'lessequal',
    '≥': 'greaterequal',
    '≈': 'approxequal',
    '≠': 'notequal',
    '≡': 'equivalence',
    '→': 'arrowright',
    '←': 'arrowleft',
    '↑': 'arrowup',
    '↓': 'arrowdown',
    '↔': 'arrowboth',
    '⇒': 'arrowdblright',
    '⇐': 'arrowdblleft',
    '⇔': 'arrowdblboth',
    '∞': 'infinity',
    '∈': 'element',
    '∉': 'notelement',
    '⊂': 'propersubset',
    '⊆': 'reflexsubset',
    '∩': 'intersection',
    '∪': 'union',
    '∀': 'universal',
    '∃': 'existential',
    '∅': 'emptyset',
    '∧': 'logicaland',
    '∨': 'logicalor',
    '∂': 'partialdiff',
    '∇': 'gradient',
    '∑': 'summation',
    '∏': 'product',
    '∫': 'integral',
    '⊥': 'perpendicular',
    '∠': 'angle',
    '∝': 'proportional',
    '′': 'minute',
    '″': 'second',
    '⋅': 'dotmath',
    '−': 'minus',
    '∼': 'similar',
    '≅': 'congruent',
    '⊕': 'circleplus',
    '⊗': 'circlemultiply',
    '∗': 'asteriskmath',
}
symbol = {ch: [codici_simbolo[n], simbolo[n]] for ch, n in NOMI.items()}
winansi_codici = {}
for b in range(128, 256):
    try:
        u = bytes([b]).decode('cp1252')
    except UnicodeDecodeError:
        continue
    winansi_codici[u] = b
print(
    '// Generato da tools/figure/metriche_pdf.py con i file AFM dei caratteri di base di Adobe: non modificare a mano.'
)
print(
    '// Le larghezze vengono dai file AFM di Helvetica, Helvetica-Bold e Symbol, Copyright (c) 1985, 1987, 1989, 1990,'
)
print(
    '// 1997 Adobe Systems Incorporated, che si possono usare, copiare e distribuire per qualunque scopo e senza costi.'
)
print('// Larghezze in millesimi del corpo, per i byte da 32 a 255 della codifica WinAnsi.')
print(f'export const HELVETICA = {json.dumps(winansi(helv), separators=(",", ":"))};')
print(f'export const HELVETICA_GRASSETTO = {json.dumps(winansi(grassetto), separators=(",", ":"))};')
print('/** I caratteri oltre 127 della codifica WinAnsi, con il loro byte. */')
print(f'export const WINANSI = {json.dumps(winansi_codici, ensure_ascii=False, separators=(",", ":"))};')
print('/** I caratteri presi dal carattere Symbol: codice nella sua codifica e larghezza. */')
print(f'export const SYMBOL = {json.dumps(symbol, ensure_ascii=False, separators=(",", ":"))};')
