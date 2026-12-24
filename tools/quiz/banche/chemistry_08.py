# Banca di chemistry-08 «Geometria molecolare e VSEPR» (2.4.0).
# L'angolo del tetraedro dal prodotto scalare e la relazione di Coulson stanno negli approfondimenti: quei modelli sono avanzati.
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('chemistry-08')
k = lambda *p: cerca(C, *p)

B = Banca('chemistry-08', 57, 'Chimica', 'base', 'Geometria molecolare e VSEPR · modelli parametrici')
m = B.modello


def sopra(e):
    return f'min(1,max(0,{e}))'


def e(x):
    """Vale 1 quando l'espressione intera x è nulla, 0 altrimenti."""
    return f'(1-min(1,abs({x})))'


def ciclo(a, i, n):
    """Il valore (a+i) ridotto modulo n: le alternative percorrono tutti i valori possibili diversi dalla risposta."""
    return f'(({a})+{i}-{n}*floor((({a})+{i})/{n}))'


m(
    'pc08-axe',
    'gruppi di elettroni',
    [k('notazione AXE')],
    'base',
    90,
    [v('V', 4, 8), v('m', 1, 6), v('q', -1, 1)],
    [sopra('V-m-q+1'), '1-abs(V-m-q-2*round((V-m-q)/2))', sopra('13-m-V+q'), sopra('m+(V-m-q)/2-1')],
    'm+(V-m-q)/2',
    'risposta-m-(V-m-q)/2',
    'Un atomo centrale con \\({{V}}\\) elettroni di valenza forma un legame semplice con ciascuno degli atomi legati, che sono \\({{m}}\\), e la specie ha carica \\({{q}}\\). Quanti gruppi di elettroni ha attorno, cioè quanto vale \\(m+n\\) nella notazione \\(\\mathrm{AX}_m\\mathrm{E}_n\\)?',
    'Gli elettroni non condivisi sono \\({{V}}-{{m}}-({{q}})={{V-m-q}}\\), cioè \\({{(V-m-q)/2}}\\) coppie solitarie; con i \\({{m}}\\) atomi legati i gruppi sono \\({{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('m+(V-m-q)', 'Ogni coppia solitaria è un gruppo solo, con i suoi due elettroni.'),
        ('(V-m-q)/2', 'Quelle sono le sole coppie solitarie; anche ogni atomo legato è un gruppo.'),
        ('m', 'Anche le coppie solitarie sono gruppi di elettroni.'),
        ('V+m-q', 'Quelli sono gli elettroni attorno all’atomo centrale; ogni gruppo ne contiene due.'),
    ],
)

m(
    'pc08-gruppi',
    'gruppi con legami multipli ed elettroni spaiati',
    [k('legami multipli ed elettroni spaiati'), k('modello VSEPR')],
    'media',
    100,
    [v('s', 0, 3), v('d', 0, 2), v('t', 0, 1), v('l', 0, 2), v('u', 0, 1)],
    ['d+t', sopra('7-s-d-t-l-u'), sopra('s+d+t-1'), sopra('9-s-2*d-3*t-l-u')],
    's+d+t+l+u',
    'risposta-s-d-t-l-u',
    'Attorno a un atomo centrale ci sono legami semplici \\({{s}}\\), legami doppi \\({{d}}\\), legami tripli \\({{t}}\\), coppie solitarie \\({{l}}\\) ed elettroni spaiati \\({{u}}\\). Quanti gruppi di elettroni conta il modello VSEPR?',
    'Ogni atomo legato conta come un gruppo, qualunque sia l’ordine del legame; ogni coppia solitaria e ogni elettrone spaiato contano come un gruppo ciascuno: \\({{s}}+{{d}}+{{t}}+{{l}}+{{u}}={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('s+2*d+3*t+l+u', 'Un legame multiplo occupa una sola direzione e conta come un gruppo.'),
        ('s+d+t', 'Anche le coppie solitarie e gli elettroni spaiati occupano una direzione.'),
        ('s+d+t+2*l+u', 'Una coppia solitaria è un gruppo solo.'),
        ('l+u', 'Quelle sono le sole regioni non di legame; anche ogni atomo legato è un gruppo.'),
    ],
)

ANG = f'(180*{e("g-2")}+120*{e("g-3")}+109.5*{e("g-4")}+90*({e("g-5")}+{e("g-6")}))'
A1 = f'(120*{e("g-2")}+109.5*{e("g-3")}+90*{e("g-4")}+180*({e("g-5")}+{e("g-6")}))'
A2 = f'(109.5*{e("g-2")}+90*{e("g-3")}+180*{e("g-4")}+120*({e("g-5")}+{e("g-6")}))'
A3 = f'(90*{e("g-2")}+180*{e("g-3")}+120*{e("g-4")}+109.5*({e("g-5")}+{e("g-6")}))'
ALTRO = 'Quell’angolo spetta a un altro numero di gruppi di elettroni.'
m(
    'pc08-disposizione',
    'disposizioni fondamentali',
    [k('disposizioni lineare'), k('bipiramide trigonale'), k('modello VSEPR'), k('angolo del tetraedro')],
    'base',
    80,
    [v('g', 2, 6), v('ctx', 1, 8)],
    ['abs(ctx)'],
    '1',
    '0',
    'Un atomo centrale ha \\({{g}}\\) gruppi di elettroni, tutti legami con atomi uguali (esempio \\({{ctx}}\\)). Qual è il più piccolo angolo fra due legami secondo il modello VSEPR?',
    'I gruppi si allontanano il più possibile: due danno una disposizione lineare, tre triangolare, quattro tetraedrica, cinque una bipiramide trigonale, sei un ottaedro. Con \\({{g}}\\) gruppi l’angolo più piccolo è di \\('
    + '{{'
    + ANG
    + '}}'
    + '^\\circ\\).',
    choices=[
        ('\\({{' + ANG + '}}^\\circ\\)', None),
        ('\\({{' + A1 + '}}^\\circ\\)', ALTRO),
        ('\\({{' + A2 + '}}^\\circ\\)', ALTRO),
        ('\\({{' + A3 + '}}^\\circ\\)', ALTRO),
        (
            '\\(72^\\circ\\)',
            'Settantadue gradi separano i vertici di un pentagono regolare, che nessuna disposizione usa.',
        ),
    ],
)

AN = f'(109.5*{e("n")}+106.7*{e("n-1")}+104.5*{e("n-2")})'
O1 = f'(106.7*{e("n")}+104.5*{e("n-1")}+109.5*{e("n-2")})'
O2 = f'(104.5*{e("n")}+109.5*{e("n-1")}+106.7*{e("n-2")})'
m(
    'pc08-coppie-solitarie',
    'coppie solitarie e angoli',
    [k('coppie solitarie e angoli')],
    'media',
    90,
    [v('n', 0, 2), v('ctx', 1, 12)],
    ['abs(ctx)'],
    '1',
    '0',
    'Un idruro del secondo periodo (esempio \\({{ctx}}\\)) ha l’atomo centrale con quattro gruppi di elettroni: legami con l’idrogeno \\({{4-n}}\\), coppie solitarie \\({{n}}\\). Quale angolo di legame si misura?',
    'Una coppia solitaria è attratta da un solo nucleo, occupa più spazio di una coppia di legame e stringe gli angoli: \\(109{,}5^\\circ\\) nel metano, \\(106{,}7^\\circ\\) nell’ammoniaca, \\(104{,}5^\\circ\\) nell’acqua. Qui l’angolo è di \\('
    + '{{'
    + AN
    + '}}'
    + '^\\circ\\).',
    choices=[
        ('\\({{' + AN + '}}^\\circ\\)', None),
        ('\\({{' + O1 + '}}^\\circ\\)', 'Ogni coppia solitaria in più stringe l’angolo di qualche grado.'),
        ('\\({{' + O2 + '}}^\\circ\\)', 'Ogni coppia solitaria in più stringe l’angolo di qualche grado.'),
        ('\\(120^\\circ\\)', 'Centoventi gradi spettano a tre gruppi in un piano.'),
        ('\\(92{,}1^\\circ\\)', 'Angoli vicini a novanta gradi compaiono negli idruri del terzo periodo.'),
    ],
)

EQ = 'Le coppie solitarie scelgono le posizioni equatoriali: là hanno due soli vicini a 90 gradi, invece dei tre di una posizione assiale.'
m(
    'pc08-equatoriali',
    'posizioni assiali ed equatoriali',
    [k('posizioni assiali'), k('bipiramide trigonale')],
    'media',
    90,
    [v('n', 1, 3), v('ctx', 1, 8)],
    ['abs(ctx)'],
    '3-n',
    'risposta-3+n',
    'Una molecola \\(\\mathrm{AX}_{{{5-n}}}\\mathrm{E}_{{{n}}}\\) ha cinque gruppi di elettroni disposti a bipiramide trigonale (esempio \\({{ctx}}\\)). Quanti atomi X occupano posizioni equatoriali?',
    'Le tre posizioni equatoriali vanno prima alle coppie solitarie, che là respingono meno vicini; restano agli atomi \\(3-{{n}}={{risposta}}\\) posizioni equatoriali, e le due assiali.',
    format='\\({{valore}}\\)',
    distractors=[
        (ciclo('3-n', 1, 6), EQ),
        (ciclo('3-n', 2, 6), EQ),
        (ciclo('3-n', 3, 6), EQ),
        (ciclo('3-n', 4, 6), EQ),
    ],
)

m(
    'pc08-piu-centri',
    'molecole con più atomi centrali',
    [k('più atomi centrali')],
    'media',
    100,
    [v('a', 1, 8), v('b', 1, 5), v('c', 0, 2)],
    ['abs(a)'],
    '6*a',
    'risposta-6*a',
    'Una catena di atomi di carbonio contiene carboni con quattro legami semplici, \\({{a}}\\); carboni con un doppio legame, \\({{b}}\\); carboni con un triplo legame, \\({{c}}\\). Quanti angoli di legame di circa \\(109{,}5^\\circ\\) si trovano attorno a questi carboni?',
    'Il modello si applica a ogni atomo centrale. Un carbonio con quattro gruppi è tetraedrico e i suoi quattro legami formano sei coppie, tutte a \\(109{,}5^\\circ\\): \\(6\\cdot{{a}}={{risposta}}\\). I carboni con un doppio legame hanno angoli di \\(120^\\circ\\), quelli con un triplo di \\(180^\\circ\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('4*a', 'Gli angoli sono le coppie di legami: quattro legami ne formano sei.'),
        ('a', 'Ogni carbonio tetraedrico ha sei angoli di legame.'),
        ('6*a+3*b', 'I carboni con un doppio legame sono triangolari, con angoli di 120 gradi.'),
        ('3*a', 'Quattro legami formano sei coppie, cioè sei angoli.'),
    ],
)

MP = f'(2*{e("i")}+2*{e("i-1")}+3*{e("i-2")}+4*{e("i-3")}+3*{e("i-4")}+5*{e("i-5")})'
NP = f'({e("i")}+2*{e("i-1")}+{e("i-2")}+{e("i-3")}+2*{e("i-4")}+{e("i-5")})'
m(
    'pc08-polare',
    'forma e polarità',
    [k('forma e polarità')],
    'media',
    90,
    [v('i', 0, 5), vs('dx', [0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9])],
    ['abs(dx)'],
    '1',
    '0',
    'L’atomo centrale A di una molecola ha atomi X legati, tutti uguali, \\('
    + '{{'
    + MP
    + '}}'
    + '\\), e coppie solitarie \\('
    + '{{'
    + NP
    + '}}'
    + '\\). In ogni legame A-X l’elettronegatività differisce di \\({{dx}}\\). Che cosa si può dire del suo momento dipolare?',
    'Le coppie solitarie rendono asimmetrica la disposizione degli atomi: i dipoli dei legami polari restano scompensati e la molecola è polare.',
    choices=[
        ('è diverso da zero, perché le coppie solitarie rendono asimmetrica la disposizione degli atomi', None),
        (
            'è nullo, perché tutti i legami sono uguali',
            'Legami uguali si compensano soltanto in una disposizione simmetrica.',
        ),
        (
            'è nullo, perché i legami fra atomi diversi sono apolari',
            'Con una differenza di elettronegatività di \\({{dx}}\\) i legami sono polari.',
        ),
        (
            'vale la somma dei moduli dei dipoli dei legami',
            'I dipoli si sommano come vettori, e in parte si compensano.',
        ),
        (
            'è nullo, perché le coppie solitarie non portano carica',
            'Le coppie solitarie spostano la distribuzione degli elettroni e contano nella forma.',
        ),
    ],
)

MA = f'(2*{e("i")}+3*{e("i-1")}+4*{e("i-2")}+5*{e("i-3")}+6*{e("i-4")}+2*{e("i-5")}+4*{e("i-6")})'
NA = f'(3*{e("i-5")}+2*{e("i-6")})'
m(
    'pc08-apolare',
    'forma e polarità',
    [k('forma e polarità'), k('somma vettoriale')],
    'media',
    90,
    [v('i', 0, 6), vs('dx', [0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9])],
    ['abs(dx)'],
    '1',
    '0',
    'L’atomo centrale A di una molecola ha atomi X legati, tutti uguali, \\('
    + '{{'
    + MA
    + '}}'
    + '\\), e coppie solitarie \\('
    + '{{'
    + NA
    + '}}'
    + '\\). In ogni legame A-X l’elettronegatività differisce di \\({{dx}}\\). Che cosa si può dire del suo momento dipolare?',
    'La disposizione degli atomi X è simmetrica attorno all’atomo centrale, e le eventuali coppie solitarie si dispongono anch’esse in modo simmetrico: i dipoli dei legami si sommano a zero.',
    choices=[
        ('è nullo, perché per simmetria i dipoli dei legami si compensano', None),
        (
            'è diverso da zero, perché i legami sono polari',
            'I dipoli dei legami si sommano come vettori, e qui si annullano.',
        ),
        (
            'è diverso da zero, perché l’atomo centrale è più elettronegativo',
            'Conta la somma vettoriale dei dipoli, che la simmetria annulla.',
        ),
        (
            'vale la somma dei moduli dei dipoli dei legami',
            'I dipoli si sommano come vettori, e in parte si compensano.',
        ),
        (
            'è nullo, perché i legami fra atomi diversi sono apolari',
            'Con una differenza di elettronegatività di \\({{dx}}\\) i legami sono polari.',
        ),
    ],
)

m(
    'pc08-dipoli',
    'somma vettoriale dei dipoli',
    [k('somma vettoriale')],
    'alta',
    120,
    [
        v('N', 2, 3),
        vs('mu', [0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2, 2.2, 2.4]),
        vs('c', [0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]),
    ],
    ['abs(mu)'],
    'N*mu*c',
    'risposta-N*mu*c',
    'In una molecola \\({{N}}\\) legami uguali, con dipolo di \\({{mu}}\\ \\mathrm{D}\\) ciascuno, formano tutti lo stesso angolo \\(\\alpha\\) con l’asse di simmetria, e \\(\\cos\\alpha={{c}}\\). Le componenti perpendicolari all’asse si annullano. Quanto vale il momento dipolare della molecola?',
    'Lungo l’asse si sommano le proiezioni dei dipoli: \\(\\mu={{N}}\\cdot{{mu}}\\cdot{{c}}={{risposta}}\\ \\mathrm{D}\\).',
    format='\\({{valore}}\\ \\mathrm{D}\\)',
    distractors=[
        ('mu*c', 'I legami sono più di uno, e le loro proiezioni si sommano.'),
        ('N*mu', 'Si sommano le sole componenti lungo l’asse, cioè i dipoli per il coseno.'),
        ('0', 'Le componenti lungo l’asse hanno lo stesso verso e si sommano.'),
        ('N*mu*c/2', 'Il coseno proietta già ciascun dipolo sull’asse: non serve dividere.'),
    ],
)

GI = 's+d+t+l'
IB = 'Ogni gruppo di elettroni occupa un ibrido: tanti gruppi, tanti ibridi, formati dall’orbitale s e da un orbitale p in meno del numero dei gruppi.'
m(
    'pc08-ibridi',
    'orbitali ibridi',
    [k('orbitali ibridi')],
    'media',
    90,
    [v('s', 0, 4), v('d', 0, 2), v('t', 0, 1), v('l', 0, 3), v('ctx', 1, 3)],
    ['1-min(1,abs(s+2*d+3*t+l-4))', 's+d+t'],
    f'{GI}-1',
    f'risposta-({GI})+1',
    'Un atomo del secondo periodo ha l’ottetto completo (esempio \\({{ctx}}\\)) con legami semplici \\({{s}}\\), legami doppi \\({{d}}\\), legami tripli \\({{t}}\\) e coppie solitarie \\({{l}}\\). Quanti orbitali p entrano, con l’orbitale s, nei suoi orbitali ibridi?',
    'Attorno all’atomo ci sono \\('
    + '{{'
    + GI
    + '}}'
    + '\\) gruppi di elettroni, che chiedono altrettanti ibridi: l’orbitale s si combina con \\({{risposta}}\\) orbitali p. Gli orbitali p rimasti formano i legami π.',
    format='\\({{valore}}\\)',
    distractors=[
        (ciclo(f'{GI}-1', 1, 5), IB),
        (ciclo(f'{GI}-1', 2, 5), IB),
        (ciclo(f'{GI}-1', 3, 5), IB),
        (ciclo(f'{GI}-1', 4, 5), IB),
    ],
)

m(
    'pc08-coulson',
    'relazione di Coulson',
    [k('relazione di Coulson')],
    'alta',
    120,
    [vs('lam', [3, 4, 19, 24, 49]), v('ctx', 1, 5)],
    ['abs(ctx)'],
    '100/(1+lam)',
    'risposta*(1+lam)-100',
    'Due ibridi di legame equivalenti di uno stesso atomo (esempio \\({{ctx}}\\)) formano un angolo \\(\\theta\\) con \\(\\cos\\theta={{frac(-1,lam)}}\\). Con la relazione di Coulson, \\(\\cos\\theta=-1/\\lambda\\), quale percentuale di carattere s ha ciascun ibrido?',
    'La relazione dà \\(\\lambda={{lam}}\\), e la frazione di carattere s è \\(1/(1+\\lambda)=1/{{1+lam}}\\), cioè il \\({{risposta}}\\%\\).',
    format='\\({{valore}}\\%\\)',
    distractors=[
        ('100-100/(1+lam)', 'Quella è la percentuale di carattere p.'),
        ('200/(1+lam)', 'Ciascun ibrido ha la sua frazione \\(1/(1+\\lambda)\\), senza raddoppiarla.'),
        ('lam', 'Quello è il peso dei p, \\(\\lambda\\).'),
        ('1+lam', 'Quello è il denominatore \\(1+\\lambda\\); la frazione è il suo inverso.'),
    ],
    avanzato=True,
)

D = 'a1*b1+a2*b2+a3*b3'
m(
    'pc08-tetraedro',
    'angolo del tetraedro',
    [k('angolo del tetraedro')],
    'alta',
    120,
    [vs('a1', [-1, 1]), vs('a2', [-1, 1]), vs('a3', [-1, 1]), vs('b1', [-1, 1]), vs('b2', [-1, 1]), vs('b3', [-1, 1])],
    [f'abs(abs({D})-3)'],
    f'({D})/3',
    f'risposta*3-({D})',
    'Dal centro di un cubo si tracciano le direzioni verso i vertici \\(({{a1}},{{a2}},{{a3}})\\) e \\(({{b1}},{{b2}},{{b3}})\\). Quanto vale il coseno dell’angolo fra le due direzioni?',
    'Il prodotto scalare vale \\('
    + '{{'
    + D
    + '}}'
    + '\\) e ogni vettore ha modulo \\(\\sqrt3\\): \\(\\cos\\theta='
    + '{{'
    + f'frac({D},3)'
    + '}}'
    + '\\). Il valore \\(-1/3\\) dà l’angolo del tetraedro, \\(109{,}5^\\circ\\); il valore \\(1/3\\) il suo supplementare, \\(70{,}5^\\circ\\).',
    format='\\({{frac(round(valore*9),9)}}\\)',
    distractors=[
        (D, 'Il prodotto scalare va diviso per il prodotto dei moduli, \\(\\sqrt3\\cdot\\sqrt3=3\\).'),
        (f'-({D})/3', 'Il segno del coseno è quello del prodotto scalare.'),
        (f'({D})/9', 'Il prodotto dei moduli vale 3, cioè \\(\\sqrt3\\cdot\\sqrt3\\).'),
        ('0', 'Le due direzioni sono perpendicolari soltanto se il prodotto scalare è nullo.'),
    ],
    avanzato=True,
)

m(
    'pc08-limiti',
    'limiti del modello VSEPR',
    [k('limiti del modello')],
    'media',
    90,
    [v('n', 1, 2), v('ctx', 1, 15)],
    ['abs(ctx)'],
    '1',
    '0',
    'Un idruro del terzo periodo (esempio \\({{ctx}}\\)) ha l’atomo centrale con quattro gruppi: legami con l’idrogeno \\({{4-n}}\\), coppie solitarie \\({{n}}\\). Il modello VSEPR prevede un angolo di poco inferiore a \\(109{,}5^\\circ\\). Che cosa si misura?',
    'Fosforo e zolfo usano per i legami orbitali quasi puramente p, a circa novanta gradi, e lasciano l’orbitale s alla coppia solitaria: la fosfina ha \\(93{,}3^\\circ\\), il solfuro di idrogeno \\(92{,}1^\\circ\\).',
    choices=[
        ('un angolo vicino a 90 gradi, perché i legami usano orbitali quasi puramente p', None),
        (
            'un angolo di 109,5 gradi, perché le coppie solitarie non contano',
            'Le coppie solitarie contano, e qui stringono l’angolo molto più del previsto.',
        ),
        (
            'un angolo vicino a 107 gradi, come prevede il modello',
            'Quello è il valore dell’ammoniaca, del secondo periodo.',
        ),
        ('un angolo di 120 gradi, perché la molecola diventa planare', 'La molecola resta piramidale o piegata.'),
        (
            'un angolo di 180 gradi, perché gli orbitali 3p sono più grandi',
            'Orbitali più diffusi non allineano i legami.',
        ),
    ],
)

m(
    'pc08-misura',
    'misura della forma molecolare',
    [k('misura della forma')],
    'base',
    80,
    [v('T', 280, 700, 20), v('ctx', 1, 3)],
    ['abs(T)'],
    '1',
    '0',
    'Un laboratorio (esempio \\({{ctx}}\\)) vuole misurare le distanze fra tutte le coppie di atomi di molecole apolari isolate, in un gas a \\({{T}}\\ \\mathrm{K}\\). Quale tecnica sceglie?',
    'La diffrazione elettronica in fase gassosa dà le distanze fra tutte le coppie di atomi di molecole isolate, anche apolari.',
    choices=[
        ('la diffrazione elettronica in fase gassosa', None),
        ('la diffrazione di raggi X', 'La diffrazione di raggi X richiede un cristallo.'),
        (
            'la spettroscopia rotazionale',
            'La spettroscopia rotazionale vede soltanto molecole polari, che assorbono le microonde.',
        ),
        ('il modello VSEPR', 'Il modello prevede la forma, senza misurarla.'),
        ('la misura del momento dipolare', 'Il momento dipolare dice se la molecola è polare, senza dare le distanze.'),
    ],
)

m(
    'pc08-chiralita',
    'carbonio tetraedrico e chiralità',
    [k('chiralità')],
    'base',
    80,
    [v('a', 105, 112), v('ctx', 1, 5)],
    ['abs(a)'],
    '1',
    '0',
    'Un atomo di carbonio (esempio \\({{ctx}}\\)) è legato a quattro gruppi tutti diversi, con angoli fra i legami di circa \\({{a}}^\\circ\\). Perché si possono costruire due molecole diverse con gli stessi legami?',
    'I quattro legami puntano verso i vertici di un tetraedro: con quattro gruppi diversi le due disposizioni possibili sono immagini speculari non sovrapponibili, come la mano destra e la sinistra.',
    choices=[
        ('perché le due disposizioni tetraedriche sono immagini speculari non sovrapponibili', None),
        (
            'perché il carbonio è planare e i gruppi possono stare sopra o sotto il piano',
            'Con un carbonio planare le due immagini speculari si sovrapporrebbero.',
        ),
        ('perché uno dei legami è doppio', 'I quattro legami sono semplici.'),
        (
            'perché i gruppi ruotano attorno ai legami semplici',
            'La rotazione attorno ai legami semplici trasforma una disposizione in sé stessa.',
        ),
        ('perché il carbonio ha una coppia solitaria', 'Con quattro legami il carbonio non ha coppie solitarie.'),
    ],
)

m(
    'pc08-stereoisomeri',
    'carbonio tetraedrico e chiralità',
    [k('chiralità'), k('più atomi centrali')],
    'media',
    90,
    [v('n', 3, 7), v('ctx', 1, 6)],
    ['abs(ctx)'],
    'pow(2,n)',
    'risposta-pow(2,n)',
    'Una molecola (esempio \\({{ctx}}\\)) ha \\({{n}}\\) atomi di carbonio legati ciascuno a quattro gruppi diversi, e nessuna simmetria interna. Quanti stereoisomeri può avere al massimo?',
    'Ogni carbonio con quattro gruppi diversi ammette due disposizioni speculari, indipendenti dalle altre: \\(2^{{{n}}}={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('2*n', 'Le scelte dei diversi carboni si combinano: si moltiplicano, invece di sommarsi.'),
        ('n', 'Ogni carbonio di quel tipo raddoppia il numero delle disposizioni.'),
        ('pow(2,n+1)', 'Con un solo carbonio di quel tipo le disposizioni sono due.'),
        ('pow(3,n)', 'Ogni carbonio di quel tipo ammette due disposizioni, speculari.'),
    ],
)

m(
    'pc08-ordini',
    'ordini di grandezza',
    [k('ordini di grandezza'), k('misura della forma')],
    'media',
    90,
    [
        vs('f', [0.5, 0.8, 1, 1.2, 1.5, 1.6, 2, 2.4, 2.45, 4, 5, 6, 8, 10, 12, 15, 16, 20, 24, 25, 40, 50, 60, 80]),
        v('ctx', 1, 3),
    ],
    ['abs(ctx)'],
    'floor(log10(0.3/f))',
    'risposta-floor(log10(0.3/f))',
    'Le molecole polari ruotano assorbendo microonde: una misura (esempio \\({{ctx}}\\)) usa radiazione di \\({{f}}\\ \\mathrm{GHz}\\). Qual è l’ordine di grandezza della lunghezza d’onda, in metri?',
    'La lunghezza d’onda vale \\(c/f=3\\cdot10^8/({{f}}\\cdot10^9)\\ \\mathrm{m}\\), dell’ordine di \\(10^{{{risposta}}}\\ \\mathrm{m}\\).',
    format='\\(10^{{{valore}}}\\ \\mathrm{m}\\)',
    distractors=[
        ('floor(log10(0.3/f))+1', 'Il conto va rifatto con la frequenza data.'),
        ('floor(log10(0.3/f))-1', 'Il conto va rifatto con la frequenza data.'),
        ('floor(log10(0.3/f))+9', 'Un gigahertz vale \\(10^9\\) hertz.'),
        ('floor(log10(0.3/f))-2', 'Il conto va rifatto con la frequenza data.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('chemistry-08')
