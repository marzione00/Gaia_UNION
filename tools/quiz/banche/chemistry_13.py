# Banca di chemistry-13 «Solubilità ed equilibrio eterogeneo» (2.4.0).
# Coppie ioniche e attività stanno in un approfondimento: quel modello è avanzato.
# Prodotti di solubilità e solubilità si scrivono in notazione scientifica, con la mantissa arrotondata.
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('chemistry-13')
k = lambda *p: cerca(C, *p)

B = Banca('chemistry-13', 62, 'Chimica', 'base', 'Solubilità ed equilibrio eterogeneo · modelli parametrici')
m = B.modello


def sci(x='valore', d=2):
    """Un numero positivo in notazione scientifica, con d cifre decimali nella mantissa."""
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


def fmt(unita='', d=2):
    return '\\(' + sci('valore', d) + (f'\\ \\mathrm{{{unita}}}' if unita else '') + '\\)'


KSP = 'km*pow(10,ke)'
KSPT = '{{km}}\\cdot10^{{{ke}}}'
MANT = [1.0, 1.2, 1.5, 1.8, 2.0, 2.5, 3.0, 3.5, 4.0, 5.0, 6.0, 7.5, 8.0, 9.0]


def e(x):
    return f'(1-min(1,abs({x})))'


m(
    'pc13-regole-solfato',
    'regole di solubilità',
    [k('regole di solubilità')],
    'base',
    70,
    [v('c', 0.05, 1.5, 0.05)],
    ['abs(c)'],
    '1',
    '0',
    'Si mescolano volumi uguali di cloruro di bario \\({{c}}\\ \\mathrm{M}\\) e di solfato di sodio \\({{c}}\\ \\mathrm{M}\\). Quale precipitato si forma?',
    'I solfati sono in genere solubili, con l’eccezione principale del bario; i sali di sodio e i cloruri del bario sono solubili. Precipita il solfato di bario.',
    choices=[
        ('solfato di bario', None),
        ('cloruro di sodio', 'I sali di sodio sono solubili.'),
        ('solfato di sodio', 'I sali di sodio sono solubili.'),
        ('cloruro di bario', 'I cloruri sono solubili, salvo quelli di argento, piombo e mercurio(I).'),
        ('nessun precipitato', 'Il solfato di bario è una delle eccezioni alla solubilità dei solfati.'),
    ],
)

m(
    'pc13-regole-cloruro',
    'regole di solubilità',
    [k('regole di solubilità'), k('analisi qualitativa')],
    'base',
    70,
    [v('c', 0.05, 1.5, 0.05)],
    ['abs(c)'],
    '1',
    '0',
    'Si mescolano volumi uguali di nitrato d’argento \\({{c}}\\ \\mathrm{M}\\) e di cloruro di potassio \\({{c}}\\ \\mathrm{M}\\). Quale precipitato si forma?',
    'I cloruri sono solubili, con l’eccezione dei sali di argento, piombo e mercurio(I); nitrati e sali di potassio sono solubili. Precipita il cloruro d’argento, bianco.',
    choices=[
        ('cloruro d’argento', None),
        ('nitrato di potassio', 'Nitrati e sali di potassio sono solubili.'),
        ('nitrato d’argento', 'I nitrati sono solubili.'),
        ('cloruro di potassio', 'I sali di potassio sono solubili.'),
        ('nessun precipitato', 'Il cloruro d’argento è una delle eccezioni alla solubilità dei cloruri.'),
    ],
)

m(
    'pc13-equilibrio',
    'equilibrio di solubilità',
    [k('equilibrio di solubilità')],
    'base',
    70,
    [v('V', 50, 500, 25), v('mg', 1, 10)],
    ['abs(V)'],
    '1',
    '0',
    'In \\({{V}}\\ \\mathrm{mL}\\) di soluzione satura di cloruro d’argento restano sul fondo \\({{mg}}\\ \\mathrm{mg}\\) di solido. Che cosa accade a livello degli ioni, a temperatura costante?',
    'Fra solido e soluzione c’è un equilibrio dinamico: ioni lasciano continuamente il cristallo e altri vi tornano, alla stessa velocità, e la concentrazione resta costante.',
    choices=[
        ('ioni passano dal solido alla soluzione e viceversa, alla stessa velocità', None),
        ('il solido smette di sciogliersi e gli ioni restano fermi', 'L’equilibrio è dinamico: gli scambi continuano.'),
        (
            'il solido continua a sciogliersi finché scompare',
            'La soluzione è satura: altro solido non può sciogliersi in modo netto.',
        ),
        ('gli ioni in soluzione precipitano tutti lentamente', 'Precipitazione e dissoluzione si compensano.'),
        ('il solido si scioglie soltanto se si aggiunge altro sale', 'Aggiungere sale non cambia la solubilità.'),
    ],
)

AA = f'(1*{e("t")}+1*{e("t-1")}+2*{e("t-2")}+1*{e("t-3")}+3*{e("t-4")}+2*{e("t-5")}+3*{e("t-6")})'
BB = f'(2*{e("t")}+3*{e("t-1")}+1*{e("t-2")}+1*{e("t-3")}+1*{e("t-4")}+3*{e("t-5")}+2*{e("t-6")})'
COEF = f'(pow({AA},{AA})*pow({BB},{BB}))'
NN = f'({AA}+{BB})'
m(
    'pc13-ksp-da-s',
    'prodotto di solubilità',
    [k('prodotto di solubilità')],
    'media',
    120,
    [v('t', 0, 6), vs('sm', MANT), v('se', -5, -2)],
    [f'abs({AA}*{BB}-1)'],
    f'{COEF}*pow(sm*pow(10,se),{NN})',
    f'risposta/({COEF}*pow(sm*pow(10,se),{NN}))-1',
    'Un sale poco solubile ha cationi e anioni nel rapporto \\('
    + '{{'
    + AA
    + '}}'
    + ':'
    + '{{'
    + BB
    + '}}'
    + '\\) e solubilità molare \\(s={{sm}}\\cdot10^{{{se}}}\\ \\mathrm{mol/L}\\). Quanto vale il suo prodotto di solubilità?',
    'Ogni ione ha concentrazione pari a \\(s\\) per il suo coefficiente nella formula, '
    + '{{'
    + AA
    + '}}'
    + ' e '
    + '{{'
    + BB
    + '}}'
    + ': il prodotto di solubilità vale \\('
    + '{{'
    + COEF
    + '}}'
    + '\\,s^{'
    + '{{'
    + NN
    + '}}'
    + '}\\simeq'
    + sci('risposta')
    + '\\).',
    format=fmt(),
    distractors=[
        (
            f'pow(sm*pow(10,se),{NN})',
            'Ogni concentrazione porta il suo coefficiente: \\([\\mathrm M]\\) e \\([\\mathrm X]\\) sono multipli di \\(s\\).',
        ),
        ('pow(sm*pow(10,se),2)', 'Gli esponenti sono i coefficienti della formula, uno per ciascuno ione.'),
        (
            f'{AA}*{BB}*pow(sm*pow(10,se),{NN})',
            'I coefficienti vanno elevati agli stessi esponenti delle concentrazioni.',
        ),
        (
            f'{COEF}*pow(sm*pow(10,se),{NN}-1)',
            'Le concentrazioni danno in tutto \\(s\\) elevato alla somma dei coefficienti.',
        ),
    ],
)

m(
    'pc13-s-da-ksp',
    'solubilità molare',
    [k('solubilità molare')],
    'media',
    120,
    [v('t', 0, 6), vs('km', MANT), v('ke', -18, -6)],
    [f'abs({AA}*{BB}-1)'],
    f'pow({KSP}/{COEF},1/{NN})',
    f'pow(risposta,{NN})*{COEF}/({KSP})-1',
    'Un sale poco solubile ha cationi e anioni nel rapporto \\('
    + '{{'
    + AA
    + '}}'
    + ':'
    + '{{'
    + BB
    + '}}'
    + '\\) e \\(K_\\mathrm{sp}='
    + KSPT
    + '\\). Quanto vale la sua solubilità molare in acqua pura?',
    'Ogni ione ha concentrazione pari a \\(s\\) per il suo coefficiente nella formula, '
    + '{{'
    + AA
    + '}}'
    + ' e '
    + '{{'
    + BB
    + '}}'
    + ': \\(K_\\mathrm{sp}='
    + '{{'
    + COEF
    + '}}'
    + '\\,s^{'
    + '{{'
    + NN
    + '}}'
    + '}\\), e quindi \\(s\\simeq'
    + sci('risposta')
    + '\\ \\mathrm{mol/L}\\).',
    format=fmt('mol/L'),
    distractors=[
        (f'sqrt({KSP})', 'La radice quadrata vale per i sali del tipo MX.'),
        (f'pow({KSP},1/{NN})', 'Le concentrazioni sono multipli di \\(s\\), e i coefficienti entrano nel calcolo.'),
        (f'{KSP}/{COEF}', 'Va estratta la radice di indice pari alla somma dei coefficienti.'),
        (f'pow({KSP}/{COEF},1/{NN})*{AA}', 'Quella è la concentrazione del catione.'),
    ],
)

m(
    'pc13-s-ab',
    'solubilità molare',
    [k('solubilità molare')],
    'base',
    90,
    [vs('km', MANT), v('ke', -17, -5)],
    ['1-abs(ke-2*round(ke/2))'],
    f'sqrt({KSP})',
    f'risposta*risposta/({KSP})-1',
    'Un sale del tipo MX ha \\(K_\\mathrm{sp}=' + KSPT + '\\). Quanto vale la sua solubilità molare in acqua pura?',
    'Con \\([\\mathrm M]=[\\mathrm X]=s\\) si ha \\(K_\\mathrm{sp}=s^2\\), e \\(s=\\sqrt{K_\\mathrm{sp}}\\simeq'
    + sci('risposta')
    + '\\ \\mathrm{mol/L}\\).',
    format=fmt('mol/L'),
    distractors=[
        (f'{KSP}/2', 'La concentrazione è la radice quadrata del prodotto di solubilità.'),
        (f'{KSP}', 'Il prodotto di solubilità è il prodotto di due concentrazioni uguali a \\(s\\).'),
        (f'sqrt({KSP}/4)', 'Per un sale MX i due ioni hanno coefficiente uno.'),
        (f'pow({KSP},1/3)', 'Due ioni per unità di formula danno una radice quadrata.'),
    ],
)

m(
    'pc13-confronto',
    'confronto delle solubilità',
    [k('confronto delle solubilità')],
    'media',
    100,
    [vs('k1', [1.0, 1.5, 1.8, 2.5, 4.0, 5.0, 8.0]), vs('k2', [1.0, 1.1, 2.0, 3.0, 5.0, 9.0])],
    ['abs(k1)'],
    '1',
    '0',
    'Il sale A, del tipo MX, ha \\(K_\\mathrm{sp}={{k1}}\\cdot10^{-10}\\); il sale B, del tipo \\(\\mathrm{M_2X}\\), ha \\(K_\\mathrm{sp}={{k2}}\\cdot10^{-12}\\). Quale è più solubile in acqua pura?',
    'Per sali di tipo diverso si confrontano le solubilità molari: \\(s_\\mathrm A=\\sqrt{K_\\mathrm{sp}}\\simeq'
    + sci('sqrt(k1*1e-10)')
    + '\\) e \\(s_\\mathrm B=\\sqrt[3]{K_\\mathrm{sp}/4}\\simeq'
    + sci('pow(k2*1e-12/4,1/3)')
    + '\\ \\mathrm{mol/L}\\): il sale B si scioglie di più.',
    choices=[
        ('il sale B, anche se ha il prodotto di solubilità minore', None),
        (
            'il sale A, perché ha il prodotto di solubilità maggiore',
            'Per sali di tipo diverso il confronto dei prodotti di solubilità inganna.',
        ),
        ('hanno la stessa solubilità molare', 'Le solubilità molari calcolate sono diverse.'),
        ('il sale A, perché libera meno ioni', 'Conta la solubilità molare, calcolata con la formula di ciascun sale.'),
        ('nessuno dei due si scioglie', 'Nessun sale è del tutto insolubile.'),
    ],
)

m(
    'pc13-temperatura',
    'prodotto di solubilità e temperatura',
    [k('temperatura')],
    'base',
    70,
    [v('t1', 10, 30, 5), v('t2', 60, 95, 5)],
    ['abs(t1)'],
    '1',
    '0',
    'La dissoluzione del carbonato di calcio libera calore. Un’acqua dura passa da \\({{t1}}\\ ^\\circ\\mathrm{C}\\) a \\({{t2}}\\ ^\\circ\\mathrm{C}\\) in una caldaia. Che cosa accade?',
    'Se la dissoluzione libera calore, scaldando l’equilibrio si sposta verso il solido: il prodotto di solubilità diminuisce e il carbonato si deposita in incrostazioni.',
    choices=[
        ('il carbonato diventa meno solubile e si deposita in incrostazioni', None),
        (
            'il carbonato diventa più solubile, come quasi tutti i sali',
            'La regola vale per i sali la cui dissoluzione assorbe calore.',
        ),
        (
            'il prodotto di solubilità resta lo stesso, perché è una costante',
            'Le costanti di equilibrio cambiano con la temperatura.',
        ),
        (
            'il carbonato si decompone subito in ossido di calcio',
            'Quella reazione richiede temperature di centinaia di gradi.',
        ),
        ('l’acqua scioglie il carbonato depositato in precedenza', 'A caldo la solubilità del carbonato diminuisce.'),
    ],
)

m(
    'pc13-ione-comune',
    'effetto dello ione comune',
    [k('ione comune')],
    'media',
    110,
    [vs('km', MANT), v('ke', -16, -8), vs('c', [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1.0])],
    ['abs(c)'],
    f'{KSP}/c',
    f'risposta*c/({KSP})-1',
    'Un sale MX ha \\(K_\\mathrm{sp}='
    + KSPT
    + '\\). Quanto vale la sua solubilità in una soluzione che contiene già \\({{c}}\\ \\mathrm M\\) dell’anione X?',
    'L’anione disciolto fissa \\([\\mathrm X]\\simeq{{c}}\\ \\mathrm M\\), e la solubilità è la concentrazione del catione: \\(s=K_\\mathrm{sp}/{{c}}\\simeq'
    + sci('risposta')
    + '\\ \\mathrm{mol/L}\\), molto meno che in acqua pura.',
    format=fmt('mol/L'),
    distractors=[
        (f'sqrt({KSP})', 'Quella è la solubilità in acqua pura; lo ione comune la riduce.'),
        (f'{KSP}*c', 'Si divide per la concentrazione dello ione comune.'),
        (f'{KSP}/(c*c)', 'Lo ione comune compare con esponente uno nel prodotto di solubilità di MX.'),
        (
            f'sqrt({KSP}/c)',
            'Con \\([\\mathrm X]\\) fissato il prodotto di solubilità dà direttamente \\([\\mathrm M]\\).',
        ),
    ],
)

m(
    'pc13-ione-comune-2',
    'effetto dello ione comune',
    [k('ione comune')],
    'alta',
    120,
    [vs('km', MANT), v('ke', -12, -8), vs('c', [0.01, 0.02, 0.05, 0.1, 0.2, 0.5])],
    ['abs(c)'],
    f'{KSP}/(c*c)',
    f'risposta*c*c/({KSP})-1',
    'Il fluoruro di calcio, \\(\\mathrm{CaF_2}\\), ha \\(K_\\mathrm{sp}='
    + KSPT
    + '\\). Quanto vale la sua solubilità in fluoruro di sodio \\({{c}}\\ \\mathrm M\\)?',
    'Il fluoruro disciolto fissa \\([\\mathrm{F^-}]\\simeq{{c}}\\ \\mathrm M\\), e \\(s=[\\mathrm{Ca^{2+}}]=K_\\mathrm{sp}/[\\mathrm{F^-}]^2\\simeq'
    + sci('risposta')
    + '\\ \\mathrm{mol/L}\\).',
    format=fmt('mol/L'),
    distractors=[
        (f'{KSP}/c', 'Il fluoruro entra al quadrato nel prodotto di solubilità.'),
        (f'pow({KSP}/4,1/3)', 'Quella è la solubilità in acqua pura.'),
        (f'{KSP}/(4*c*c)', 'Il fluoruro è fissato dal sale di sodio: \\([\\mathrm{F^-}]={{c}}\\ \\mathrm M\\).'),
        (f'{KSP}/(2*c*c)', 'Il fluoruro è fissato dal sale di sodio: \\([\\mathrm{F^-}]={{c}}\\ \\mathrm M\\).'),
    ],
)

m(
    'pc13-quoziente',
    'quoziente di reazione e precipitazione',
    [k('quoziente di reazione')],
    'media',
    110,
    [vs('c1m', [1.0, 2.0, 4.0, 5.0, 6.0, 8.0]), v('c1e', -6, -2), vs('c2m', [1.0, 2.0, 3.0, 5.0]), v('c2e', -6, -2)],
    ['abs(c1m)'],
    'c1m*pow(10,c1e)*c2m*pow(10,c2e)/4',
    'risposta*4/(c1m*pow(10,c1e)*c2m*pow(10,c2e))-1',
    'Si mescolano volumi uguali di nitrato d’argento \\({{c1m}}\\cdot10^{{{c1e}}}\\ \\mathrm M\\) e di cloruro di sodio \\({{c2m}}\\cdot10^{{{c2e}}}\\ \\mathrm M\\). Quanto vale il quoziente di reazione \\(Q=[\\mathrm{Ag^+}][\\mathrm{Cl^-}]\\) subito dopo il mescolamento?',
    'Il mescolamento raddoppia il volume e dimezza ciascuna concentrazione: \\(Q\\simeq'
    + sci('risposta')
    + '\\). Se supera il prodotto di solubilità, \\(1{,}77\\cdot10^{-10}\\), il cloruro d’argento precipita.',
    format=fmt(),
    distractors=[
        ('c1m*pow(10,c1e)*c2m*pow(10,c2e)', 'Il mescolamento dimezza le due concentrazioni.'),
        ('c1m*pow(10,c1e)*c2m*pow(10,c2e)/2', 'Si dimezzano entrambe le concentrazioni.'),
        ('c1m*pow(10,c1e)*c2m*pow(10,c2e)*4', 'Il mescolamento diluisce le soluzioni.'),
        ('(c1m*pow(10,c1e)+c2m*pow(10,c2e))/2', 'Il quoziente è il prodotto delle concentrazioni.'),
    ],
)

m(
    'pc13-frazionata',
    'precipitazione frazionata',
    [k('precipitazione frazionata')],
    'alta',
    120,
    [vs('km', MANT), v('ke', -17, -9), vs('c', [0.001, 0.005, 0.01, 0.02, 0.05, 0.1])],
    ['abs(c)'],
    f'{KSP}/c',
    f'risposta*c/({KSP})-1',
    'Una soluzione contiene \\({{c}}\\ \\mathrm M\\) di un anione X, che con l’argento forma il sale AgX con \\(K_\\mathrm{sp}='
    + KSPT
    + '\\). A quale concentrazione di ione argento comincia la precipitazione?',
    'Il sale comincia a precipitare quando \\([\\mathrm{Ag^+}][\\mathrm X]\\) raggiunge il prodotto di solubilità: \\([\\mathrm{Ag^+}]=K_\\mathrm{sp}/{{c}}\\simeq'
    + sci('risposta')
    + '\\ \\mathrm M\\). Precipita per primo il sale che richiede meno argento.',
    format=fmt('M'),
    distractors=[
        (f'sqrt({KSP})', 'Quella è la concentrazione in una soluzione satura del solo sale.'),
        (f'{KSP}*c', 'Si divide il prodotto di solubilità per la concentrazione dell’anione.'),
        (f'sqrt({KSP}/c)', 'Per un sale AgX l’argento entra con esponente uno.'),
        (f'c/({KSP})', 'Il rapporto è rovesciato.'),
    ],
)

m(
    'pc13-acidi',
    'solubilità e acidità',
    [k('solubilità e acidità')],
    'base',
    70,
    [v('pH', 1, 4), v('ctx', 1, 6)],
    ['abs(pH)'],
    '1',
    '0',
    'Un campione di idrossido di magnesio, poco solubile, viene messo in una soluzione a pH \\({{pH}}\\) (esempio \\({{ctx}}\\)). Che cosa accade?',
    'Gli ioni idrogeno sottraggono gli ioni idrossido all’equilibrio di solubilità, formando acqua: altro solido si scioglie. Per questo gli antiacidi a base di idrossido di magnesio sciolgono nello stomaco.',
    choices=[
        ('si scioglie, perché l’acido sottrae gli ioni idrossido', None),
        (
            'resta indisciolto, perché il prodotto di solubilità è piccolo',
            'L’acido sposta l’equilibrio sottraendo un prodotto.',
        ),
        (
            'precipita di più, per l’effetto dello ione comune',
            'Lo ione idrogeno non è comune all’idrossido di magnesio.',
        ),
        (
            'si scioglie soltanto in ambiente basico',
            'In ambiente basico gli ioni idrossido in più ne riducono la solubilità.',
        ),
        ('si trasforma in magnesio metallico', 'La reazione con l’acido dà ioni magnesio e acqua.'),
    ],
)

m(
    'pc13-complessi',
    'ioni complessi',
    [k('ioni complessi')],
    'alta',
    110,
    [vs('km', [1.0, 1.5, 1.8, 2.5, 5.0, 8.0]), v('ke', -13, -9), vs('fm', [1.0, 1.6, 2.0, 5.0]), v('fe', 5, 9)],
    ['abs(km)'],
    'km*pow(10,ke)*fm*pow(10,fe)',
    'risposta/(km*pow(10,ke)*fm*pow(10,fe))-1',
    'Un sale d’argento poco solubile ha \\(K_\\mathrm{sp}='
    + KSPT
    + '\\), e lo ione argento forma con l’ammoniaca un complesso con costante di formazione \\(K_\\mathrm f={{fm}}\\cdot10^{{{fe}}}\\). Quanto vale la costante dell’equilibrio complessivo di dissoluzione in ammoniaca?',
    'Sommando le due reazioni le costanti si moltiplicano: \\(K=K_\\mathrm{sp}K_\\mathrm f\\simeq'
    + sci('risposta')
    + '\\). Il complesso sottrae ioni argento all’equilibrio di solubilità, e altro sale si scioglie.',
    format=fmt(),
    distractors=[
        ('km*pow(10,ke)/(fm*pow(10,fe))', 'Le reazioni si sommano: le costanti si moltiplicano.'),
        ('fm*pow(10,fe)/(km*pow(10,ke))', 'Le reazioni si sommano: le costanti si moltiplicano.'),
        ('km*pow(10,ke)', 'Quella è la sola costante di solubilità.'),
        ('fm*pow(10,fe)', 'Quella è la sola costante di formazione.'),
    ],
)

m(
    'pc13-analisi',
    'analisi qualitativa dei cationi',
    [k('analisi qualitativa')],
    'base',
    70,
    [v('V', 1, 10), v('c', 1, 6)],
    ['abs(V)'],
    '1',
    '0',
    'A una soluzione incognita si aggiungono \\({{V}}\\ \\mathrm{mL}\\) di acido cloridrico \\({{c}}\\ \\mathrm M\\), e si forma un precipitato bianco. Quali cationi possono esserne la causa?',
    'L’acido cloridrico fa precipitare i soli cloruri poco solubili: quelli di argento, piombo e mercurio(I). È il primo gruppo dell’analisi qualitativa.',
    choices=[
        ('argento, piombo o mercurio(I)', None),
        ('sodio o potassio', 'I cloruri dei metalli alcalini sono solubili.'),
        ('bario o calcio', 'I loro cloruri sono solubili; precipitano come solfati o carbonati.'),
        ('ammonio', 'I sali di ammonio sono solubili.'),
        ('qualunque catione, perché tutti i cloruri sono poco solubili', 'La maggior parte dei cloruri è solubile.'),
    ],
)

m(
    'pc13-coppie-ioniche',
    'coppie ioniche e attività',
    [k('coppie ioniche')],
    'alta',
    90,
    [v('sc', 4, 9), v('ctx', 1, 4)],
    ['abs(sc)'],
    '1',
    '0',
    'Per il solfato di calcio la solubilità calcolata dal prodotto di solubilità vale circa \\({{sc}}\\cdot10^{-3}\\ \\mathrm{mol/L}\\), mentre quella misurata è quasi doppia (esempio \\({{ctx}}\\)). Quale fenomeno spiega la differenza?',
    'Una parte degli ioni disciolti resta associata in coppie neutre, che contano nella solubilità misurata ma non nel prodotto di solubilità; inoltre le attrazioni fra ioni riducono le attività rispetto alle concentrazioni.',
    choices=[
        ('una parte del sale disciolto forma coppie ioniche neutre', None),
        (
            'il prodotto di solubilità del solfato di calcio cresce sciogliendolo',
            'Il prodotto di solubilità è una costante a temperatura fissata.',
        ),
        ('l’effetto dello ione comune', 'In acqua pura non c’è alcuno ione comune aggiunto.'),
        ('l’evaporazione dell’acqua durante la misura', 'Il fenomeno riguarda gli ioni in soluzione.'),
        ('la precipitazione frazionata', 'Nella soluzione c’è un solo sale.'),
    ],
    avanzato=True,
)

m(
    'pc13-ordini',
    'ordini di grandezza',
    [k('ordini di grandezza'), k('solubilità molare')],
    'media',
    100,
    [vs('km', MANT), v('ke', -17, -5)],
    ['abs(km)'],
    'floor(log10(sqrt(km*pow(10,ke))*6.02e23))',
    'risposta-floor(log10(sqrt(km*pow(10,ke))*6.02e23))',
    'Un sale MX ha \\(K_\\mathrm{sp}='
    + KSPT
    + '\\). Qual è l’ordine di grandezza del numero di cationi disciolti in un litro della sua soluzione satura?',
    'La solubilità è \\(\\sqrt{K_\\mathrm{sp}}\\) moli al litro; per la costante di Avogadro dà circa \\(10^{{{risposta}}}\\) cationi.',
    format='\\(10^{{{valore}}}\\)',
    distractors=[
        (
            'floor(log10(sqrt(km*pow(10,ke))*6.02e23))+1',
            'Il conto va rifatto con la radice del prodotto di solubilità.',
        ),
        ('floor(log10(km*pow(10,ke)*6.02e23))', 'La solubilità è la radice quadrata del prodotto di solubilità.'),
        ('floor(log10(sqrt(km*pow(10,ke))))', 'Quella è la solubilità in moli al litro.'),
        (
            'floor(log10(sqrt(km*pow(10,ke))*6.02e23))-1',
            'Il conto va rifatto con la radice del prodotto di solubilità.',
        ),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('chemistry-13')
