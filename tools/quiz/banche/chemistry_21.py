# Banca di chemistry-21 «Acidi, basi e pH» (2.4.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('chemistry-21')
k = lambda *p: cerca(C, *p)

B = Banca('chemistry-21', 70, 'Chimica', 'base', 'Acidi, basi e pH · modelli parametrici')
m = B.modello


def e(x):
    return f'(1-min(1,abs({x})))'


def sci(x='valore', d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


MANT = [1.0, 1.5, 2.0, 2.5, 3.0, 4.0, 5.0, 6.0, 7.5, 8.0]
CT = '{{cm}}\\cdot10^{{{ce}}}'
CC = 'cm*pow(10,ce)'
PH = 'Il pH è il logaritmo decimale cambiato di segno della concentrazione dello ione ossonio.'

m(
    'pc21-arrhenius',
    'acidi e basi secondo Arrhenius',
    [k('Arrhenius')],
    'base',
    60,
    [v('c', 0.01, 1.0, 0.01)],
    ['abs(c)'],
    '1',
    '0',
    'Secondo Arrhenius, che cosa rende acida una soluzione \\({{c}}\\ \\mathrm M\\) di acido cloridrico?',
    'Per Arrhenius un acido è una sostanza che in acqua libera ioni idrogeno, e una base una sostanza che libera ioni idrossido.',
    choices=[
        ('l’acido libera in acqua ioni idrogeno', None),
        ('l’acido libera in acqua ioni idrossido', 'Gli ioni idrossido caratterizzano le basi.'),
        ('l’acido accetta una coppia di elettroni', 'Quella è la definizione di Lewis.'),
        ('l’acido contiene ossigeno', 'L’acido cloridrico non contiene ossigeno ed è acido.'),
        (
            'l’acido aumenta la conducibilità dell’acqua con elettroni liberi',
            'In soluzione la corrente è portata dagli ioni.',
        ),
    ],
)

m(
    'pc21-bronsted',
    'acidi e basi secondo Brønsted e Lowry',
    [k('Brønsted'), k('coppie coniugate')],
    'base',
    70,
    [v('c', 0.01, 1.0, 0.01)],
    ['abs(c)'],
    '1',
    '0',
    'In una soluzione \\({{c}}\\ \\mathrm M\\) di ammoniaca avviene \\(\\mathrm{NH_3}+\\mathrm{H_2O}\\rightleftharpoons\\mathrm{NH_4^+}+\\mathrm{OH^-}\\). Quale ruolo ha l’acqua secondo Brønsted e Lowry?',
    'L’acqua cede un protone all’ammoniaca: è l’acido, e diventa la sua base coniugata, lo ione idrossido. L’ammoniaca è la base, e diventa lo ione ammonio.',
    choices=[
        ('acido, perché cede un protone all’ammoniaca', None),
        ('base, perché accetta un protone', 'In questa reazione l’acqua perde un protone.'),
        ('solvente inerte, senza ruolo acido-base', 'L’acqua partecipa alla reazione cedendo un protone.'),
        ('base coniugata dello ione ammonio', 'La base coniugata dello ione ammonio è l’ammoniaca.'),
        ('acido di Lewis, perché accetta elettroni', 'L’acqua qui cede un protone.'),
    ],
)

m(
    'pc21-coniugata',
    'coppie coniugate',
    [k('coppie coniugate')],
    'base',
    70,
    [v('ctx', 1, 25)],
    ['abs(ctx)'],
    '1',
    '0',
    'Una forma dell’acido fosforico cede un protone all’acqua (esempio \\({{ctx}}\\)). Qual è la sua base coniugata?',
    'La base coniugata è la specie che resta dopo la cessione di un protone: un idrogeno in meno e una carica negativa in più.',
    choices=[
        ('la specie con un idrogeno in meno e una carica negativa in più', None),
        ('la specie con un idrogeno in più e una carica negativa in meno', 'Quello è l’acido coniugato.'),
        ('lo ione idrossido', 'Lo ione idrossido è la base coniugata dell’acqua.'),
        ('l’acqua', 'L’acqua che riceve il protone diventa ione ossonio.'),
        ('la stessa specie, perché il fosfato non cambia', 'Cedendo un protone la specie cambia.'),
    ],
)

m(
    'pc21-lewis',
    'acidi e basi di Lewis',
    [k('Lewis')],
    'media',
    70,
    [v('t', -20, 40, 5), v('ctx', 1, 2)],
    ['abs(ctx)'],
    '1',
    '0',
    'A \\({{t}}\\ ^\\circ\\mathrm{C}\\) il trifluoruro di boro reagisce con l’ammoniaca formando \\(\\mathrm{F_3B{-}NH_3}\\) (esempio \\({{ctx}}\\)). Come si classifica il trifluoruro di boro?',
    'Il boro, con sei elettroni attorno, accetta la coppia solitaria dell’azoto: il trifluoruro di boro è un acido di Lewis, l’ammoniaca una base di Lewis.',
    choices=[
        ('acido di Lewis, perché accetta una coppia di elettroni', None),
        ('base di Lewis, perché cede una coppia di elettroni', 'La coppia viene dall’azoto dell’ammoniaca.'),
        ('acido di Brønsted, perché cede un protone', 'Il trifluoruro di boro non ha idrogeni da cedere.'),
        ('base di Brønsted, perché accetta un protone', 'Nella reazione non si scambiano protoni.'),
        ('sale neutro', 'Il trifluoruro di boro è una molecola che accetta elettroni.'),
    ],
)

m(
    'pc21-kw',
    'prodotto ionico dell’acqua',
    [k('autoionizzazione')],
    'base',
    80,
    [vs('cm', MANT), v('ce', -13, -1)],
    ['abs(cm)'],
    f'1e-14/({CC})',
    f'risposta*{CC}-1e-14',
    'In una soluzione acquosa a \\(25\\ ^\\circ\\mathrm{C}\\) la concentrazione dello ione ossonio vale \\('
    + CT
    + '\\ \\mathrm M\\). Quanto vale quella dello ione idrossido?',
    'Il prodotto ionico dell’acqua vale \\(K_\\mathrm w=1{,}0\\cdot10^{-14}\\): \\([\\mathrm{OH^-}]=K_\\mathrm w/[\\mathrm{H_3O^+}]\\simeq'
    + sci('risposta')
    + '\\ \\mathrm M\\).',
    format='\\(' + sci() + '\\ \\mathrm M\\)',
    distractors=[
        (CC, 'Le due concentrazioni sono uguali soltanto nelle soluzioni neutre.'),
        (f'1e-7/({CC})', 'Il prodotto delle due concentrazioni vale \\(10^{-14}\\).'),
        (f'1e-14*{CC}', 'Il prodotto ionico si divide per la concentrazione nota.'),
        (f'1e-14/({CC})*10', 'Il conto va rifatto con \\(K_\\mathrm w=1{,}0\\cdot10^{-14}\\).'),
    ],
)

KW = f'(1.1e-15*{e("i")}+1.0e-14*{e("i-1")}+2.4e-14*{e("i-2")}+5.5e-14*{e("i-3")}+5.6e-13*{e("i-4")})'
TW = f'(0*{e("i")}+25*{e("i-1")}+37*{e("i-2")}+50*{e("i-3")}+100*{e("i-4")})'
m(
    'pc21-kw-temperatura',
    'prodotto ionico e temperatura',
    [k('dipendenza del prodotto ionico'), k('neutralità')],
    'media',
    90,
    [v('i', 0, 4), v('ctx', 1, 5)],
    ['abs(ctx)'],
    f'-log10(sqrt({KW}))',
    f'risposta+log10(sqrt({KW}))',
    'A \\('
    + '{{'
    + TW
    + '}}'
    + '\\ ^\\circ\\mathrm{C}\\) il prodotto ionico dell’acqua vale \\('
    + sci(KW, 1)
    + '\\) (esempio \\({{ctx}}\\)). Quale pH ha l’acqua pura a quella temperatura?',
    'Nell’acqua pura \\([\\mathrm{H_3O^+}]=[\\mathrm{OH^-}]=\\sqrt{K_\\mathrm w}\\), e il pH vale \\({{risposta|2}}\\). L’acqua resta neutra, perché le due concentrazioni sono uguali, anche se il pH è diverso da 7.',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('7', 'Il valore 7 vale soltanto a 25 °C.'),
        (f'-log10({KW})', 'Quello è il p\\(K_\\mathrm w\\); nell’acqua pura il pH è la sua metà.'),
        (f'-log10({KW})/4', 'Nell’acqua pura il pH è la metà di p\\(K_\\mathrm w\\).'),
        (f'14+log10(sqrt({KW}))', 'Si usa il prodotto ionico alla temperatura data.'),
    ],
)

m(
    'pc21-ph',
    'pH e pOH',
    [k('pH e pOH')],
    'base',
    80,
    [vs('cm', MANT), v('ce', -13, -1)],
    ['abs(cm)'],
    f'-log10({CC})',
    f'risposta+log10({CC})',
    'Una soluzione a \\(25\\ ^\\circ\\mathrm{C}\\) ha \\([\\mathrm{H_3O^+}]='
    + CT
    + '\\ \\mathrm M\\). Quanto vale il suo pH?',
    'Si ha \\(\\mathrm{pH}=-\\log_{10}[\\mathrm{H_3O^+}]\\simeq{{risposta|2}}\\); il pOH vale \\(14-\\mathrm{pH}\\).',
    format='\\({{valore|2}}\\)',
    distractors=[
        (f'log10({CC})', 'Il logaritmo va cambiato di segno.'),
        (f'14+log10({CC})', 'Quello è il pOH della soluzione.'),
        (f'-ln({CC})', 'Il pH usa il logaritmo decimale.'),
        ('-ce', 'Anche la mantissa conta nel logaritmo.'),
    ],
)

m(
    'pc21-forte-acido',
    'acidi forti',
    [k('acidi e basi forti')],
    'base',
    80,
    [vs('cm', MANT), v('ce', -6, 0)],
    [f'min(1,max(0,(1.0001-{CC})*1000))'],
    f'-log10({CC})',
    f'risposta+log10({CC})',
    'Quale pH ha una soluzione \\(' + CT + '\\ \\mathrm M\\) di acido nitrico, un acido forte?',
    'Un acido forte è completamente ionizzato: \\([\\mathrm{H_3O^+}]='
    + CT
    + '\\ \\mathrm M\\), e \\(\\mathrm{pH}\\simeq{{risposta|2}}\\).',
    format='\\({{valore|2}}\\)',
    distractors=[
        (f'14+log10({CC})', 'Quello sarebbe il pH di una base forte della stessa concentrazione.'),
        (f'-log10(sqrt(1e-5*{CC}))', 'Quello vale per un acido debole; l’acido nitrico è forte.'),
        (f'-log10({CC})+1', PH),
        (f'-log10(2*{CC})', 'L’acido nitrico cede un solo protone.'),
    ],
)

m(
    'pc21-forte-base',
    'basi forti',
    [k('acidi e basi forti'), k('pH e pOH')],
    'base',
    80,
    [vs('cm', MANT), v('ce', -6, 0)],
    [f'min(1,max(0,(1.0001-{CC})*1000))'],
    f'14+log10({CC})',
    f'risposta-14-log10({CC})',
    'Quale pH ha a \\(25\\ ^\\circ\\mathrm{C}\\) una soluzione \\('
    + CT
    + '\\ \\mathrm M\\) di idrossido di sodio, una base forte?',
    'La base forte è completamente dissociata: \\([\\mathrm{OH^-}]='
    + CT
    + '\\ \\mathrm M\\), \\(\\mathrm{pOH}\\simeq{{-log10(cm*pow(10,ce))|2}}\\) e \\(\\mathrm{pH}=14-\\mathrm{pOH}\\simeq{{risposta|2}}\\).',
    format='\\({{valore|2}}\\)',
    distractors=[
        (f'-log10({CC})', 'Quello è il pOH della soluzione.'),
        (f'14-log10({CC})', 'Il pOH è il logaritmo cambiato di segno.'),
        (f'7+log10({CC})', 'pH e pOH sommano 14.'),
        (f'14+log10(2*{CC})', 'L’idrossido di sodio libera un solo ione idrossido.'),
    ],
)

KA = 'ka*pow(10,kae)'
m(
    'pc21-debole',
    'acidi deboli e costante di acidità',
    [k('acidi deboli')],
    'media',
    100,
    [vs('ka', [1.0, 1.8, 3.5, 4.5, 6.3, 7.2]), v('kae', -7, -4), vs('c', [0.01, 0.05, 0.1, 0.2, 0.5, 1.0])],
    [f'min(1,max(0,(0.05-sqrt({KA}/c))*1000))'],
    f'-log10(sqrt({KA}*c))',
    f'risposta+log10(sqrt({KA}*c))',
    'Un acido debole ha \\(K_\\mathrm a={{ka}}\\cdot10^{{{kae}}}\\). Quale pH ha una sua soluzione \\({{c}}\\ \\mathrm M\\), trascurando la frazione ionizzata rispetto a \\({{c}}\\)?',
    'Con la frazione ionizzata piccola \\([\\mathrm{H_3O^+}]\\simeq\\sqrt{K_\\mathrm ac}\\simeq'
    + sci(f'sqrt({KA}*c)')
    + '\\ \\mathrm M\\), e \\(\\mathrm{pH}\\simeq{{risposta|2}}\\).',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('-log10(c)', 'Quello sarebbe il pH di un acido forte: un acido debole si ionizza poco.'),
        (f'-log10({KA}*c)', 'Va estratta la radice: \\([\\mathrm{H_3O^+}]^2=K_\\mathrm ac\\).'),
        (f'-log10(sqrt({KA}/c))', 'Sotto la radice va il prodotto \\(K_\\mathrm ac\\).'),
        (f'-log10({KA})', 'Quello è il p\\(K_\\mathrm a\\); manca la concentrazione.'),
    ],
)

m(
    'pc21-ionizzazione',
    'frazione ionizzata',
    [k('acidi deboli'), k('diluizione e pH')],
    'media',
    90,
    [vs('ka', [1.0, 1.8, 3.5, 4.5, 6.3, 7.2]), v('kae', -7, -4), vs('c', [0.01, 0.05, 0.1, 0.2, 0.5, 1.0])],
    [f'min(1,max(0,(0.05-sqrt({KA}/c))*1000))'],
    f'sqrt({KA}/c)*100',
    f'risposta-sqrt({KA}/c)*100',
    'Un acido debole ha \\(K_\\mathrm a={{ka}}\\cdot10^{{{kae}}}\\). Quale percentuale delle sue molecole è ionizzata in una soluzione \\({{c}}\\ \\mathrm M\\)?',
    'La frazione ionizzata è \\(\\sqrt{K_\\mathrm ac}/c=\\sqrt{K_\\mathrm a/c}\\), il \\({{risposta|2}}\\%\\). Diluendo la frazione cresce.',
    format='\\({{valore|2}}\\%\\)',
    distractors=[
        (f'sqrt({KA}*c)*100', 'La concentrazione degli ioni va divisa per la concentrazione dell’acido.'),
        (f'{KA}/c*100', 'Va estratta la radice.'),
        ('100', 'Un acido debole si ionizza soltanto in parte.'),
        (f'sqrt({KA}/c)*1000', 'Il conto va rifatto: la percentuale è la frazione per cento.'),
    ],
)

KB = 'kb*pow(10,kbe)'
m(
    'pc21-base-debole',
    'basi deboli e costante di basicità',
    [k('basi deboli')],
    'media',
    100,
    [vs('kb', [1.0, 1.8, 4.4, 5.6, 6.4]), v('kbe', -7, -4), vs('c', [0.01, 0.05, 0.1, 0.2, 0.5])],
    [f'min(1,max(0,(0.05-sqrt({KB}/c))*1000))'],
    f'14+log10(sqrt({KB}*c))',
    f'risposta-14-log10(sqrt({KB}*c))',
    'Una base debole ha \\(K_\\mathrm b={{kb}}\\cdot10^{{{kbe}}}\\). Quale pH ha a \\(25\\ ^\\circ\\mathrm{C}\\) una sua soluzione \\({{c}}\\ \\mathrm M\\)?',
    'Con la frazione protonata piccola \\([\\mathrm{OH^-}]\\simeq\\sqrt{K_\\mathrm bc}\\), \\(\\mathrm{pOH}\\simeq{{-log10(sqrt(kb*pow(10,kbe)*c))|2}}\\) e \\(\\mathrm{pH}\\simeq{{risposta|2}}\\).',
    format='\\({{valore|2}}\\)',
    distractors=[
        (f'-log10(sqrt({KB}*c))', 'Quello è il pOH della soluzione.'),
        ('14+log10(c)', 'Quello sarebbe il pH di una base forte.'),
        (f'14+log10({KB}*c)', 'Va estratta la radice.'),
        (f'7+log10(sqrt({KB}*c))', 'pH e pOH sommano 14.'),
    ],
)

m(
    'pc21-ka-kb',
    'relazione fra Ka e Kb',
    [k('Ka e Kb')],
    'media',
    90,
    [vs('ka', [1.0, 1.8, 3.5, 4.5, 5.6, 6.3, 7.2]), v('kae', -11, -3)],
    ['abs(kae+7)'],
    f'1e-14/({KA})',
    f'risposta*{KA}-1e-14',
    'Un acido debole ha \\(K_\\mathrm a={{ka}}\\cdot10^{{{kae}}}\\). Quanto vale a \\(25\\ ^\\circ\\mathrm{C}\\) la costante di basicità della sua base coniugata?',
    'Per una coppia coniugata \\(K_\\mathrm aK_\\mathrm b=K_\\mathrm w\\): \\(K_\\mathrm b=10^{-14}/K_\\mathrm a\\simeq'
    + sci('risposta')
    + '\\). Più forte l’acido, più debole la sua base coniugata.',
    format='\\(' + sci() + '\\)',
    distractors=[
        (KA, 'La base coniugata ha una costante diversa da quella dell’acido.'),
        (f'1/({KA})', 'Il prodotto delle due costanti vale \\(K_\\mathrm w\\).'),
        (f'1e-14*{KA}', 'Si divide \\(K_\\mathrm w\\) per \\(K_\\mathrm a\\).'),
        (f'1e-7/({KA})', 'Il prodotto delle due costanti vale \\(10^{-14}\\).'),
    ],
)

m(
    'pc21-poliprotico',
    'acidi poliprotici',
    [k('poliprotici')],
    'alta',
    100,
    [vs('k2', [6.3, 4.7, 1.0, 5.6, 2.5]), v('e2', -11, -7), vs('c', [0.01, 0.05, 0.1, 0.5])],
    ['abs(c)'],
    'k2*pow(10,e2)',
    'risposta/(k2*pow(10,e2))-1',
    'In una soluzione \\({{c}}\\ \\mathrm M\\) di un acido diprotico \\(\\mathrm{H_2A}\\) la seconda costante vale \\(K_{\\mathrm a2}={{k2}}\\cdot10^{{{e2}}}\\), molto minore della prima. Quanto vale circa \\([\\mathrm{A^{2-}}]\\)?',
    'Lo ione ossonio viene quasi tutto dalla prima ionizzazione, e \\([\\mathrm{H_3O^+}]\\simeq[\\mathrm{HA^-}]\\): nella seconda costante le due concentrazioni si semplificano, e \\([\\mathrm{A^{2-}}]\\simeq K_{\\mathrm a2}='
    + sci('risposta')
    + '\\ \\mathrm M\\), indipendente da \\({{c}}\\).',
    format='\\(' + sci() + '\\ \\mathrm M\\)',
    distractors=[
        (
            'k2*pow(10,e2)*c',
            'Nella seconda costante \\([\\mathrm{H_3O^+}]\\) e \\([\\mathrm{HA^-}]\\) si semplificano.',
        ),
        ('sqrt(k2*pow(10,e2)*c)', 'La radice vale per la prima ionizzazione.'),
        ('c', 'Quasi tutto l’acido resta nelle forme più protonate.'),
        ('c/2', 'Il secondo protone si stacca pochissimo.'),
    ],
    avanzato=True,
)

m(
    'pc21-pioggia',
    'legge di Henry e pH della pioggia',
    [k('legge di Henry'), k('acidi poliprotici')],
    'media',
    110,
    [v('ppm', 280, 1000, 20)],
    ['abs(ppm)'],
    '-log10(sqrt(4.4e-7*0.034*ppm*1e-6))',
    'risposta+log10(sqrt(4.4e-7*0.034*ppm*1e-6))',
    'L’aria contiene \\({{ppm}}\\) parti per milione di anidride carbonica, cioè una pressione parziale di \\({{ppm}}\\cdot10^{-6}\\ \\mathrm{bar}\\). Con la costante di Henry di \\(0{,}034\\ \\mathrm{mol/(L\\,bar)}\\) e \\(K_{\\mathrm a1}=4{,}4\\cdot10^{-7}\\), quale pH ha la pioggia pulita?',
    'L’acqua scioglie \\(c=0{,}034\\cdot{{ppm}}\\cdot10^{-6}\\ \\mathrm{mol/L}\\) di anidride carbonica; trattata come acido debole dà \\([\\mathrm{H_3O^+}]\\simeq\\sqrt{K_{\\mathrm a1}c}\\), e \\(\\mathrm{pH}\\simeq{{risposta|2}}\\).',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('7', 'L’anidride carbonica disciolta rende la pioggia acida.'),
        ('-log10(0.034*ppm*1e-6)', 'L’acido carbonico è debole: si usa \\(\\sqrt{K_{\\mathrm a1}c}\\).'),
        ('-log10(4.4e-7*0.034*ppm*1e-6)', 'Va estratta la radice.'),
        ('-log10(sqrt(4.4e-7*0.034*ppm))', 'La pressione parziale va in bar: parti per milione per \\(10^{-6}\\).'),
    ],
)

m(
    'pc21-calcare',
    'equilibri dei carbonati',
    [k('carbonati')],
    'media',
    70,
    [v('p', 1, 10), v('ctx', 1, 3)],
    ['abs(p)'],
    '1',
    '0',
    'Acqua ricca di anidride carbonica attraversa per \\({{p}}\\) anni una roccia calcarea (esempio \\({{ctx}}\\)). Che cosa accade al carbonato di calcio?',
    'L’anidride carbonica disciolta trasforma il carbonato in idrogenocarbonato solubile: \\(\\mathrm{CaCO_3}+\\mathrm{CO_2}+\\mathrm{H_2O}\\rightleftharpoons\\mathrm{Ca^{2+}}+2\\,\\mathrm{HCO_3^-}\\). La roccia si scioglie; quando l’acqua perde anidride carbonica, il calcare si riforma, come nelle stalattiti.',
    choices=[
        ('si scioglie come idrogenocarbonato di calcio', None),
        ('precipita di più, per l’effetto dello ione comune', 'L’anidride carbonica sottrae ioni carbonato.'),
        ('resta inalterato, perché il carbonato è insolubile', 'Il carbonato reagisce con l’acido carbonico.'),
        ('si trasforma in ossido di calcio', 'Quella trasformazione richiede la cottura in fornace.'),
        ('si trasforma in solfato di calcio', 'Nell’acqua c’è anidride carbonica, senza composti dello zolfo.'),
    ],
)

m(
    'pc21-sale-acido',
    'sali che cambiano il pH',
    [k('sali che cambiano il pH')],
    'media',
    100,
    [vs('ka', [5.6, 2.3, 1.4, 1.0, 4.5, 7.4]), vs('kae', [-10, -9, -7, -6]), vs('c', [0.01, 0.05, 0.1, 0.2, 0.5, 1.0])],
    [f'min(1,max(0,(0.05-sqrt({KA}/c))*1000))'],
    f'-log10(sqrt({KA}*c))',
    f'risposta+log10(sqrt({KA}*c))',
    'Un sale ha l’anione spettatore e il catione acido debole, con \\(K_\\mathrm a={{ka}}\\cdot10^{{{kae}}}\\), come il cloruro di ammonio. Quale pH ha una sua soluzione \\({{c}}\\ \\mathrm M\\)?',
    'L’anione resta spettatore, il catione cede protoni all’acqua: \\([\\mathrm{H_3O^+}]\\simeq\\sqrt{K_\\mathrm ac}\\), e \\(\\mathrm{pH}\\simeq{{risposta|2}}\\). La soluzione è acida.',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('7', 'Il catione è un acido debole e rende acida la soluzione.'),
        (f'14+log10(sqrt({KA}*c))', 'Il catione è un acido: la soluzione è acida.'),
        ('-log10(c)', 'Il catione è un acido debole, poco ionizzato.'),
        (f'-log10({KA}*c)', 'Va estratta la radice.'),
    ],
)

m(
    'pc21-sale-tipo',
    'sali che cambiano il pH',
    [k('sali che cambiano il pH')],
    'base',
    70,
    [v('c', 0.01, 0.5, 0.01)],
    ['abs(c)'],
    '1',
    '0',
    'Una soluzione \\({{c}}\\ \\mathrm M\\) di acetato di sodio è acida, basica o neutra?',
    'Il sodio è uno ione spettatore; l’acetato, base coniugata di un acido debole, accetta protoni dall’acqua e libera ioni idrossido. La soluzione è basica.',
    choices=[
        ('basica, perché l’acetato è una base debole', None),
        ('neutra, perché è un sale', 'Un sale può cambiare il pH se uno dei suoi ioni reagisce con l’acqua.'),
        ('acida, perché viene dall’acido acetico', 'L’acetato è la base coniugata dell’acido acetico.'),
        ('acida, perché il sodio cede protoni', 'Lo ione sodio è uno spettatore.'),
        ('basica, perché il sodio libera ioni idrossido', 'Lo ione sodio è uno spettatore: conta l’acetato.'),
    ],
)

m(
    'pc21-indicatore',
    'indicatori e intervallo di viraggio',
    [k('indicatori')],
    'base',
    80,
    [v('pk', 3.0, 10.0, 0.1)],
    ['abs(pk)'],
    'pk-1',
    'risposta-pk+1',
    'Un indicatore acido-base ha \\(\\mathrm pK_\\mathrm a={{pk}}\\). A quale pH comincia, in prima approssimazione, il suo intervallo di viraggio?',
    'L’occhio vede un solo colore quando una forma è almeno dieci volte più abbondante dell’altra: il viraggio occupa circa due unità di pH centrate sul \\(\\mathrm pK_\\mathrm a\\), da \\({{pk-1}}\\) a \\({{pk+1}}\\).',
    format='\\({{valore|1}}\\)',
    distractors=[
        ('pk', 'Quello è il centro dell’intervallo.'),
        ('pk+1', 'Quello è l’estremo superiore dell’intervallo.'),
        ('pk-2', 'L’intervallo copre circa un’unità per parte.'),
        ('14-pk', 'Il viraggio si legge sul \\(\\mathrm pK_\\mathrm a\\) dell’indicatore.'),
    ],
)

m(
    'pc21-elettrodo',
    'misura del pH',
    [k('elettrodo a vetro')],
    'base',
    70,
    [v('pH', 2.0, 12.0, 0.5), v('ctx', 1, 2)],
    ['abs(pH)'],
    '1',
    '0',
    'Un pH-metro indica \\({{pH}}\\) con due decimali (esempio \\({{ctx}}\\)). Che cosa misura in realtà lo strumento?',
    'Il pH-metro misura la differenza di potenziale fra un elettrodo di vetro, sensibile allo ione ossonio, e un elettrodo di riferimento, e la converte in pH.',
    choices=[
        ('una differenza di potenziale fra un elettrodo di vetro e uno di riferimento', None),
        ('il colore della soluzione', 'Il colore si usa con gli indicatori.'),
        ('la temperatura della soluzione', 'La temperatura serve soltanto a correggere la misura.'),
        ('la massa degli ioni ossonio', 'Lo strumento misura una grandezza elettrica.'),
        ('la conducibilità totale della soluzione', 'La conducibilità dipende da tutti gli ioni presenti.'),
    ],
)

m(
    'pc21-neutralizzazione',
    'neutralizzazione e stechiometria',
    [k('neutralizzazione')],
    'media',
    110,
    [vs('ca', [0.05, 0.1, 0.2]), v('Va', 10, 50, 5), vs('cb', [0.05, 0.1, 0.2]), v('Vb', 5, 45, 5)],
    ['max(0,ca*Va-cb*Vb-0.01)'],
    '-log10((ca*Va-cb*Vb)/(Va+Vb))',
    'risposta+log10((ca*Va-cb*Vb)/(Va+Vb))',
    'Si mescolano \\({{Va}}\\ \\mathrm{mL}\\) di acido cloridrico \\({{ca}}\\ \\mathrm M\\) e \\({{Vb}}\\ \\mathrm{mL}\\) di idrossido di sodio \\({{cb}}\\ \\mathrm M\\). Quale pH ha la miscela?',
    'L’acido è in eccesso: restano \\({{ca*Va-cb*Vb}}\\ \\mathrm{mmol}\\) di ione ossonio in \\({{Va+Vb}}\\ \\mathrm{mL}\\), e \\(\\mathrm{pH}\\simeq{{risposta|2}}\\).',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('-log10(ca)', 'Una parte dell’acido è stata neutralizzata.'),
        ('-log10((ca*Va-cb*Vb)/Va)', 'Il volume della miscela comprende anche la base.'),
        ('7', 'L’acido è in eccesso.'),
        ('-log10(ca*Va-cb*Vb)', 'Le millimoli vanno divise per il volume in millilitri.'),
    ],
)

m(
    'pc21-diluizione',
    'diluizione e pH',
    [k('diluizione e pH')],
    'base',
    80,
    [vs('c', [0.5, 0.2, 0.1, 0.05, 0.02, 0.01, 0.005, 0.001]), vs('f', [10, 20, 50, 100, 1000])],
    ['min(1,max(0,(c/f-1e-6)*1e9))'],
    '-log10(c/f)',
    'risposta+log10(c/f)',
    'Una soluzione \\({{c}}\\ \\mathrm M\\) di acido cloridrico viene diluita \\({{f}}\\) volte. Quale pH ha la soluzione diluita?',
    'La concentrazione dello ione ossonio diventa \\({{c}}/{{f}}\\), e il pH cresce di \\(\\log_{10}{{f}}\\): \\(\\mathrm{pH}\\simeq{{risposta|2}}\\).',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('-log10(c)', 'Diluendo, la concentrazione dello ione ossonio diminuisce.'),
        ('-log10(c)*f', 'Il pH cresce di \\(\\log_{10}f\\), invece di moltiplicarsi.'),
        ('-log10(c*f)', 'Diluendo la concentrazione si divide.'),
        ('-log10(c)+f', 'Il pH cresce del logaritmo del fattore di diluizione.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('chemistry-21')
