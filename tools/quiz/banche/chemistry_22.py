# Banca di chemistry-22 «Soluzioni tampone» (2.4.0).
# Forza ionica e pH apparente, che chiedono le attività, sono avanzati.
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('chemistry-22')
k = lambda *p: cerca(C, *p)

B = Banca('chemistry-22', 71, 'Chimica', 'base', 'Soluzioni tampone · modelli parametrici')
m = B.modello


def sci(x='valore', d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


PKA = [3.15, 3.75, 4.20, 4.74, 6.35, 7.20, 9.25, 10.33]

m(
    'pc22-hh',
    'equazione di Henderson-Hasselbalch',
    [k('Henderson'), k('soluzione tampone'), k('coppia coniugata')],
    'base',
    90,
    [vs('pk', PKA), v('na', 0.02, 0.2, 0.02), v('nb', 0.02, 0.2, 0.02)],
    ['abs(na-nb)'],
    'pk+log10(nb/na)',
    'risposta-pk-log10(nb/na)',
    'Un tampone contiene, nello stesso volume, \\({{na}}\\ \\mathrm{mol}\\) di un acido debole con \\(\\mathrm pK_\\mathrm a={{pk}}\\) e \\({{nb}}\\ \\mathrm{mol}\\) della sua base coniugata. Quale pH ha?',
    'Con l’equazione di Henderson e Hasselbalch, \\(\\mathrm{pH}=\\mathrm pK_\\mathrm a+\\log_{10}([\\mathrm A^-]/[\\mathrm{HA}])={{pk}}+\\log_{10}({{nb}}/{{na}})\\simeq{{risposta|2}}\\).',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('pk+log10(na/nb)', 'Il rapporto è base coniugata diviso acido.'),
        ('pk', 'Il pH coincide con il pK\\(_\\mathrm a\\) soltanto con quantità uguali delle due forme.'),
        ('pk+nb/na', 'Il rapporto entra con il suo logaritmo.'),
        ('log10(nb/na)', 'Al logaritmo del rapporto va sommato il pK\\(_\\mathrm a\\).'),
    ],
)

m(
    'pc22-ione-comune',
    'effetto dello ione comune',
    [k('effetto dello ione comune'), k('costante di dissociazione')],
    'media',
    100,
    [
        vs('ka', [1.8, 4.5, 6.3, 7.2]),
        vs('kae', [-5, -4, -8]),
        vs('ca', [0.05, 0.1, 0.2, 0.5]),
        vs('cb', [0.05, 0.1, 0.2, 0.3, 0.5]),
    ],
    ['abs(ca-cb)'],
    'ka*pow(10,kae)*ca/cb',
    'risposta*cb-ka*pow(10,kae)*ca',
    'Una soluzione contiene un acido debole \\({{ca}}\\ \\mathrm M\\), con \\(K_\\mathrm a={{ka}}\\cdot10^{{{kae}}}\\), e il suo sale sodico \\({{cb}}\\ \\mathrm M\\). Quanto vale \\([\\mathrm{H_3O^+}]\\)?',
    'Lo ione comune sopprime quasi del tutto la ionizzazione dell’acido: \\([\\mathrm{H_3O^+}]=K_\\mathrm a[\\mathrm{HA}]/[\\mathrm A^-]\\simeq'
    + sci('risposta')
    + '\\ \\mathrm M\\).',
    format='\\(' + sci() + '\\ \\mathrm M\\)',
    distractors=[
        ('sqrt(ka*pow(10,kae)*ca)', 'Quella vale senza sale: lo ione comune riduce la ionizzazione.'),
        ('ka*pow(10,kae)*cb/ca', 'Il rapporto è acido diviso base coniugata.'),
        ('ka*pow(10,kae)', 'Il valore coincide con \\(K_\\mathrm a\\) soltanto con concentrazioni uguali.'),
        ('ka*pow(10,kae)*ca*cb', 'Le concentrazioni stanno in rapporto.'),
    ],
)

m(
    'pc22-pka',
    'pKa',
    [k('pKa'), k('costante di dissociazione')],
    'base',
    80,
    [vs('ka', [1.0, 1.5, 1.8, 2.5, 3.5, 4.5, 5.6, 6.3, 7.2, 8.0]), v('kae', -11, -2)],
    ['abs(ka)'],
    '-log10(ka*pow(10,kae))',
    'risposta+log10(ka*pow(10,kae))',
    'Un acido debole ha \\(K_\\mathrm a={{ka}}\\cdot10^{{{kae}}}\\). Quanto vale il suo \\(\\mathrm pK_\\mathrm a\\)?',
    'Il \\(\\mathrm pK_\\mathrm a\\) è il logaritmo decimale di \\(K_\\mathrm a\\) cambiato di segno: \\({{risposta|2}}\\). Un tampone con quell’acido lavora fra circa \\({{risposta-1|2}}\\) e \\({{risposta+1|2}}\\).',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('log10(ka*pow(10,kae))', 'Il logaritmo va cambiato di segno.'),
        ('-kae', 'Anche la mantissa conta nel logaritmo.'),
        ('14+log10(ka*pow(10,kae))', 'Quello è il pK\\(_\\mathrm b\\) della base coniugata.'),
        ('-ln(ka*pow(10,kae))', 'Si usa il logaritmo decimale.'),
    ],
)

m(
    'pc22-intervallo',
    'intervallo di tamponamento',
    [k('intervallo di tamponamento')],
    'base',
    70,
    [v('pH', 4.0, 10.0, 0.1)],
    ['min(1,max(0,(abs(pH-7.2)-0.1)*100))+min(1,max(0,(1.1-abs(pH-7.2))*100))-1'],
    '1',
    '0',
    'Serve un tampone a pH \\({{pH}}\\). Fra le coppie disponibili c’è quella dei fosfati, con \\(\\mathrm pK_\\mathrm a=7{,}20\\). È adatta?',
    'Un tampone lavora bene entro circa un’unità dal suo \\(\\mathrm pK_\\mathrm a\\), dove il rapporto fra le due forme sta fra 0,1 e 10: il pH richiesto cade in quell’intervallo.',
    choices=[
        ('sì, perché il pH richiesto dista meno di un’unità dal pK\\(_\\mathrm a\\)', None),
        (
            'no, perché il pH deve coincidere esattamente con il pK\\(_\\mathrm a\\)',
            'Il tampone funziona in un intervallo attorno al pK\\(_\\mathrm a\\).',
        ),
        ('no, perché i fosfati tamponano soltanto a pH acido', 'La coppia dei fosfati tampona attorno a 7,2.'),
        (
            'sì, perché qualunque tampone funziona a qualunque pH',
            'Lontano dal pK\\(_\\mathrm a\\) una delle due forme quasi manca.',
        ),
        ('no, perché serve un acido forte', 'Un tampone richiede un acido debole e la sua base coniugata.'),
    ],
)

m(
    'pc22-rapporto',
    'preparazione di un tampone',
    [k('preparazione di un tampone')],
    'media',
    90,
    [vs('pk', PKA), v('d', -0.9, 0.9, 0.1)],
    ['abs(d)'],
    'pow(10,d)',
    'risposta-pow(10,d)',
    'Si vuole un tampone a pH \\({{pk+d}}\\) con un acido debole di \\(\\mathrm pK_\\mathrm a={{pk}}\\). Quale rapporto fra base coniugata e acido serve?',
    'Da \\(\\mathrm{pH}=\\mathrm pK_\\mathrm a+\\log_{10}([\\mathrm A^-]/[\\mathrm{HA}])\\) il rapporto vale \\(10^{\\mathrm{pH}-\\mathrm pK_\\mathrm a}=10^{{{d}}}\\simeq{{risposta|2}}\\).',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('pow(10,-d)', 'Quello è il rapporto fra acido e base coniugata.'),
        ('d', 'La differenza fra pH e pK\\(_\\mathrm a\\) è il logaritmo del rapporto.'),
        ('1+d', 'Il rapporto è una potenza di dieci.'),
        ('pow(10,d)*10', 'Il rapporto è \\(10^{\\mathrm{pH}-\\mathrm pK_\\mathrm a}\\).'),
    ],
)

m(
    'pc22-preparazione',
    'preparazione di un tampone',
    [k('preparazione di un tampone')],
    'alta',
    120,
    [
        vs('d', [-0.5, -0.3, -0.2, 0.2, 0.3, 0.5, 0.7]),
        v('na', 0.05, 0.5, 0.05),
        vs('M', [82.03, 136.08, 68.01, 141.96]),
    ],
    ['abs(na)'],
    'na*pow(10,d)*M',
    'risposta-na*pow(10,d)*M',
    'Un litro di soluzione contiene \\({{na}}\\ \\mathrm{mol}\\) di un acido debole. Per ottenere \\(\\mathrm{pH}-\\mathrm pK_\\mathrm a={{d}}\\), quanti grammi del sale della base coniugata, di massa molare \\({{M}}\\ \\mathrm{g/mol}\\), vanno sciolti?',
    'Il rapporto base su acido deve valere \\(10^{{{d}}}\\), cioè \\({{na}}\\cdot10^{{{d}}}\\simeq{{na*pow(10,d)|3}}\\ \\mathrm{mol}\\) di sale: \\({{risposta|1}}\\ \\mathrm g\\).',
    format='\\({{valore|1}}\\ \\mathrm g\\)',
    distractors=[
        ('na*pow(10,-d)*M', 'Il rapporto è base coniugata diviso acido.'),
        ('na*M', 'Con quantità uguali il pH coincide con il pK\\(_\\mathrm a\\).'),
        ('na*pow(10,d)', 'Quelle sono le moli; servono i grammi.'),
        ('na*(1+d)*M', 'Il rapporto è una potenza di dieci.'),
    ],
)

m(
    'pc22-acido-forte',
    'aggiunta di acido forte',
    [k('aggiunta di acido forte')],
    'media',
    110,
    [vs('pk', PKA), v('n0', 0.05, 0.2, 0.05), v('x', 0.005, 0.04, 0.005)],
    ['max(0,n0-x-0.001)'],
    'pk+log10((n0-x)/(n0+x))',
    'risposta-pk-log10((n0-x)/(n0+x))',
    'Un litro di tampone contiene \\({{n0}}\\ \\mathrm{mol}\\) di acido debole, con \\(\\mathrm pK_\\mathrm a={{pk}}\\), e \\({{n0}}\\ \\mathrm{mol}\\) di base coniugata. Si aggiungono \\({{x}}\\ \\mathrm{mol}\\) di acido cloridrico, in volume trascurabile. Quale pH si raggiunge?',
    'L’acido forte reagisce con la base coniugata: restano \\({{n0-x}}\\ \\mathrm{mol}\\) di base e \\({{n0+x}}\\ \\mathrm{mol}\\) di acido, e \\(\\mathrm{pH}={{pk}}+\\log_{10}({{n0-x}}/{{n0+x}})\\simeq{{risposta|2}}\\).',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('-log10(x)', 'Quello sarebbe il pH dell’acido in acqua pura; il tampone lo neutralizza.'),
        ('pk', 'L’acido aggiunto cambia il rapporto fra le due forme.'),
        ('pk+log10((n0+x)/(n0-x))', 'L’acido forte consuma la base coniugata e abbassa il pH.'),
        ('pk-x', 'Il pH cambia con il logaritmo del rapporto.'),
    ],
)

m(
    'pc22-base-forte',
    'aggiunta di base forte',
    [k('aggiunta di base forte')],
    'media',
    110,
    [vs('pk', PKA), v('n0', 0.05, 0.2, 0.05), v('x', 0.005, 0.04, 0.005)],
    ['max(0,n0-x-0.001)'],
    'pk+log10((n0+x)/(n0-x))',
    'risposta-pk-log10((n0+x)/(n0-x))',
    'Un litro di tampone contiene \\({{n0}}\\ \\mathrm{mol}\\) di acido debole, con \\(\\mathrm pK_\\mathrm a={{pk}}\\), e \\({{n0}}\\ \\mathrm{mol}\\) di base coniugata. Si aggiungono \\({{x}}\\ \\mathrm{mol}\\) di idrossido di sodio, in volume trascurabile. Quale pH si raggiunge?',
    'La base forte reagisce con l’acido debole: restano \\({{n0-x}}\\ \\mathrm{mol}\\) di acido e \\({{n0+x}}\\ \\mathrm{mol}\\) di base coniugata, e \\(\\mathrm{pH}\\simeq{{risposta|2}}\\).',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('14+log10(x)', 'Quello sarebbe il pH della base in acqua pura; il tampone la neutralizza.'),
        ('pk', 'La base aggiunta cambia il rapporto fra le due forme.'),
        ('pk+log10((n0-x)/(n0+x))', 'La base forte consuma l’acido e alza il pH.'),
        ('pk+x', 'Il pH cambia con il logaritmo del rapporto.'),
    ],
)

m(
    'pc22-capacita',
    'capacità tamponante',
    [k('capacità tamponante')],
    'alta',
    110,
    [v('c', 0.01, 1.0, 0.01)],
    ['abs(c)'],
    '9*c/11',
    'risposta*11-9*c',
    'Un litro di tampone contiene \\({{c}}\\ \\mathrm{mol}\\) di acido debole e \\({{c}}\\ \\mathrm{mol}\\) di base coniugata. Quante moli di acido forte abbassano il pH di un’unità?',
    'Il pH scende di un’unità quando il rapporto base su acido diventa \\(0{,}1\\): \\((c-x)/(c+x)=0{,}1\\), da cui \\(x=9c/11\\simeq{{risposta|3}}\\ \\mathrm{mol}\\). Più concentrato il tampone, maggiore la sua capacità.',
    format='\\({{valore|3}}\\ \\mathrm{mol}\\)',
    distractors=[
        ('c', 'Con tutta la base consumata il pH crolla ben oltre un’unità.'),
        ('c/10', 'Il rapporto finale deve valere 0,1, e cambia sia la base sia l’acido.'),
        ('9*c/10', 'Anche l’acido cresce: \\((c-x)/(c+x)=0{,}1\\).'),
        ('c/11', 'Il conto va rifatto: \\((c-x)/(c+x)=0{,}1\\).'),
    ],
)

m(
    'pc22-diluizione',
    'diluizione di un tampone',
    [k('diluizione di un tampone')],
    'base',
    70,
    [vs('pk', PKA), v('f', 2, 10)],
    ['abs(f)'],
    '1',
    '0',
    'Un tampone con \\(\\mathrm pK_\\mathrm a={{pk}}\\) e quantità uguali delle due forme viene diluito \\({{f}}\\) volte con acqua. Che cosa accade?',
    'Il rapporto fra base coniugata e acido resta lo stesso, e il pH quasi non cambia; diminuiscono però le concentrazioni, e con esse la capacità tamponante.',
    choices=[
        ('il pH resta quasi lo stesso, ma la capacità tamponante diminuisce', None),
        ('il pH sale di \\(\\log_{10}{{f}}\\) unità', 'Quello accade diluendo un acido forte.'),
        (
            'il pH resta lo stesso e anche la capacità',
            'Con concentrazioni minori il tampone assorbe meno acido o base.',
        ),
        ('il tampone smette di funzionare', 'Il rapporto fra le due forme resta quello di prima.'),
        ('il pH diventa 7', 'Il pH di un tampone dipende dal rapporto fra le due forme.'),
    ],
)

m(
    'pc22-equivalenza',
    'punto di equivalenza',
    [k('punto di equivalenza'), k('titolazione acido-base')],
    'base',
    90,
    [v('Va', 10, 50, 5), v('ca', 0.05, 0.2, 0.01), vs('cb', [0.05, 0.1, 0.2])],
    ['abs(ca-cb)'],
    'ca*Va/cb',
    'risposta*cb-ca*Va',
    'Si titolano \\({{Va}}\\ \\mathrm{mL}\\) di acido acetico \\({{ca}}\\ \\mathrm M\\) con idrossido di sodio \\({{cb}}\\ \\mathrm M\\). Quanti millilitri di base servono per arrivare al punto di equivalenza?',
    'All’equivalenza le moli di base aggiunte uguagliano quelle di acido: \\(V={{ca}}\\cdot{{Va}}/{{cb}}\\simeq{{risposta|2}}\\ \\mathrm{mL}\\).',
    format='\\({{valore|2}}\\ \\mathrm{mL}\\)',
    distractors=[
        ('cb*Va/ca', 'Il rapporto delle concentrazioni è rovesciato.'),
        ('Va', 'Le due soluzioni hanno concentrazioni diverse.'),
        ('ca*Va/cb/2', 'Quello è il volume di semiequivalenza.'),
        ('ca*Va', 'Le millimoli vanno divise per la concentrazione della base.'),
    ],
)

m(
    'pc22-equivalenza-ph',
    'pH al punto di equivalenza',
    [k('punto di equivalenza'), k('curva di titolazione')],
    'alta',
    130,
    [vs('ka', [1.8, 1.4, 6.3, 4.5]), vs('kae', [-5, -4]), vs('c', [0.05, 0.1, 0.2])],
    ['abs(c)'],
    '14+log10(sqrt(1e-14/(ka*pow(10,kae))*c/2))',
    'risposta-14-log10(sqrt(1e-14/(ka*pow(10,kae))*c/2))',
    'Si titola un acido debole \\({{c}}\\ \\mathrm M\\), con \\(K_\\mathrm a={{ka}}\\cdot10^{{{kae}}}\\), con idrossido di sodio della stessa concentrazione. Quale pH ha la soluzione al punto di equivalenza?',
    'All’equivalenza c’è soltanto la base coniugata, a concentrazione \\({{c/2}}\\ \\mathrm M\\) perché il volume è raddoppiato; con \\(K_\\mathrm b=10^{-14}/K_\\mathrm a\\) si ha \\([\\mathrm{OH^-}]=\\sqrt{K_\\mathrm b\\,c/2}\\), e \\(\\mathrm{pH}\\simeq{{risposta|2}}\\), maggiore di 7.',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('7', 'La base coniugata di un acido debole rende basica la soluzione.'),
        (
            '14+log10(sqrt(1e-14/(ka*pow(10,kae))*c))',
            'Al punto di equivalenza il volume è raddoppiato e la concentrazione dimezzata.',
        ),
        ('-log10(ka*pow(10,kae))', 'Quello è il pH di semiequivalenza.'),
        ('-log10(sqrt(1e-14/(ka*pow(10,kae))*c/2))', 'Quello è il pOH della soluzione.'),
    ],
)

m(
    'pc22-semiequivalenza',
    'punto di semiequivalenza',
    [k('punto di semiequivalenza')],
    'media',
    90,
    [v('pH', 3.0, 10.0, 0.05)],
    ['abs(pH)'],
    'pow(10,-pH)',
    'risposta/pow(10,-pH)-1',
    'Nella titolazione di un acido debole con una base forte, a metà del volume di equivalenza, il pH vale \\({{pH}}\\). Quanto vale la costante di acidità dell’acido?',
    'A metà equivalenza acido e base coniugata sono in quantità uguali, e \\(\\mathrm{pH}=\\mathrm pK_\\mathrm a\\): \\(K_\\mathrm a=10^{-{{pH}}}\\simeq'
    + sci('risposta')
    + '\\).',
    format='\\(' + sci() + '\\)',
    distractors=[
        ('pow(10,pH-14)', 'Quella è la costante della base coniugata.'),
        ('pow(10,-pH/2)', 'A metà equivalenza il pH coincide con il pK\\(_\\mathrm a\\).'),
        ('pow(10,-2*pH)', 'A metà equivalenza il pH coincide con il pK\\(_\\mathrm a\\).'),
        ('pow(10,-pH)*2', 'A metà equivalenza le due forme sono in quantità uguali.'),
    ],
)

m(
    'pc22-prima',
    'curva di titolazione prima dell’equivalenza',
    [k('curva di titolazione'), k('titolazione acido-base')],
    'media',
    110,
    [vs('pk', [4.74, 3.75, 4.20, 9.25]), v('n', 1.0, 5.0, 0.5), v('f', 0.1, 0.9, 0.1)],
    ['abs(f-0.5)'],
    'pk+log10(f/(1-f))',
    'risposta-pk-log10(f/(1-f))',
    'Si titolano \\({{n}}\\ \\mathrm{mmol}\\) di un acido debole, con \\(\\mathrm pK_\\mathrm a={{pk}}\\), con idrossido di sodio. Quale pH si ha dopo aver aggiunto \\({{n*f}}\\ \\mathrm{mmol}\\) di base?',
    'Prima dell’equivalenza la soluzione è un tampone: si sono formate \\({{n*f}}\\ \\mathrm{mmol}\\) di base coniugata e restano \\({{n-n*f}}\\ \\mathrm{mmol}\\) di acido, e \\(\\mathrm{pH}\\simeq{{risposta|2}}\\).',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('pk+log10((1-f)/f)', 'Il rapporto è base coniugata diviso acido rimasto.'),
        ('pk', 'Il pH vale il pK\\(_\\mathrm a\\) soltanto a metà equivalenza.'),
        ('pk+log10(f)', 'Al denominatore va l’acido rimasto.'),
        ('7', 'Prima dell’equivalenza la soluzione è un tampone.'),
    ],
)

m(
    'pc22-dopo',
    'curva di titolazione dopo l’equivalenza',
    [k('curva di titolazione')],
    'media',
    100,
    [v('Va', 10, 50, 5), vs('c', [0.05, 0.1, 0.2]), v('dV', 1, 10)],
    ['abs(dV)'],
    '14+log10(c*dV/(2*Va+dV))',
    'risposta-14-log10(c*dV/(2*Va+dV))',
    'Si titolano \\({{Va}}\\ \\mathrm{mL}\\) di un acido debole \\({{c}}\\ \\mathrm M\\) con idrossido di sodio \\({{c}}\\ \\mathrm M\\), e si aggiungono \\({{dV}}\\ \\mathrm{mL}\\) di base oltre l’equivalenza. Quale pH si ha?',
    'Dopo l’equivalenza il pH dipende dalla base forte in eccesso: \\({{c*dV}}\\ \\mathrm{mmol}\\) in \\({{2*Va+dV}}\\ \\mathrm{mL}\\), e \\(\\mathrm{pH}\\simeq{{risposta|2}}\\).',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('14+log10(c)', 'L’eccesso di base è diluito nel volume totale.'),
        ('14+log10(c*dV/Va)', 'Il volume totale comprende l’acido e tutta la base aggiunta.'),
        ('-log10(c*dV/(2*Va+dV))', 'Quello è il pOH della soluzione.'),
        ('7', 'Oltre l’equivalenza la base forte in eccesso rende la soluzione basica.'),
    ],
)

m(
    'pc22-indicatore',
    'indicatore',
    [k('indicatore')],
    'base',
    70,
    [v('pH', 8.2, 9.2, 0.1), v('ctx', 1, 3)],
    ['abs(pH)'],
    '1',
    '0',
    'Nella titolazione di acido acetico con idrossido di sodio (esempio \\({{ctx}}\\)) il punto di equivalenza cade a pH \\({{pH}}\\). Quale indicatore conviene usare?',
    'L’intervallo di viraggio deve cadere nel tratto quasi verticale vicino all’equivalenza: la fenolftaleina vira fra 8,2 e 10,0.',
    choices=[
        ('fenolftaleina, che vira fra 8,2 e 10,0', None),
        ('metilarancio, che vira fra 3,1 e 4,4', 'Virerebbe molto prima dell’equivalenza.'),
        ('blu di bromotimolo, che vira fra 6,0 e 7,6', 'Virerebbe prima dell’equivalenza, nella zona tampone.'),
        ('nessun indicatore, perché il pH non cambia', 'Vicino all’equivalenza il pH cambia di molte unità.'),
        ('un indicatore qualsiasi', 'L’intervallo di viraggio va scelto vicino al pH di equivalenza.'),
    ],
)

m(
    'pc22-poliprotico',
    'acido poliprotico',
    [k('acido poliprotico')],
    'media',
    90,
    [v('Va', 10, 50, 1), vs('ca', [0.05, 0.1, 0.2]), vs('cb', [0.05, 0.1, 0.2])],
    ['abs(Va)'],
    '2*ca*Va/cb',
    'risposta*cb-2*ca*Va',
    'Si titolano \\({{Va}}\\ \\mathrm{mL}\\) di acido fosforico \\({{ca}}\\ \\mathrm M\\) con idrossido di sodio \\({{cb}}\\ \\mathrm M\\). A quale volume cade il secondo punto di equivalenza?',
    'I protoni si staccano uno alla volta: il primo punto di equivalenza cade a \\({{ca*Va/cb}}\\ \\mathrm{mL}\\), quando tutto l’acido è diidrogenofosfato, il secondo al doppio, \\({{risposta}}\\ \\mathrm{mL}\\). Il terzo protone è troppo debole per un salto visibile.',
    format='\\({{valore}}\\ \\mathrm{mL}\\)',
    distractors=[
        ('ca*Va/cb', 'Quello è il primo punto di equivalenza.'),
        (
            '3*ca*Va/cb',
            'Il terzo protone non dà un punto di equivalenza visibile; il secondo cade al doppio del primo.',
        ),
        ('4*ca*Va/cb', 'Ogni protone richiede tanta base quanto il primo: il secondo punto cade al doppio.'),
        ('2*Va', 'Le concentrazioni delle due soluzioni contano.'),
    ],
)

m(
    'pc22-sangue',
    'tampone carbonato',
    [k('tampone carbonato')],
    'media',
    100,
    [v('hc', 16, 32), v('pc', 25, 70, 5)],
    ['abs(hc)'],
    '6.1+log10(hc/(0.03*pc))',
    'risposta-6.1-log10(hc/(0.03*pc))',
    'Nel sangue arterioso l’idrogenocarbonato vale \\({{hc}}\\ \\mathrm{mmol/L}\\) e la pressione dell’anidride carbonica \\({{pc}}\\ \\mathrm{mmHg}\\), con un coefficiente di solubilità di \\(0{,}03\\ \\mathrm{mmol/(L\\,mmHg)}\\). Quale pH ha, con \\(\\mathrm pK_\\mathrm a\\) apparente \\(6{,}1\\)?',
    'L’anidride carbonica disciolta vale \\(0{,}03\\cdot{{pc}}={{0.03*pc}}\\ \\mathrm{mmol/L}\\), e \\(\\mathrm{pH}=6{,}1+\\log_{10}({{hc}}/{{0.03*pc}})\\simeq{{risposta|2}}\\).',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('6.1+log10(hc/pc)', 'La pressione va convertita in concentrazione con il coefficiente 0,03.'),
        ('6.1+log10(0.03*pc/hc)', 'Il rapporto è idrogenocarbonato diviso anidride carbonica.'),
        ('7.4', 'Il pH cambia con la pressione dell’anidride carbonica e con l’idrogenocarbonato.'),
        ('6.1+hc/(0.03*pc)/10', 'Il rapporto entra con il suo logaritmo.'),
    ],
)

m(
    'pc22-fosfato',
    'tampone fosfato',
    [k('tampone fosfato')],
    'media',
    90,
    [v('pH', 6.3, 8.1, 0.1), v('ctx', 1, 2)],
    ['abs(pH-7.2)'],
    'pow(10,pH-7.2)',
    'risposta-pow(10,pH-7.2)',
    'La coppia \\(\\mathrm{H_2PO_4^-}/\\mathrm{HPO_4^{2-}}\\) ha \\(\\mathrm pK_\\mathrm a=7{,}20\\) (esempio \\({{ctx}}\\)). Quale rapporto \\([\\mathrm{HPO_4^{2-}}]/[\\mathrm{H_2PO_4^-}]\\) si ha a pH \\({{pH}}\\)?',
    'Il rapporto vale \\(10^{\\mathrm{pH}-\\mathrm pK_\\mathrm a}=10^{{{pH-7.2|1}}}\\simeq{{risposta|2}}\\).',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('pow(10,7.2-pH)', 'Quello è il rapporto inverso, acido diviso base.'),
        ('pH-7.2', 'Quello è il logaritmo del rapporto.'),
        ('pH/7.2', 'Il rapporto è una potenza di dieci.'),
        ('1', 'Le due forme sono in quantità uguali soltanto a pH 7,20.'),
    ],
)

m(
    'pc22-forza-ionica',
    'forza ionica e pH apparente',
    [k('forza ionica'), k('pH apparente')],
    'alta',
    80,
    [v('I', 0.05, 0.5, 0.05), v('ctx', 1, 2)],
    ['abs(I)'],
    '1',
    '0',
    'Il \\(\\mathrm pK_\\mathrm a\\) dell’anidride carbonica nel plasma, con forza ionica di circa \\({{I}}\\ \\mathrm{mol/L}\\) (esempio \\({{ctx}}\\)), vale circa 6,1 invece del valore tabulato in acqua pura. Perché si parla di pK\\(_\\mathrm a\\) apparente?',
    'In una soluzione ricca di ioni le attività differiscono dalle concentrazioni: la costante scritta con le concentrazioni, comoda nei calcoli, cambia con la forza ionica e con la temperatura, e si chiama apparente.',
    choices=[
        ('perché è scritta con le concentrazioni, che a forza ionica alta differiscono dalle attività', None),
        ('perché il plasma contiene un acido diverso', 'L’acido è lo stesso; cambia l’ambiente ionico.'),
        (
            'perché il pH del plasma si misura male',
            'Il pH si misura con precisione; cambia la costante con le concentrazioni.',
        ),
        ('perché l’anidride carbonica è un acido forte nel plasma', 'Resta un acido debole.'),
        (
            'perché la forza ionica cambia il numero di protoni dell’acido',
            'La forza ionica cambia le attività degli ioni.',
        ),
    ],
    avanzato=True,
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('chemistry-22')
