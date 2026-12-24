# Banca di biology-19 «Respirazione, fermentazione e chemiosintesi» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('biology-19')
k = lambda *p: cerca(C, *p)
B = Banca('biology-19', 93, 'Biologia', 'base', 'Respirazione, fermentazione e chemiosintesi · modelli parametrici')
m = B.modello


def sci(x, d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


m(
    'pb19-redox',
    'energia da una ossidoriduzione',
    [k('energia libera'), k('potenziale di riduzione')],
    'media',
    100,
    [vs('Ed', [-0.41, -0.32, -0.24, -0.22, -0.19]), vs('Ea', [0.82, 0.74, 0.42, 0.03]), vs('n', [1, 2, 4, 8])],
    ['abs(Ea-Ed)'],
    '-n*96.485*(Ea-Ed)',
    'risposta+n*96.485*(Ea-Ed)',
    'Un microrganismo trasferisce \\({{n}}\\) moli di elettroni da un donatore con \\(E^{\\circ\\prime}={{Ed}}\\ \\mathrm V\\) a un accettore con \\(E^{\\circ\\prime}={{Ea}}\\ \\mathrm V\\). Quanto vale \\(\\Delta G^{\\circ\\prime}\\), con \\(F=96\\,485\\ \\mathrm{C/mol}\\)?',
    'Il dislivello è \\(\\Delta E^{\\circ\\prime}={{Ea}}-({{Ed}})={{Ea-Ed|2}}\\ \\mathrm V\\), e \\(\\Delta G^{\\circ\\prime}=-nF\\Delta E^{\\circ\\prime}\\simeq{{risposta|1}}\\ \\mathrm{kJ/mol}\\). Gli elettroni scendono spontaneamente verso il potenziale più positivo.',
    format='\\({{valore|1}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('n*96.485*(Ea-Ed)', 'Una differenza di potenziale positiva dà un’energia libera negativa.'),
        ('-96.485*(Ea-Ed)', 'L’energia è proporzionale al numero di moli di elettroni.'),
        (
            '-n*96.485*abs(Ea+Ed)',
            'Il dislivello è accettore meno donatore: il potenziale negativo del donatore si sottrae.',
        ),
        ('-n*96.485*Ea', 'Conta la differenza fra i due potenziali.'),
    ],
)

m(
    'pb19-rapporto',
    'accettori più e meno energetici',
    [k('accettore finale'), k('potenziale di riduzione')],
    'media',
    100,
    [vs('Ed', [-0.41, -0.32]), v('Eb', -0.25, 0.70, 0.01)],
    ['max(0,Eb-Ed-0.05)'],
    '(0.82-Ed)/(Eb-Ed)',
    'risposta-(0.82-Ed)/(Eb-Ed)',
    'Un donatore con \\(E^{\\circ\\prime}={{Ed}}\\ \\mathrm V\\) può cedere gli stessi elettroni all’ossigeno, \\(+0{,}82\\ \\mathrm V\\), o a un accettore con \\(E^{\\circ\\prime}={{Eb|2}}\\ \\mathrm V\\). Quante volte più energia libera si ottiene con l’ossigeno?',
    'Con lo stesso numero di elettroni le energie stanno come i dislivelli: \\((0{,}82-({{Ed}}))/({{Eb|2}}-({{Ed}}))\\simeq{{risposta|2}}\\). Per questo, dove c’è ossigeno, prevalgono gli organismi che respirano ossigeno.',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('(Eb-Ed)/(0.82-Ed)', 'Il rapporto richiesto mette l’ossigeno al numeratore.'),
        ('(0.82-Ed)-(Eb-Ed)', 'Quella è la differenza dei dislivelli, in volt; serve il loro rapporto.'),
        ('0.82/(Eb-Ed)', 'Anche il dislivello dell’ossigeno va misurato dal donatore.'),
        ('(0.82-Ed)/(Eb-Ed)-1', 'Il rapporto si calcola direttamente, senza sottrarre uno.'),
    ],
)

m(
    'pb19-verso',
    'il verso degli elettroni',
    [k('coppia redox')],
    'media',
    80,
    [v('E1', -0.45, -0.10, 0.01), v('E2', 0.0, 0.85, 0.05)],
    ['abs(E2-E1)'],
    '1',
    '0',
    'La coppia A ha \\(E^{\\circ\\prime}={{E1|2}}\\ \\mathrm V\\), la coppia B \\(E^{\\circ\\prime}={{E2|2}}\\ \\mathrm V\\). In quale verso passano spontaneamente gli elettroni?',
    'Gli elettroni scendono verso il potenziale più positivo: la forma ridotta di A, che li cede volentieri, li trasferisce alla forma ossidata di B, che li attrae. Il dislivello di \\({{E2-E1|2}}\\ \\mathrm V\\) misura l’energia liberata.',
    choices=[
        ('dalla forma ridotta di A alla forma ossidata di B', None),
        (
            'dalla forma ridotta di B alla forma ossidata di A',
            'Gli elettroni scendono verso il potenziale più positivo, quello di B.',
        ),
        (
            'dalla forma ossidata di A alla forma ridotta di B',
            'Gli elettroni partono dalla forma ridotta, che li possiede.',
        ),
        (
            'in nessun verso, perché i potenziali sono diversi',
            'Proprio la differenza dei potenziali rende spontaneo il trasferimento.',
        ),
        ('in entrambi i versi con la stessa energia', 'Un verso libera energia, l’altro ne richiede.'),
    ],
)

m(
    'pb19-ossida',
    'chi si ossida e chi si riduce',
    [k('ossidoriduzione')],
    'base',
    70,
    [v('x', 1, 25)],
    ['abs(x)'],
    '1',
    '0',
    'Un batterio trasforma \\({{x}}\\ \\mathrm{mmol}\\) di ferro ferroso, \\(\\mathrm{Fe^{2+}}\\), in ferro ferrico, \\(\\mathrm{Fe^{3+}}\\), cedendo gli elettroni all’ossigeno. Quale sostanza si ossida?',
    'Il ferro ferroso perde un elettrone e diventa ferrico: si ossida, ed è il donatore. L’ossigeno, che riceve gli elettroni e diventa acqua, si riduce ed è l’accettore.',
    choices=[
        ('il ferro ferroso, che cede elettroni', None),
        ('l’ossigeno, che riceve elettroni', 'Chi riceve elettroni si riduce.'),
        ('il ferro ferrico, che si forma', 'Il ferro ferrico è il prodotto dell’ossidazione.'),
        ('l’acqua prodotta', 'L’acqua è la forma ridotta dell’ossigeno.'),
        ('nessuna, perché manca il carbonio', 'Le ossidoriduzioni riguardano anche sostanze inorganiche.'),
    ],
)

m(
    'pb19-conta',
    'contare gli ATP',
    [k('resa in ATP'), k('respirazione aerobica')],
    'media',
    100,
    [v('p', 2.0, 3.0, 0.1), v('q', 1.3, 1.6, 0.1)],
    ['abs(p)'],
    '4+10*p+2*q',
    'risposta-4-10*p-2*q',
    'Per ogni glucosio la respirazione produce direttamente 4 ATP, 2 nella glicolisi e 2 nel ciclo di Krebs, e inoltre 10 NADH e 2 \\(\\mathrm{FADH_2}\\). Con \\({{p|1}}\\) ATP per NADH e \\({{q|1}}\\) per \\(\\mathrm{FADH_2}\\), quanti ATP si ottengono per glucosio?',
    'Si ha \\(4+10\\cdot{{p|1}}+2\\cdot{{q|1}}={{risposta|1}}\\). Con le stime attuali, 2,5 e 1,5, il totale è 32; i testi meno recenti davano 36 o 38, con ipotesi oggi superate.',
    format='\\({{valore|1}}\\)',
    distractors=[
        ('10*p+2*q', 'Vanno aggiunti i 4 ATP prodotti direttamente.'),
        ('2+10*p+2*q', 'Gli ATP diretti sono 4: 2 nella glicolisi e 2 nel ciclo di Krebs.'),
        ('4+12*p', 'I \\(\\mathrm{FADH_2}\\) rendono meno ATP dei NADH.'),
        ('4+10*p', 'Vanno contati anche i 2 \\(\\mathrm{FADH_2}\\).'),
    ],
)

m(
    'pb19-fermentare',
    'quanto glucosio per lo stesso ATP',
    [k('fermentazione'), k('resa in ATP')],
    'base',
    80,
    [v('x', 0.5, 5.0, 0.1), v('Y', 28, 32)],
    ['abs(x)'],
    'x*Y/2',
    'risposta-x*Y/2',
    'Un organismo aerobico consuma \\({{x|1}}\\ \\mathrm{mmol}\\) di glucosio con una resa di \\({{Y}}\\) ATP per glucosio. Quanto glucosio deve consumare un organismo che fermenta, con resa 2, per ottenere lo stesso ATP?',
    'L’ATP prodotto è \\({{x|1}}\\cdot{{Y}}\\ \\mathrm{mmol}\\); con 2 ATP per glucosio servono \\({{risposta|2}}\\ \\mathrm{mmol}\\) di glucosio. Per questo chi fermenta consuma lo zucchero tanto più in fretta.',
    format='\\({{valore|2}}\\ \\mathrm{mmol}\\)',
    distractors=[
        ('x*2/Y', 'Chi fermenta ricava meno ATP e deve consumare più glucosio.'),
        ('x*Y', 'Ogni glucosio fermentato rende 2 ATP.'),
        ('x*(Y-2)/2', 'Conta tutto l’ATP dell’organismo aerobico.'),
        ('x/2', 'La resa dell’organismo aerobico entra nel conto.'),
    ],
)

m(
    'pb19-rendimento',
    'quanta energia finisce nell’ATP',
    [k('respirazione aerobica'), k('ATP')],
    'media',
    90,
    [v('N', 28, 32), v('e', 30.5, 60.0, 0.5)],
    ['abs(N)'],
    'N*e/2870*100',
    'risposta-N*e/2870*100',
    'La respirazione ricava \\({{N}}\\) ATP da un glucosio, che ossidato libera 2870 kJ/mol. Se ogni ATP vale \\({{e|1}}\\ \\mathrm{kJ/mol}\\), quale percentuale dell’energia del glucosio viene conservata?',
    'Si ha \\({{N}}\\cdot{{e|1}}/2870\\simeq{{risposta|1}}\\%\\). Il resto si disperde come calore; il valore dipende dall’energia attribuita all’ATP, 30,5 kJ/mol in condizioni standard e 50-60 nella cellula.',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('(2870-N*e)/2870*100', 'Quella è la frazione dispersa come calore.'),
        ('2*e/2870*100', 'Quella è la resa della fermentazione, 2 ATP per glucosio.'),
        ('38*e/2870*100', 'Il valore di 38 ATP viene da ipotesi superate; il testo dà \\({{N}}\\).'),
        ('N*30.5/2870*100', 'L’energia per ATP è quella data nel testo.'),
    ],
)

m(
    'pb19-protoni',
    'quanti protoni per un ATP',
    [k('gradiente protonico')],
    'alta',
    100,
    [v('dp', 0.12, 0.22, 0.01), v('G', 40, 60)],
    ['abs(dp)'],
    'G*1000/(96485*dp)',
    'risposta-G*1000/(96485*dp)',
    'Una membrana ha forza motrice protonica \\(\\Delta p={{dp|2}}\\ \\mathrm V\\). Una mole di protoni che la attraversa cede \\(F\\Delta p\\). Quanti protoni servono, come minimo, per un ATP che costa \\({{G}}\\ \\mathrm{kJ/mol}\\)?',
    'Ogni mole di protoni cede \\(96\\,485\\cdot{{dp|2}}\\ \\mathrm{J}\\simeq{{96.485*dp|1}}\\ \\mathrm{kJ}\\); servono almeno \\({{G}}/{{96.485*dp|1}}\\simeq{{risposta|2}}\\) protoni. I valori misurati, circa 3,7 compreso il trasporto di ADP e fosfato, sono di poco superiori.',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('96485*dp/(G*1000)', 'Il numero di protoni è il costo dell’ATP diviso per l’energia di un protone.'),
        ('G*1000/96485', 'Ogni mole di protoni cede \\(F\\Delta p\\): serve la forza motrice protonica.'),
        ('G*1000/(2*96485*dp)', 'Ogni protone porta una sola carica.'),
        ('G*1000/(8.314*298*dp)', 'L’energia elettrica di una mole di cariche contiene \\(F\\).'),
    ],
    avanzato=True,
)

m(
    'pb19-metano',
    'la metanogenesi fuori dallo stato standard',
    [k('quoziente di reazione'), k('energia libera')],
    'alta',
    120,
    [v('e', -5.0, -2.0, 0.25), vs('pc', [0.01, 0.1, 0.3]), vs('pm', [0.01, 0.1, 0.3])],
    ['abs(e)'],
    '-131+2.48*(ln(pm)-ln(pc)-4*e*ln(10))',
    'risposta+131-2.48*(ln(pm)-ln(pc)-4*e*ln(10))',
    'La metanogenesi \\(4\\,\\mathrm{H_2}+\\mathrm{CO_2}\\rightarrow\\mathrm{CH_4}+2\\,\\mathrm{H_2O}\\) ha \\(\\Delta G^{\\circ\\prime}\\simeq-131\\ \\mathrm{kJ/mol}\\). In un sedimento a 25 °C, con \\(RT\\simeq2{,}48\\ \\mathrm{kJ/mol}\\), si hanno \\(p_\\mathrm{H_2}='
    + sci('pow(10,e)')
    + '\\), \\(p_\\mathrm{CO_2}={{pc}}\\) e \\(p_\\mathrm{CH_4}={{pm}}\\) bar. Quanto vale \\(\\Delta G\\)?',
    'Il quoziente è \\(Q=p_\\mathrm{CH_4}/(p_\\mathrm{H_2}^4p_\\mathrm{CO_2})\\), con \\(\\ln Q\\simeq{{ln(pm)-ln(pc)-4*e*ln(10)|1}}\\); quindi \\(\\Delta G=-131+2{,}48\\ln Q\\simeq{{risposta|1}}\\ \\mathrm{kJ/mol}\\). L’idrogeno compare alla quarta potenza, e la sua scarsità erode gran parte dell’energia.',
    format='\\({{valore|1}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('-131+2.48*(ln(pm)-ln(pc)-e*ln(10))', 'Nel quoziente l’idrogeno compare alla quarta potenza.'),
        ('-131-2.48*(ln(pm)-ln(pc)-4*e*ln(10))', 'Con un quoziente grande l’energia disponibile diminuisce.'),
        ('-131+2.48*(log10(pm)-log10(pc)-4*e)', 'La relazione usa il logaritmo naturale.'),
        ('-131', 'Le concentrazioni reali spostano il valore standard.'),
    ],
    avanzato=True,
)

m(
    'pb19-soglia',
    'la soglia dell’idrogeno',
    [k('soglia energetica minima')],
    'alta',
    120,
    [v('G', 10, 30)],
    ['abs(G)'],
    'exp((G-131)/9.92)*1e5',
    'risposta/exp((G-131)/9.92)/1e5-1',
    'Con anidride carbonica e metano alla stessa pressione e \\(RT\\simeq2{,}48\\ \\mathrm{kJ/mol}\\), la metanogenesi ha \\(\\Delta G=-131-4RT\\ln p_\\mathrm{H_2}\\). A quale pressione dell’idrogeno, in pascal, l’energia disponibile scende a \\(-{{G}}\\ \\mathrm{kJ/mol}\\)?',
    'Si impone \\(-{{G}}=-131-9{,}92\\ln p_\\mathrm{H_2}\\), cioè \\(\\ln p_\\mathrm{H_2}=({{G}}-131)/9{,}92\\), e \\(p_\\mathrm{H_2}\\simeq'
    + sci('risposta/1e5')
    + '\\ \\mathrm{bar}\\simeq'
    + sci('risposta')
    + '\\ \\mathrm{Pa}\\). La soglia minima per la vita, 10-20 kJ/mol, corrisponde a pressioni di idrogeno dell’ordine di \\(10^{-5}\\) bar, quelle misurate nei sedimenti.',
    format='\\(' + sci('valore') + '\\ \\mathrm{Pa}\\)',
    distractors=[
        ('exp((G-131)/9.92)', 'Quel valore è in bar: un bar vale \\(10^5\\ \\mathrm{Pa}\\).'),
        ('pow(10,(G-131)/9.92)*1e5', 'La relazione usa il logaritmo naturale.'),
        ('exp((-G-131)/9.92)*1e5', 'Il segno dell’energia è già nell’equazione.'),
        ('exp((G-131)/(4*8.314*298))*1e5', '\\(RT\\) va in kilojoule per mole, come le energie.'),
    ],
    avanzato=True,
)

m(
    'pb19-sedimento',
    'la zonazione degli accettori',
    [k('accettore finale'), k('respirazione anaerobica')],
    'media',
    80,
    [v('z', 2, 40)],
    ['abs(z)'],
    '1',
    '0',
    'In un sedimento marino, a \\({{z}}\\ \\mathrm{cm}\\) di profondità, ossigeno e nitrato sono esauriti; restano ossidi di ferro e solfato. Quale metabolismo prevale?',
    'Gli accettori vengono consumati nell’ordine della torre dei potenziali: ossigeno, nitrato, ossidi di manganese e di ferro, solfato, infine anidride carbonica. Chi riduce il ferro ricava più energia dagli stessi donatori e prevale finché il ferro resta disponibile.',
    choices=[
        ('la riduzione degli ossidi di ferro', None),
        ('la riduzione del solfato', 'Il solfato rende meno energia e viene usato più in basso.'),
        ('la metanogenesi', 'Prevale soltanto quando anche il solfato è esaurito.'),
        ('la respirazione aerobica', 'L’ossigeno è esaurito.'),
        ('la fotosintesi', 'Nel sedimento la luce non arriva.'),
    ],
)

m(
    'pb19-denitrifica',
    'respirare il nitrato',
    [k('respirazione anaerobica'), k('ciclo dell', 'azoto')],
    'base',
    70,
    [v('x', 1, 30)],
    ['abs(x)'],
    '1',
    '0',
    'Un batterio del suolo, senza ossigeno, cede gli elettroni di sostanze organiche a \\({{x}}\\ \\mathrm{mmol}\\) di nitrato, che diventa azoto molecolare, con una catena di trasporto. Come si chiama il processo?',
    'È una respirazione anaerobica, la denitrificazione: gli elettroni vanno a un accettore esterno diverso dall’ossigeno, e l’ATP si forma con un gradiente di protoni. L’azoto molecolare torna all’atmosfera.',
    choices=[
        ('respirazione anaerobica', None),
        ('fermentazione', 'Nella fermentazione manca un accettore esterno.'),
        ('respirazione aerobica', 'L’accettore è il nitrato.'),
        ('fissazione dell’azoto', 'La fissazione trasforma l’azoto molecolare in ammoniaca, il verso opposto.'),
        ('fotosintesi', 'Il processo ossida sostanze organiche al buio.'),
    ],
)

m(
    'pb19-lievito',
    'perché si fermenta',
    [k('fermentazione'), k('glicolisi')],
    'media',
    80,
    [v('g', 5, 60)],
    ['abs(g)'],
    '1',
    '0',
    'Un lievito senza ossigeno trasforma \\({{g}}\\ \\mathrm g\\) di glucosio in etanolo e anidride carbonica. Perché riduce l’acetaldeide a etanolo invece di liberarsi del piruvato?',
    'La glicolisi trasforma il NAD\\(^+\\) in NADH. Senza ossigeno il NADH va riossidato cedendo gli elettroni all’acetaldeide: così il NAD\\(^+\\) si rigenera e la glicolisi continua a produrre i suoi 2 ATP per glucosio.',
    choices=[
        ('per rigenerare il NAD\\(^+\\) che serve alla glicolisi', None),
        ('per produrre altro ATP', 'La riduzione ad etanolo avviene senza produzione di ATP.'),
        ('per consumare l’ossigeno', 'Il lievito fermenta senza ossigeno.'),
        ('per fissare l’anidride carbonica', 'L’anidride carbonica viene liberata.'),
        (
            'perché l’etanolo contiene più energia del glucosio',
            'L’etanolo contiene meno energia del glucosio di partenza.',
        ),
    ],
)

m(
    'pb19-glicolisi',
    'il bilancio della glicolisi',
    [k('glicolisi')],
    'base',
    70,
    [v('x', 2, 40)],
    ['abs(x)'],
    '2*x',
    'risposta-2*x',
    'Una coltura demolisce \\({{x}}\\ \\mathrm{mmol}\\) di glucosio con la sola glicolisi. Quante millimoli di ATP guadagna al netto?',
    'La glicolisi investe 2 ATP per glucosio e ne recupera 4, per un guadagno netto di 2: in tutto \\(2\\cdot{{x}}={{risposta}}\\ \\mathrm{mmol}\\), con altrettante millimoli di NADH.',
    format='\\({{valore}}\\ \\mathrm{mmol}\\)',
    distractors=[
        ('4*x', 'Vanno sottratti i 2 ATP investiti per ogni glucosio.'),
        ('x', 'Ogni glucosio rende 2 ATP netti.'),
        ('30*x', 'Quella è la resa della respirazione aerobica completa.'),
        ('2*x-2', 'L’investimento si ripete per ogni glucosio.'),
    ],
)

m(
    'pb19-litotrofo',
    'energia dalle rocce',
    [k('chemiolitotrofia')],
    'base',
    70,
    [v('T', 5, 60)],
    ['abs(T)'],
    '1',
    '0',
    'Un batterio di una sorgente idrotermale, a \\({{T}}\\ ^\\circ\\mathrm C\\), ossida l’idrogeno solforato con l’ossigeno e costruisce le proprie molecole a partire dall’anidride carbonica. Come si classifica?',
    'Ricava energia da una sostanza inorganica ridotta, quindi è un chemiolitotrofo; prende il carbonio dall’anidride carbonica, quindi è un autotrofo. Vinogradskij scoprì questo metabolismo nel 1887 studiando \\(\\textit{Beggiatoa}\\).',
    choices=[
        ('chemiolitotrofo autotrofo', None),
        ('fotoautotrofo', 'Il batterio usa energia chimica, senza luce.'),
        (
            'eterotrofo che respira sostanze organiche',
            'Il donatore è inorganico e il carbonio viene dall’anidride carbonica.',
        ),
        ('fermentatore', 'Il batterio usa un accettore esterno, l’ossigeno.'),
        ('metanogeno', 'I metanogeni riducono l’anidride carbonica a metano con l’idrogeno.'),
    ],
)

m(
    'pb19-riftia',
    'una simbiosi senza luce',
    [k('chemiosintesi')],
    'base',
    70,
    [v('z', 2000, 3000, 50)],
    ['abs(z)'],
    '1',
    '0',
    'Un verme tubicolo, senza bocca né intestino, vive a \\({{z}}\\ \\mathrm m\\) di profondità attorno a una sorgente idrotermale. Come ottiene le sostanze organiche?',
    'Come \\(\\textit{Riftia pachyptila}\\), ospita in un organo specializzato batteri solfo-ossidanti; con il sangue porta loro idrogeno solforato, ossigeno e anidride carbonica, e riceve le sostanze organiche che i batteri sintetizzano con la chemiosintesi.',
    choices=[
        ('ospita batteri solfo-ossidanti che fissano l’anidride carbonica', None),
        ('filtra il plancton prodotto dalla fotosintesi in superficie', 'Il verme è privo di bocca e di intestino.'),
        ('fa fotosintesi con pigmenti propri', 'A quella profondità la luce del Sole non arriva.'),
        (
            'assorbe glucosio dal fluido idrotermale',
            'Il fluido porta sostanze inorganiche ridotte, come l’idrogeno solforato.',
        ),
        ('fermenta il metano', 'Il metano si ossida con un accettore, e qui l’energia viene dallo zolfo.'),
    ],
)

m(
    'pb19-azoto',
    'il prezzo dell’azoto',
    [k('fissazione')],
    'media',
    100,
    [v('n', 0.5, 5.0, 0.5), v('Y', 28, 32)],
    ['abs(n)'],
    'n*8/Y*180',
    'risposta-n*8/Y*180',
    'La nitrogenasi consuma 16 ATP per ogni molecola di azoto ridotta a due ammoniache. Un batterio ricava \\({{Y}}\\) ATP da ogni glucosio ossidato. Quanti grammi di glucosio, 180 g/mol, deve ossidare per fissare \\({{n|1}}\\ \\mathrm{mol}\\) di ammoniaca?',
    'Ogni ammoniaca costa 8 ATP, cioè \\(8/{{Y}}\\) moli di glucosio: per \\({{n|1}}\\ \\mathrm{mol}\\) servono \\({{n|1}}\\cdot8/{{Y}}\\cdot180\\simeq{{risposta|1}}\\ \\mathrm g\\). Rompere il triplo legame dell’azoto è tra le operazioni più costose della cellula.',
    format='\\({{valore|1}}\\ \\mathrm g\\)',
    distractors=[
        ('n*16/Y*180', 'I 16 ATP producono due ammoniache: ciascuna ne costa 8.'),
        ('n*8/2*180', 'Il glucosio è ossidato per via aerobica, con la resa data.'),
        ('n*8/Y', 'Quel valore è in moli: va moltiplicato per la massa molare.'),
        ('n*4/Y*180', 'Ogni ammoniaca costa 8 ATP, metà dei 16.'),
    ],
)

m(
    'pb19-nitrifica',
    'il ciclo dell’azoto',
    [k('ciclo dell', 'azoto')],
    'base',
    70,
    [v('x', 50, 200, 5)],
    ['abs(x)'],
    '1',
    '0',
    'Un campo viene concimato con \\({{x}}\\ \\mathrm{kg}\\) di ammoniaca per ettaro. Quali microrganismi la ossidano a nitrito e nitrato?',
    'I nitrificanti ossidano l’ammoniaca a nitrito e nitrato, ricavandone energia; i denitrificanti riducono poi il nitrato ad azoto molecolare, e gli azotofissatori riportano l’azoto atmosferico ad ammoniaca, chiudendo il ciclo.',
    choices=[
        ('i nitrificanti', None),
        ('i denitrificanti', 'I denitrificanti riducono il nitrato ad azoto molecolare.'),
        ('gli azotofissatori', 'Gli azotofissatori producono ammoniaca dall’azoto molecolare.'),
        ('i metanogeni', 'I metanogeni producono metano.'),
        ('i solfato-riduttori', 'I solfato-riduttori producono solfuro.'),
    ],
)

m(
    'pb19-zolfo',
    'il ciclo dello zolfo',
    [k('ciclo dello zolfo')],
    'base',
    70,
    [v('z', 1, 30)],
    ['abs(z)'],
    '1',
    '0',
    'In una palude, a \\({{z}}\\ \\mathrm{cm}\\) di profondità, i solfato-riduttori producono idrogeno solforato. Quali organismi lo riossidano, chiudendo il ciclo dello zolfo?',
    'I solfo-ossidanti, come \\(\\textit{Beggiatoa}\\), usano l’idrogeno solforato e lo zolfo come donatori di elettroni, con l’ossigeno o il nitrato come accettori, e restituiscono solfato.',
    choices=[
        ('i solfo-ossidanti, come Beggiatoa', None),
        ('i metanogeni', 'I metanogeni lavorano sul carbonio.'),
        ('i nitrificanti', 'I nitrificanti ossidano l’ammoniaca.'),
        ('i fermentatori', 'I fermentatori demoliscono sostanze organiche senza accettore esterno.'),
        ('gli azotofissatori', 'Gli azotofissatori lavorano sull’azoto.'),
    ],
)

m(
    'pb19-metanotrofi',
    'il ciclo del carbonio',
    [k('ciclo del carbonio')],
    'base',
    70,
    [v('x', 10, 500, 10)],
    ['abs(x)'],
    '1',
    '0',
    'I sedimenti di un lago producono \\({{x}}\\) tonnellate di metano all’anno, ma in atmosfera ne arriva molto meno. Quali microrganismi lo consumano lungo la strada?',
    'I metanotrofi ossidano il metano, con l’ossigeno o con il solfato, restituendo anidride carbonica: nel ciclo del carbonio bilanciano il lavoro dei metanogeni.',
    choices=[
        ('i metanotrofi', None),
        ('i metanogeni', 'I metanogeni producono il metano.'),
        ('i nitrificanti', 'I nitrificanti ossidano l’ammoniaca.'),
        ('i fermentatori lattici', 'La fermentazione lattica produce lattato.'),
        ('gli azotofissatori', 'Gli azotofissatori riducono l’azoto molecolare.'),
    ],
)

m(
    'pb19-giorno',
    'quanto ATP in un giorno',
    [k('ATP')],
    'media',
    100,
    [v('L', 0.20, 0.40, 0.01)],
    ['abs(L)'],
    'L*1440/22.4*2*2.5*0.507',
    'risposta-L*1440/22.4*2*2.5*0.507',
    'Una persona a riposo consuma \\({{L|2}}\\) litri di ossigeno al minuto, a 0 °C e 1 atm. Con 2,5 ATP per ogni atomo di ossigeno ridotto e 507 g/mol per l’ATP, quanti chilogrammi di ATP rigenera in un giorno?',
    'In un giorno passano \\({{L|2}}\\cdot1440/22{,}4\\simeq{{L*1440/22.4|1}}\\) moli di ossigeno, il doppio di atomi; gli ATP sono \\(2{,}5\\) per atomo, circa \\({{risposta|1}}\\ \\mathrm{kg}\\). La scorta è di un centinaio di grammi: l’ATP è una valuta rigenerata di continuo.',
    format='\\({{valore|1}}\\ \\mathrm{kg}\\)',
    distractors=[
        ('L*1440/22.4*2.5*0.507', 'Ogni molecola di ossigeno contiene due atomi.'),
        ('L*60/22.4*2*2.5*0.507', 'Un giorno dura 1440 minuti.'),
        ('L*1440/22.4*2*2.5*0.507*1000', 'La massa va espressa in chilogrammi.'),
        ('L*1440*2*2.5*0.507', 'I litri vanno convertiti in moli con 22,4 L/mol.'),
    ],
)

m(
    'pb19-sintasi',
    'chi produce l’ATP',
    [k('gradiente protonico')],
    'media',
    80,
    [v('dp', 0.10, 0.22, 0.005)],
    ['abs(dp)'],
    '1',
    '0',
    'In un mitocondrio la forza motrice protonica vale \\({{dp|3}}\\ \\mathrm V\\). Quale struttura produce l’ATP sfruttandola?',
    'La catena di trasporto usa l’energia degli elettroni per pompare protoni; l’ATP sintasi li lascia rientrare e la loro corrente fa ruotare una parte dell’enzima, che unisce ADP e fosfato. È la chemiosmosi proposta da Mitchell nel 1961.',
    choices=[
        ('l’ATP sintasi, attraverso cui rientrano i protoni', None),
        (
            'la catena di trasporto, direttamente',
            'La catena pompa protoni: la sintesi dell’ATP spetta all’ATP sintasi.',
        ),
        ('il ciclo di Krebs', 'Il ciclo produce soprattutto NADH, e un solo ATP per acetile.'),
        ('la glicolisi', 'La glicolisi lavora nel citoplasma, senza gradienti.'),
        ('la nitrogenasi', 'La nitrogenasi consuma ATP.'),
    ],
)

m(
    'pb19-valuta',
    'l’ATP come valuta',
    [k('ATP')],
    'base',
    70,
    [v('mg', 60, 160, 5)],
    ['abs(mg)'],
    '1',
    '0',
    'Il corpo umano contiene circa \\({{mg}}\\ \\mathrm g\\) di ATP, ma ne rigenera decine di chilogrammi al giorno. Come si spiega?',
    'Ogni molecola di ATP viene idrolizzata e rigenerata centinaia di volte al giorno. L’ATP è una valuta di scambio, consumata appena prodotta; le riserve di energia sono grassi, amido e glicogeno.',
    choices=[
        ('ogni molecola è rigenerata centinaia di volte al giorno', None),
        ('l’ATP è una riserva che si accumula per mesi', 'Le riserve di energia sono grassi, amido e glicogeno.'),
        ('l’ATP arriva già pronto con il cibo', 'L’ATP si produce nelle cellule.'),
        ('l’ATP si forma senza consumo di energia', 'La sintesi dell’ATP richiede energia.'),
        ('la stima di decine di chilogrammi è errata', 'La stima segue dal consumo di ossigeno.'),
    ],
)

m(
    'pb19-encelado',
    'energia chimica e abitabilità',
    [k('chemiosintesi')],
    'media',
    80,
    [v('x', 0.40, 1.40, 0.05)],
    ['abs(x)'],
    '1',
    '0',
    'Nel pennacchio di Encelado la sonda Cassini ha misurato idrogeno molecolare fino all’\\({{x|2}}\\%\\) in volume, insieme ad anidride carbonica. Perché il dato conta per l’abitabilità?',
    'Idrogeno e anidride carbonica insieme sono lontani dall’equilibrio: la metanogenesi può ricavarne energia senza luce. Con acqua liquida, sali e molecole organiche, Encelado offre anche una fonte di energia chimica.',
    choices=[
        ('idrogeno e anidride carbonica possono alimentare la metanogenesi', None),
        ('l’idrogeno dimostra che su Encelado c’è vita', 'L’idrogeno può venire dalle reazioni fra acqua e rocce.'),
        ('l’idrogeno rende l’oceano più caldo', 'Il dato riguarda l’energia chimica disponibile.'),
        ('l’idrogeno è un accettore di elettroni come l’ossigeno', 'L’idrogeno è un donatore di elettroni.'),
        ('l’idrogeno serve alla fotosintesi dei ghiacci', 'Sotto il ghiaccio la luce non arriva.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-19')
