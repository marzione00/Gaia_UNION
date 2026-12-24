# Banca di chemistry-24 «Chimica organica e scheletri carboniosi» (2.4.0).
# Il grado di insaturazione con eteroatomi e la frequenza di rotazione con il fattore di Boltzmann sono avanzati.
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('chemistry-24')
k = lambda *p: cerca(C, *p)

B = Banca('chemistry-24', 73, 'Chimica', 'base', 'Chimica organica e scheletri carboniosi · modelli parametrici')
m = B.modello

MASSE = '(C 12,011; H 1,008)'

m(
    'pc24-alcano-formula',
    'alcano',
    [k('alcano'), k('formula bruta')],
    'base',
    60,
    [v('n', 2, 30)],
    ['abs(n)'],
    '2*n+2',
    'risposta-2*n-2',
    'Un alcano a catena aperta ha \\({{n}}\\) atomi di carbonio. Quanti atomi di idrogeno compaiono nella sua formula molecolare?',
    'Gli alcani a catena aperta hanno formula \\(\\mathrm C_n\\mathrm H_{2n+2}\\): con \\({{n}}\\) atomi di carbonio gli idrogeni sono \\(2\\cdot{{n}}+2={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('2*n', 'Quella è la formula dei cicloalcani e degli alcheni con un doppio legame.'),
        ('2*n-2', 'Quella è la formula degli alchini con un triplo legame.'),
        ('4*n', 'Ogni carbonio usa una parte dei legami per legarsi ad altri atomi di carbonio.'),
        ('2*n+1', 'Quello è il numero di idrogeni di un gruppo alchilico.'),
    ],
)

m(
    'pc24-massa-alcano',
    'massa molare di un alcano',
    [k('alcano')],
    'base',
    80,
    [v('n', 2, 30)],
    ['abs(n)'],
    '12.011*n+1.008*(2*n+2)',
    'risposta-12.011*n-1.008*(2*n+2)',
    'Quale massa molare ha l’alcano lineare con \\({{n}}\\) atomi di carbonio ' + MASSE + '?',
    'La formula è \\(\\mathrm C_{{{n}}}\\mathrm H_{{{2*n+2}}}\\): \\({{n}}\\cdot12{,}011+{{2*n+2}}\\cdot1{,}008\\simeq{{risposta|2}}\\ \\mathrm{g/mol}\\).',
    format='\\({{valore|2}}\\ \\mathrm{g/mol}\\)',
    distractors=[
        ('12.011*n+1.008*2*n', 'Gli alcani a catena aperta hanno due idrogeni in più dei cicloalcani.'),
        ('12.011*n', 'Anche gli atomi di idrogeno contribuiscono alla massa molare.'),
        ('12.011*n+2.016*(2*n+2)', 'Gli atomi di idrogeno si contano singolarmente, con 1,008 g/mol ciascuno.'),
        ('12.011*n+1.008*n', 'Ogni carbonio interno della catena porta due idrogeni.'),
    ],
)

m(
    'pc24-serie-omologa',
    'serie omologa',
    [k('serie omologa')],
    'base',
    70,
    [v('d', 2, 26)],
    ['abs(d)'],
    '14.027*d',
    'risposta-14.027*d',
    'Due alcoli lineari della stessa serie omologa hanno numeri di atomi di carbonio che differiscono di \\({{d}}\\). Di quanto differiscono le loro masse molari '
    + MASSE
    + '?',
    'Ogni atomo di carbonio in più aggiunge un’unità \\(\\mathrm{CH_2}\\), di \\(14{,}027\\ \\mathrm{g/mol}\\): la differenza è \\({{d}}\\cdot14{,}027\\simeq{{risposta|3}}\\ \\mathrm{g/mol}\\).',
    format='\\({{valore|3}}\\ \\mathrm{g/mol}\\)',
    distractors=[
        ('12.011*d', 'Ogni unità aggiunge anche due atomi di idrogeno.'),
        ('16.043*d', 'L’unità ripetuta è \\(\\mathrm{CH_2}\\), con due soli idrogeni.'),
        ('14.027', 'Ogni atomo di carbonio in più porta la sua unità \\(\\mathrm{CH_2}\\).'),
        ('28.054*d', 'Un atomo di carbonio in più corrisponde a una sola unità \\(\\mathrm{CH_2}\\).'),
    ],
)

m(
    'pc24-insaturazione',
    'grado di insaturazione',
    [k('grado di insaturazione')],
    'media',
    80,
    [v('c', 2, 12), v('D', 1, 6)],
    ['min(1,max(0,c-D+1))'],
    'D',
    'risposta-D',
    'Quale grado di insaturazione ha l’idrocarburo \\(\\mathrm{C_{{{c}}}H_{{{2*c+2-2*D}}}}\\), cioè quanti anelli e legami multipli contiene in tutto?',
    'Il grado vale \\((2c+2-h)/2=(2\\cdot{{c}}+2-{{2*c+2-2*D}})/2={{risposta}}\\): un doppio legame o un anello contano uno, un triplo legame due.',
    format='\\({{valore}}\\)',
    distractors=[
        ('2*D', 'La differenza di idrogeni va divisa per due.'),
        ('D-1', 'Si parte da \\(2c+2\\), il numero di idrogeni dell’alcano.'),
        ('D+c-1', 'Il massimo di idrogeni è quello dell’alcano, \\(2c+2\\).'),
        ('-D', 'Si sottraggono gli idrogeni presenti dal massimo possibile.'),
    ],
)

m(
    'pc24-insaturazione-eteroatomi',
    'grado di insaturazione con eteroatomi',
    [k('grado di insaturazione')],
    'alta',
    100,
    [v('c', 3, 12), v('D', 1, 6), v('n', 1, 2), v('o', 1, 3), v('x', 1, 2)],
    ['min(1,max(0,2*c+2+n-x-2*D))'],
    'D',
    'risposta-D',
    'Un composto contiene \\({{c}}\\) atomi di carbonio, \\({{2*c+2+n-x-2*D}}\\) di idrogeno, \\({{n}}\\) di azoto, \\({{o}}\\) di ossigeno e \\({{x}}\\) di cloro. Qual è il suo grado di insaturazione?',
    'Con \\((2c+2+n-h-x)/2\\), dove l’ossigeno non compare, si ottiene \\((2\\cdot{{c}}+2+{{n}}-{{2*c+2+n-x-2*D}}-{{x}})/2={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('D+o', 'L’ossigeno forma due legami e lascia invariato il conto degli idrogeni.'),
        ('D-n', 'L’azoto, con tre legami, porta un idrogeno in più: si somma.'),
        ('D+x', 'Ogni alogeno prende il posto di un idrogeno e si sottrae come lui.'),
        ('2*D', 'La differenza va divisa per due.'),
    ],
    avanzato=True,
)

m(
    'pc24-isomeria',
    'isomeria di struttura',
    [k('isomeria di struttura')],
    'base',
    70,
    [v('c', 4, 12), v('a', 2, 10)],
    ['min(1,max(0,c-a-1))'],
    '1',
    '0',
    'L’alcol \\(\\mathrm{C_{{{c}}}H_{{{2*c+1}}}OH}\\) e l’etere \\(\\mathrm{C_{{{a}}}H_{{{2*a+1}}}OC_{{{c-a}}}H_{{{2*(c-a)+1}}}}\\) hanno la stessa formula molecolare. Che relazione c’è fra i due composti?',
    'Le due molecole contengono gli stessi atomi, \\(\\mathrm{C_{{{c}}}H_{{{2*c+2}}}O}\\), collegati in modo diverso: nell’alcol l’ossigeno porta un idrogeno, nell’etere sta fra due atomi di carbonio. Sono isomeri di struttura, con proprietà diverse.',
    choices=[
        ('sono isomeri di struttura: stessi atomi, collegati in modo diverso', None),
        (
            'sono due conformazioni della stessa molecola',
            'Le conformazioni si trasformano per rotazione; qui cambiano i legami.',
        ),
        ('sono enantiomeri', 'Gli enantiomeri hanno gli stessi legami e sono immagini speculari.'),
        (
            'sono membri successivi di una serie omologa',
            'I membri di una serie omologa differiscono per un’unità \\(\\mathrm{CH_2}\\).',
        ),
        ('sono isomeri geometrici', 'L’isomeria cis-trans richiede un doppio legame con gli stessi collegamenti.'),
    ],
)

m(
    'pc24-conformazione',
    'conformazione',
    [k('conformazione')],
    'base',
    70,
    [v('T', 200, 400, 10)],
    ['abs(T)'],
    '1',
    '0',
    'A \\({{T}}\\ \\mathrm K\\) una molecola di etano passa di continuo dalla conformazione sfalsata a quella eclissata, ruotando intorno al legame carbonio-carbonio. Che cosa sono le due conformazioni?',
    'Le conformazioni sono disposizioni della stessa molecola che si trasformano l’una nell’altra per rotazione intorno a un legame semplice, miliardi di volte al secondo: restano una sola sostanza.',
    choices=[
        ('disposizioni della stessa sostanza, che si trasformano l’una nell’altra per rotazione', None),
        (
            'due isomeri di struttura separabili',
            'Gli isomeri si trasformano l’uno nell’altro soltanto rompendo legami.',
        ),
        ('due enantiomeri', 'Le due conformazioni si interconvertono in pochi istanti per rotazione.'),
        (
            'due sostanze con temperature di ebollizione diverse',
            'La rotazione è troppo rapida per separare due sostanze.',
        ),
        ('gli isomeri cis e trans dell’etano', 'Intorno al legame semplice la rotazione è libera.'),
    ],
)

LR = 'log10(2.08366e10*T*exp(-E/(0.0083145*T)))'
m(
    'pc24-barriera',
    'frequenza di rotazione',
    [k('conformazione')],
    'alta',
    120,
    [vs('E', [8, 10, 12, 14, 16, 20, 25]), v('T', 200, 400, 20)],
    [f'max(0,abs({LR}-round({LR}))-0.05)'],
    f'floor({LR})',
    f'risposta-floor({LR})',
    'Una molecola ha una barriera di rotazione di \\({{E}}\\ \\mathrm{kJ/mol}\\) fra due conformazioni. Con la frequenza \\(k_\\mathrm BT/h\\) e il fattore di Boltzmann, quante volte al secondo ruota, come ordine di grandezza, a \\({{T}}\\ \\mathrm K\\)?',
    'La frequenza \\(k_\\mathrm BT/h\\) vale circa \\(2{,}08\\cdot10^{10}\\cdot{{T}}\\ \\mathrm{s^{-1}}\\), e il fattore \\(e^{-E/RT}\\) vale \\(e^{-{{E/(0.0083145*T)|2}}}\\): il prodotto è dell’ordine di \\(10^{{{risposta}}}\\ \\mathrm{s^{-1}}\\).',
    format='\\(10^{{{valore}}}\\ \\mathrm{s^{-1}}\\)',
    distractors=[
        ('floor(log10(2.08366e10*T))', 'Il fattore di Boltzmann riduce di molto la frequenza.'),
        (
            'floor(log10(exp(-E/(0.0083145*T))))',
            'Il fattore di Boltzmann va moltiplicato per la frequenza \\(k_\\mathrm BT/h\\).',
        ),
        (
            'floor(log10(2.08366e10*T)-E/(0.0083145*T))',
            'Il fattore di Boltzmann è una potenza di \\(e\\), con il logaritmo naturale.',
        ),
        (
            'floor(log10(2.08366e10*T*exp(-E/(0.0083145*298.15))))',
            'La temperatura entra anche nel fattore di Boltzmann.',
        ),
    ],
    avanzato=True,
)

m(
    'pc24-cicloalcano',
    'cicloalcano',
    [k('cicloalcano')],
    'base',
    80,
    [v('n', 3, 30)],
    ['abs(n)'],
    '14.027*n',
    'risposta-14.027*n',
    'Quale massa molare ha il cicloalcano con un anello di \\({{n}}\\) atomi di carbonio ' + MASSE + '?',
    'Chiudendo la catena ad anello si perdono due idrogeni: la formula è \\(\\mathrm C_{{{n}}}\\mathrm H_{{{2*n}}}\\), e la massa \\({{n}}\\cdot14{,}027\\simeq{{risposta|2}}\\ \\mathrm{g/mol}\\).',
    format='\\({{valore|2}}\\ \\mathrm{g/mol}\\)',
    distractors=[
        ('14.027*n+2.016', 'Quella è la massa dell’alcano a catena aperta: l’anello ha due idrogeni in meno.'),
        ('14.027*n-2.016', 'Due idrogeni in meno corrispondono a un doppio legame in più.'),
        ('13.019*n', 'Ogni carbonio dell’anello porta due idrogeni.'),
        ('12.011*n', 'Anche gli atomi di idrogeno contribuiscono alla massa molare.'),
    ],
)

m(
    'pc24-multipli',
    'alcheni e alchini',
    [k('alchene'), k('alchino')],
    'media',
    90,
    [v('n', 3, 16), v('d', 0, 3), v('t', 0, 2)],
    ['min(1,d+t)', 'min(1,max(0,n-d-t))', 'min(1,max(0,2*n-2*d-4*t))'],
    '2*n+2-2*d-4*t',
    'risposta-2*n-2+2*d+4*t',
    'Un idrocarburo a catena aperta ha \\({{n}}\\) atomi di carbonio, \\({{d}}\\) doppi legami e \\({{t}}\\) tripli legami carbonio-carbonio. Quanti atomi di idrogeno contiene?',
    'L’alcano con \\({{n}}\\) atomi di carbonio ha \\({{2*n+2}}\\) idrogeni; ogni doppio legame ne toglie due e ogni triplo quattro: \\({{2*n+2}}-2\\cdot{{d}}-4\\cdot{{t}}={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('2*n+2', 'Ogni legame multiplo toglie idrogeni rispetto all’alcano.'),
        ('2*n+2-d-2*t', 'Ogni legame in più fra due carboni toglie due idrogeni, uno per parte.'),
        ('2*n+2-4*d-2*t', 'I doppi legami tolgono due idrogeni, i tripli quattro.'),
        ('2*n-2*d-4*t', 'L’alcano di partenza ha \\(2n+2\\) idrogeni.'),
    ],
)

m(
    'pc24-cis-trans',
    'isomeria geometrica',
    [k('isomeria geometrica')],
    'media',
    80,
    [v('a', 2, 6), v('b', 2, 6)],
    ['abs(a)'],
    '1',
    '0',
    'Quale di questi composti presenta isomeria cis-trans?',
    'Nel doppio legame interno ogni carbonio porta un idrogeno e una catena alchilica: i gruppi possono stare dalla stessa parte o da parti opposte, e si hanno due isomeri distinti.',
    choices=[
        ('\\(\\mathrm{CH_3(CH_2)_{{{a}}}CH{=}CH(CH_2)_{{{b}}}CH_3}\\)', None),
        ('\\(\\mathrm{CH_2{=}CH(CH_2)_{{{a+b}}}CH_3}\\)', 'Il primo carbonio del doppio legame porta due idrogeni.'),
        ('\\(\\mathrm{(CH_3)_2C{=}CH(CH_2)_{{{b}}}CH_3}\\)', 'Un carbonio del doppio legame porta due metili uguali.'),
        ('\\(\\mathrm{CH_3(CH_2)_{{{a+b+2}}}CH_3}\\)', 'Senza doppio legame la rotazione intorno ai legami è libera.'),
        (
            '\\(\\mathrm{CH_3(CH_2)_{{{a}}}C{\\equiv}C(CH_2)_{{{b}}}CH_3}\\)',
            'Il triplo legame impone una geometria lineare, con un solo sostituente per carbonio.',
        ),
    ],
)

m(
    'pc24-chiralita',
    'chiralità',
    [k('chiralità'), k('centro stereogenico')],
    'media',
    80,
    [v('a', 2, 7), v('b', 2, 7)],
    ['abs(a-b)'],
    '1',
    '0',
    'Quale di queste molecole è chirale?',
    'Il carbonio che porta l’ossidrile ha quattro gruppi diversi: un idrogeno, l’ossidrile e due catene di lunghezza diversa. È un centro stereogenico, e la molecola non è sovrapponibile alla sua immagine speculare.',
    choices=[
        ('\\(\\mathrm{CH_3(CH_2)_{{{b}}}CH(OH)(CH_2)_{{{a}}}CH_3}\\)', None),
        (
            '\\(\\mathrm{CH_3(CH_2)_{{{a}}}CH(OH)(CH_2)_{{{a}}}CH_3}\\)',
            'Il carbonio che porta l’ossidrile ha due catene uguali.',
        ),
        ('\\(\\mathrm{HO(CH_2)_{{{a+b+1}}}CH_3}\\)', 'Nessun carbonio porta quattro gruppi diversi.'),
        ('\\(\\mathrm{CH_3(CH_2)_{{{a}}}C(CH_3)_2OH}\\)', 'Il carbonio con l’ossidrile porta due metili uguali.'),
        ('\\(\\mathrm{CH_3CH(OH)CH_3}\\)', 'Il carbonio centrale porta due metili uguali.'),
    ],
)

m(
    'pc24-stereoisomeri',
    'numero di stereoisomeri',
    [k('centro stereogenico'), k('enantiomero')],
    'media',
    80,
    [v('a', 1, 6), v('b', 1, 5)],
    ['abs(a)'],
    'pow(2,a+b)',
    'risposta-pow(2,a+b)',
    'Una molecola contiene centri stereogenici: \\({{a}}\\) nella catena e \\({{b}}\\) nell’anello. Quanti stereoisomeri può avere al massimo?',
    'Ogni centro può avere due configurazioni, e le scelte si combinano: \\(2^{{{a+b}}}={{risposta}}\\) stereoisomeri al massimo, cioè \\({{risposta/2}}\\) coppie di enantiomeri.',
    format='\\({{valore}}\\)',
    distractors=[
        ('2*(a+b)', 'Le configurazioni dei centri si combinano: il numero cresce come potenza di due.'),
        ('pow(a+b,2)', 'Ogni centro raddoppia le possibilità: si eleva due al numero dei centri.'),
        ('pow(2,a+b-1)', 'Quello è il numero delle coppie di enantiomeri.'),
        ('pow(2,a)+pow(2,b)', 'I centri della catena e dell’anello si combinano: le possibilità si moltiplicano.'),
    ],
)

m(
    'pc24-enantiomero',
    'enantiomero',
    [k('enantiomero')],
    'base',
    70,
    [v('a', 2.0, 60.0, 0.5)],
    ['abs(a)'],
    '-a',
    'risposta+a',
    'Una soluzione di un enantiomero puro ruota il piano della luce polarizzata di \\(+{{a}}^\\circ\\). Di quanto lo ruota una soluzione dell’altro enantiomero, alla stessa concentrazione?',
    'Gli enantiomeri ruotano il piano della luce polarizzata di angoli uguali e opposti: \\({{sign(risposta)|1}}^\\circ\\).',
    format='\\({{sign(valore)|1}}^\\circ\\)',
    distractors=[
        ('a', 'I due enantiomeri ruotano la luce di angoli opposti.'),
        ('-2*a', 'L’angolo ha lo stesso valore assoluto, con segno opposto.'),
        ('-a/2', 'Alla stessa concentrazione la rotazione ha lo stesso valore assoluto.'),
        ('2*a', 'La rotazione cambia segno e conserva il valore assoluto.'),
    ],
)

m(
    'pc24-miscela',
    'miscela di enantiomeri',
    [k('enantiomero'), k('chiralità')],
    'media',
    90,
    [v('a', 5.0, 60.0, 2.5), v('p', 55, 95, 5)],
    ['abs(a)'],
    'a*(2*p-100)/100',
    'risposta-a*(2*p-100)/100',
    'Un enantiomero puro ruota il piano della luce polarizzata di \\(+{{a}}^\\circ\\). Quanto ruota una miscela che ne contiene il \\({{p}}\\%\\) e per il resto l’altro enantiomero, alla stessa concentrazione totale?',
    'I due enantiomeri ruotano di angoli opposti: la miscela ruota di \\({{a}}\\cdot({{p}}-{{100-p}})/100={{risposta|2}}^\\circ\\). Con le due forme in parti uguali la rotazione si annulla.',
    format='\\({{valore|2}}^\\circ\\)',
    distractors=[
        ('a*p/100', 'L’altro enantiomero ruota in verso opposto e compensa una parte della rotazione.'),
        ('a', 'Nella miscela l’altro enantiomero compensa una parte della rotazione.'),
        ('0', 'Una miscela ruota la luce quando uno dei due enantiomeri prevale.'),
        ('a*(100-p)/100', 'Si sottrae il contributo dell’enantiomero in minoranza.'),
    ],
)

m(
    'pc24-aromatico',
    'energia di risonanza del benzene',
    [k('idrocarburo aromatico')],
    'media',
    100,
    [v('h1', 110.0, 130.0, 0.5), v('hb', 196, 216)],
    ['abs(hb)'],
    '3*h1-hb',
    'risposta-3*h1+hb',
    'L’idrogenazione di un doppio legame isolato in un anello a sei atomi libera \\({{h1}}\\ \\mathrm{kJ/mol}\\); quella del benzene a cicloesano ne libera \\({{hb}}\\). Quanto vale l’energia di risonanza del benzene?',
    'Tre doppi legami isolati libererebbero \\(3\\cdot{{h1}}={{3*h1}}\\ \\mathrm{kJ/mol}\\); il benzene ne libera \\({{hb}}\\). La differenza, \\({{risposta|1}}\\ \\mathrm{kJ/mol}\\), misura la stabilità data dalla delocalizzazione degli elettroni.',
    format='\\({{valore|1}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('3*h1', 'Va sottratto il calore liberato davvero dal benzene.'),
        ('3*h1+hb', 'I due calori si sottraggono: il benzene libera meno del previsto.'),
        ('hb-h1', 'Il confronto si fa con tre doppi legami isolati.'),
        ('hb/3', 'Si confronta il calore totale del benzene con quello di tre doppi legami isolati.'),
    ],
)

m(
    'pc24-estere',
    'gruppo funzionale',
    [k('gruppo funzionale')],
    'base',
    70,
    [v('a', 2, 9), v('b', 2, 6)],
    ['abs(a)'],
    '1',
    '0',
    'A quale classe appartiene il composto \\(\\mathrm{C_{{{a}}}H_{{{2*a+1}}}COOC_{{{b}}}H_{{{2*b+1}}}}\\)?',
    "Il gruppo \\(\\mathrm{R{-}COO{-}R'}\\) fra due catene carboniose è quello degli esteri, che si formano da un acido carbossilico e da un alcol.",
    choices=[
        ('estere', None),
        ('acido carbossilico', 'L’ossigeno del gruppo è legato a un altro carbonio, al posto dell’idrogeno acido.'),
        ('etere', 'Nell’etere l’ossigeno sta fra due carboni senza un carbonile vicino.'),
        ('chetone', 'Nel chetone il carbonile è legato a due carboni, senza un secondo ossigeno.'),
        ('aldeide', 'L’aldeide ha il gruppo \\(\\mathrm{R{-}CHO}\\) in fondo alla catena.'),
    ],
)

m(
    'pc24-chetone',
    'gruppo funzionale',
    [k('gruppo funzionale')],
    'base',
    70,
    [v('a', 2, 9), v('b', 2, 6)],
    ['abs(a)'],
    '1',
    '0',
    'A quale classe appartiene il composto \\(\\mathrm{C_{{{a}}}H_{{{2*a+1}}}COC_{{{b}}}H_{{{2*b+1}}}}\\)?',
    "Il carbonile \\(\\mathrm{R{-}CO{-}R'}\\) legato a due catene carboniose è il gruppo dei chetoni, come nell’acetone.",
    choices=[
        ('chetone', None),
        ('aldeide', 'Nell’aldeide il carbonile sta in fondo alla catena e porta un idrogeno.'),
        ('estere', 'Nell’estere il carbonile è legato a un secondo ossigeno.'),
        ('alcol', "Il gruppo \\(\\mathrm{R{-}CO{-}R'}\\) è un carbonile, senza ossidrile."),
        ('acido carbossilico', 'Manca il gruppo \\(\\mathrm{R{-}COOH}\\) degli acidi.'),
    ],
)

BR = 159.81
m(
    'pc24-addizione',
    'reazione di addizione',
    [k('reazione di addizione')],
    'media',
    100,
    [v('n', 2, 12), v('g', 1.0, 20.0, 0.5)],
    ['abs(g)'],
    f'g/(14.027*n)*{BR}',
    f'risposta-g/(14.027*n)*{BR}',
    'Quanti grammi di bromo, \\(\\mathrm{Br_2}\\) (159,81 g/mol), si addizionano a \\({{g}}\\ \\mathrm g\\) dell’alchene \\(\\mathrm C_{{{n}}}\\mathrm H_{{{2*n}}}\\), che ha un solo doppio legame '
    + MASSE
    + '?',
    'Le moli di alchene sono \\({{g}}/{{14.027*n|3}}\\); ciascuna addiziona una mole di bromo, e la massa è \\({{risposta|2}}\\ \\mathrm g\\). La soluzione di bromo si scolora: è il saggio dei doppi legami.',
    format='\\({{valore|2}}\\ \\mathrm g\\)',
    distractors=[
        ('g/(14.027*n)*79.905', 'Ogni doppio legame addiziona una molecola di bromo, con due atomi.'),
        (f'g*{BR}/(12.011*n)', 'La massa molare dell’alchene comprende anche gli idrogeni.'),
        (f'2*g/(14.027*n)*{BR}', 'Un solo doppio legame addiziona una sola molecola di bromo.'),
        (f'g/{BR}*14.027*n', 'Il rapporto delle masse molari è rovesciato.'),
    ],
)

m(
    'pc24-sostituzione',
    'reazione di sostituzione',
    [k('reazione di sostituzione')],
    'base',
    70,
    [v('n', 2, 21)],
    ['abs(n)'],
    '1',
    '0',
    'Alla luce, l’alcano \\(\\mathrm{C_{{{n}}}H_{{{2*n+2}}}}\\) reagisce con il cloro formando \\(\\mathrm{C_{{{n}}}H_{{{2*n+1}}}Cl}\\) e acido cloridrico. Di che tipo di reazione si tratta?',
    'Un atomo di cloro prende il posto di un idrogeno, con un meccanismo a catena di radicali liberi: è una sostituzione, la reazione tipica degli alcani.',
    choices=[
        ('sostituzione: un atomo di cloro prende il posto di un idrogeno', None),
        ('addizione al legame multiplo', 'L’alcano non ha legami multipli a cui aggiungere atomi.'),
        ('eliminazione', 'Nel prodotto non si forma alcun doppio legame.'),
        ('condensazione', 'Una condensazione unisce due molecole liberandone una piccola, di solito acqua.'),
        ('combustione completa', 'Senza ossigeno non si formano anidride carbonica e acqua.'),
    ],
)

m(
    'pc24-eliminazione',
    'reazione di eliminazione',
    [k('reazione di eliminazione')],
    'base',
    70,
    [v('n', 2, 21)],
    ['abs(n)'],
    '1',
    '0',
    'Scaldato con un acido, l’alcol \\(\\mathrm{C_{{{n}}}H_{{{2*n+1}}}OH}\\) perde una molecola di acqua e forma \\(\\mathrm{C_{{{n}}}H_{{{2*n}}}}\\). Di che tipo di reazione si tratta?',
    'L’ossidrile e un idrogeno lasciano due carboni adiacenti, che restano uniti da un doppio legame: è un’eliminazione, il contrario dell’addizione.',
    choices=[
        ('eliminazione: due gruppi lasciano carboni adiacenti e si forma un doppio legame', None),
        ('addizione', 'Il prodotto ha meno atomi dell’alcol, e un legame multiplo in più.'),
        ('sostituzione', 'Nessun gruppo prende il posto dell’ossidrile.'),
        ('ossidazione ad aldeide', 'Un’aldeide conserverebbe l’atomo di ossigeno.'),
        ('combustione', 'Il carbonio resta nel prodotto organico.'),
    ],
)

m(
    'pc24-legami',
    'formula di struttura',
    [k('formula di struttura'), k('catena carboniosa')],
    'base',
    70,
    [v('n', 2, 25)],
    ['abs(n)'],
    '3*n+1',
    'risposta-3*n-1',
    'Nella formula di struttura dell’alcano lineare con \\({{n}}\\) atomi di carbonio ogni legame è un trattino. Quanti trattini compaiono?',
    'I legami carbonio-carbonio sono \\({{n-1}}\\), quelli carbonio-idrogeno \\({{2*n+2}}\\): in tutto \\({{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('2*n+2', 'Si contano anche i legami fra gli atomi di carbonio.'),
        ('n-1', 'Si contano anche i legami carbonio-idrogeno.'),
        ('4*n', 'Ogni legame carbonio-carbonio va contato una sola volta.'),
        ('3*n+2', 'In una catena aperta i legami carbonio-carbonio sono uno in meno degli atomi.'),
    ],
)

m(
    'pc24-condensata',
    'formula condensata',
    [k('formula condensata'), k('formula bruta')],
    'base',
    80,
    [v('a', 2, 7), v('b', 2, 7)],
    ['abs(a)'],
    '1',
    '0',
    'Quale formula molecolare corrisponde alla formula condensata \\(\\mathrm{CH_3(CH_2)_{{{a}}}CH(CH_3)(CH_2)_{{{b}}}CH_3}\\)?',
    'Gli atomi di carbonio sono \\(1+{{a}}+1+1+{{b}}+1={{a+b+4}}\\) e gli idrogeni \\(3+{{2*a}}+1+3+{{2*b}}+3={{2*(a+b+4)+2}}\\): è un alcano ramificato.',
    choices=[
        ('\\(\\mathrm C_{{{a+b+4}}}\\mathrm H_{{{2*(a+b+4)+2}}}\\)', None),
        (
            '\\(\\mathrm C_{{{a+b+3}}}\\mathrm H_{{{2*(a+b+3)+2}}}\\)',
            'Il metile fra parentesi è un atomo di carbonio in più.',
        ),
        (
            '\\(\\mathrm C_{{{a+b+4}}}\\mathrm H_{{{2*(a+b+4)}}}\\)',
            'La molecola è un alcano, senza anelli né legami multipli.',
        ),
        (
            '\\(\\mathrm C_{{{a+b+2}}}\\mathrm H_{{{2*(a+b+2)+2}}}\\)',
            'Vanno contati i tre metili e il gruppo CH, oltre ai gruppi fra parentesi.',
        ),
        (
            '\\(\\mathrm C_{{{a+b+4}}}\\mathrm H_{{{2*(a+b+4)+3}}}\\)',
            'Il carbonio della ramificazione porta un solo idrogeno.',
        ),
    ],
)

m(
    'pc24-scheletro',
    'formula a scheletro',
    [k('formula a scheletro')],
    'base',
    80,
    [v('n', 3, 22)],
    ['abs(n)'],
    '2*n+1',
    'risposta-2*n-1',
    'Una formula a scheletro è una linea a zig-zag con \\({{n}}\\) punti, fra vertici ed estremi, e un gruppo \\(\\mathrm{OH}\\) scritto a uno degli estremi. Quanti atomi di idrogeno legati al carbonio sottintende?',
    'Ogni punto è un atomo di carbonio: l’estremo libero porta tre idrogeni, i \\({{n-2}}\\) vertici interni due ciascuno, il carbonio legato all’ossidrile due. In tutto \\({{risposta}}\\), come nell’alcol \\(\\mathrm C_{{{n}}}\\mathrm H_{{{2*n+1}}}\\mathrm{OH}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('2*n+2', 'L’idrogeno dell’ossidrile è scritto: si contano quelli sottintesi sui carboni.'),
        ('2*n', 'L’estremo libero è un gruppo \\(\\mathrm{CH_3}\\), con tre idrogeni.'),
        ('4*n', 'Ogni carbonio usa una parte dei suoi quattro legami per legarsi agli altri atomi.'),
        ('2*n+3', 'Il carbonio legato all’ossidrile porta soltanto due idrogeni.'),
    ],
)

m(
    'pc24-alchilico',
    'gruppo alchilico',
    [k('gruppo alchilico')],
    'base',
    60,
    [v('n', 2, 25)],
    ['abs(n)'],
    '2*n+1',
    'risposta-2*n-1',
    'Quanti atomi di idrogeno ha il gruppo alchilico lineare con \\({{n}}\\) atomi di carbonio, della famiglia del metile e dell’etile?',
    'Un gruppo alchilico deriva da un alcano, \\(\\mathrm C_n\\mathrm H_{2n+2}\\), che perde un idrogeno: \\(2\\cdot{{n}}+1={{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('2*n+2', 'Il gruppo alchilico ha un idrogeno in meno dell’alcano.'),
        ('2*n', 'All’alcano si toglie un solo idrogeno.'),
        ('2*n-1', 'L’alcano di partenza ha \\(2n+2\\) idrogeni.'),
        ('n+1', 'Ogni carbonio interno della catena porta due idrogeni.'),
    ],
)

m(
    'pc24-nomenclatura',
    'nomenclatura sistematica',
    [k('nomenclatura sistematica')],
    'media',
    80,
    [v('a', 2, 8), v('b', 2, 8)],
    ['abs(a-b)'],
    'min(a,b)+2',
    'risposta-min(a,b)-2',
    'Nell’alcano \\(\\mathrm{CH_3(CH_2)_{{{a}}}CH(CH_3)(CH_2)_{{{b}}}CH_3}\\), con quale numero si indica la posizione del metile nel nome IUPAC?',
    'La catena più lunga ha \\({{a+b+3}}\\) atomi di carbonio; numerandola dall’estremo più vicino al ramo, il metile cade sul carbonio \\({{risposta}}\\).',
    format='\\({{valore}}\\)',
    distractors=[
        ('max(a,b)+2', 'Si numera dall’estremo più vicino alla ramificazione.'),
        ('a+b+3', 'Quella è la lunghezza della catena principale.'),
        ('min(a,b)+1', 'Il carbonio terminale della catena ha il numero 1.'),
        ('a+b+4', 'Il metile è un sostituente e resta fuori dalla catena principale.'),
    ],
)

m(
    'pc24-polimero',
    'polimero',
    [k('polimero')],
    'base',
    80,
    [v('M', 20, 500, 20)],
    ['abs(M)'],
    'M*1000/28.054',
    'risposta-M*1000/28.054',
    'Il polietilene è un polimero formato da molecole di etilene, \\(\\mathrm{C_2H_4}\\) (28,054 g/mol), unite in catena. Quante unità contiene, circa, una catena di massa molare \\({{M}}\\ \\mathrm{kg/mol}\\)?',
    'Ogni molecola di etilene diventa un’unità della catena: \\({{M*1000}}/28{,}054\\simeq{{risposta|0}}\\) unità.',
    format='\\({{valore|0}}\\)',
    distractors=[
        ('M*1000/14.027', 'L’unità ripetuta viene dall’etilene, con due atomi di carbonio.'),
        ('M*1000/26.038', 'Il polietilene viene dall’etilene, \\(\\mathrm{C_2H_4}\\).'),
        ('M/28.054', 'La massa della catena va espressa in grammi per mole.'),
        ('M*1000/28.054/2', 'Ogni molecola di etilene diventa un’unità della catena.'),
    ],
)

m(
    'pc24-catena',
    'catena carboniosa',
    [k('catena carboniosa')],
    'base',
    70,
    [v('n', 3, 40)],
    ['abs(n)'],
    '1',
    '0',
    'Una catena di \\({{n}}\\) atomi di carbonio uniti da legami semplici è stabile all’aria; una catena di silicio della stessa lunghezza non esiste. Quale proprietà spiega la differenza?',
    'Il legame semplice carbonio-carbonio ha un’energia media di circa 347 kJ/mol, quello silicio-silicio di circa 226: con legami forti con sé stesso il carbonio forma catene di qualunque lunghezza, ramificate o chiuse ad anello.',
    choices=[
        ('il legame C–C, circa 347 kJ/mol, è molto più forte del legame Si–Si, circa 226 kJ/mol', None),
        (
            'il silicio ha meno elettroni di valenza del carbonio',
            'Carbonio e silicio stanno nel gruppo 14, con quattro elettroni di valenza.',
        ),
        ('il carbonio forma soltanto legami semplici', 'Il carbonio forma anche legami doppi e tripli.'),
        ('il silicio è un gas a temperatura ambiente', 'Il silicio è un solido cristallino.'),
        ('i legami fra atomi di carbonio sono ionici', 'I legami fra atomi di carbonio sono covalenti.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('chemistry-24')
