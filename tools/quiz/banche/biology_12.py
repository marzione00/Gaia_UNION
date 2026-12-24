# Banca di biology-12 «Mutazioni e soglia d'errore» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('biology-12')
k = lambda *p: cerca(C, *p)
B = Banca('biology-12', 86, 'Biologia', 'base', "Mutazioni e soglia d'errore · modelli parametrici")
m = B.modello


def sci(x, d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


CODONI = [
    ('l’acido glutammico resta: la mutazione è sinonima', None),
    ('la valina sostituisce l’acido glutammico: senso alterato', None),
    ('la traduzione si ferma: la mutazione è nonsenso', None),
]

m(
    'pb12-sinonima',
    'mutazione sinonima',
    [k('mutazione sinonima'), k('sostituzione')],
    'base',
    70,
    [v('p', 2, 400)],
    ['abs(p)'],
    '1',
    '0',
    'Nel codone \\({{p}}\\) di un mRNA la sequenza GAG, che indica acido glutammico, diventa GAA per una sostituzione. Che cosa accade alla proteina?',
    'GAA indica ancora acido glutammico: la sostituzione è una mutazione sinonima, possibile perché il codice è degenerato, e la proteina resta la stessa.',
    choices=[
        ('resta la stessa: la mutazione è sinonima', None),
        ('riceve valina: senso alterato', 'GAA indica acido glutammico, come GAG.'),
        ('si interrompe: mutazione nonsenso', 'GAA è un codone di senso.'),
        ('cambia tutta la sequenza successiva', 'Una sostituzione lascia invariata la cornice di lettura.'),
        ('si allunga di un amminoacido', 'La sostituzione cambia una base senza aggiungerne.'),
    ],
)

m(
    'pb12-senso',
    'mutazione di senso alterato',
    [k('mutazione di senso alterato'), k('mutazione')],
    'base',
    70,
    [v('p', 2, 400)],
    ['abs(p)'],
    '1',
    '0',
    'Nel codone \\({{p}}\\) di un gene la sequenza GAG dell’mRNA diventa GUG. Come si classifica la mutazione?',
    'GUG indica valina al posto dell’acido glutammico: è una mutazione di senso alterato, la stessa che nell’emoglobina causa l’anemia falciforme.',
    choices=[
        ('di senso alterato: valina al posto dell’acido glutammico', None),
        ('sinonima', 'GUG indica un amminoacido diverso.'),
        ('nonsenso', 'GUG è un codone di senso.'),
        ('inserzione', 'Il numero di basi resta lo stesso.'),
        ('spostamento della cornice', 'Una sostituzione mantiene la cornice di lettura.'),
    ],
)

m(
    'pb12-nonsenso',
    'mutazione nonsenso',
    [k('mutazione nonsenso')],
    'base',
    70,
    [v('p', 20, 400)],
    ['abs(p)'],
    '1',
    '0',
    'In una proteina di 450 amminoacidi, il codone \\({{p}}\\), GAG, diventa UAG per una sostituzione. Che cosa accade?',
    'UAG è un codone di arresto: la mutazione è nonsenso, e la traduzione si ferma, producendo una proteina troncata di \\({{p-1}}\\) amminoacidi, di solito inutile.',
    choices=[
        ('la proteina si interrompe, troncata: mutazione nonsenso', None),
        ('la proteina resta la stessa', 'UAG è un codone di arresto.'),
        ('un amminoacido viene sostituito', 'UAG indica l’arresto nel codice standard.'),
        ('la proteina si allunga', 'L’arresto accorcia la proteina.'),
        ('la cornice di lettura si sposta', 'Una sostituzione mantiene la cornice.'),
    ],
)

m(
    'pb12-transizioni',
    'transizioni e trasversioni',
    [k('transizione'), k('trasversione')],
    'media',
    90,
    [v('N', 40, 400, 10), v('t', 10, 350, 5)],
    ['max(0,N-t-5)', 'abs(t*2-N)'],
    't/(N-t)',
    'risposta-t/(N-t)',
    'Su \\({{N}}\\) sostituzioni osservate in un gene, \\({{t}}\\) scambiano una purina con un’altra purina o una pirimidina con un’altra pirimidina. Quanto vale il rapporto fra transizioni e trasversioni?',
    'Le transizioni sono \\({{t}}\\), le trasversioni, che scambiano una purina con una pirimidina, \\({{N-t}}\\): il rapporto è \\({{risposta|2}}\\). A caso sarebbe 0,5, perché le trasversioni possibili sono il doppio; in natura le transizioni prevalgono.',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('t/N', 'Quella è la frazione delle transizioni sul totale.'),
        ('(N-t)/t', 'Il rapporto è rovesciato.'),
        ('(N-t)/N', 'Quella è la frazione delle trasversioni.'),
        ('t/(N-t)/2', 'Il rapporto si calcola sui conteggi osservati.'),
    ],
)

m(
    'pb12-tipo',
    'classificare una sostituzione',
    [k('trasversione'), k('transizione')],
    'base',
    70,
    [v('p', 10, 900, 10)],
    ['abs(p)'],
    '1',
    '0',
    'Nella posizione \\({{p}}\\) di un gene una citosina diventa adenina. Come si classifica la sostituzione?',
    'La citosina è una pirimidina e l’adenina una purina: la sostituzione scambia le due classi ed è una trasversione. A→G o C→T sarebbero transizioni.',
    choices=[
        ('trasversione', None),
        ('transizione', 'Una transizione resta nella stessa classe, purina con purina o pirimidina con pirimidina.'),
        ('delezione', 'Il numero di basi resta lo stesso.'),
        ('inserzione', 'Il numero di basi resta lo stesso.'),
        ('duplicazione', 'Cambia una sola base.'),
    ],
)

m(
    'pb12-inserzione',
    'inserzione e cornice di lettura',
    [k('inserzione'), k('cornice di lettura')],
    'base',
    70,
    [vs('kk', [1, 2, 4, 5, 7, 8, 10, 11]), v('p', 5, 300, 5)],
    ['abs(p)'],
    '1',
    '0',
    'Nel codone \\({{p}}\\) di un gene si inseriscono \\({{kk}}\\) basi. Che cosa accade ai codoni successivi?',
    'Il numero di basi inserite è diverso da un multiplo di tre, e la cornice di lettura si sposta: tutti i codoni successivi cambiano, e presto compare per caso un codone di arresto.',
    choices=[
        ('cambiano tutti, perché la cornice di lettura si sposta', None),
        ('restano tutti uguali', 'Un inserto di lunghezza diversa da un multiplo di tre sposta la lettura.'),
        ('cambia soltanto il codone \\({{p}}\\)', 'La lettura procede a triplette dopo l’inserto.'),
        ('si aggiunge un amminoacido e il resto resta uguale', 'Questo accade soltanto per inserti di tre basi.'),
        ('la proteina si allunga di \\({{kk}}\\) amminoacidi', 'Le basi inserite spostano la lettura.'),
    ],
)

m(
    'pb12-delezione',
    'delezione',
    [k('delezione')],
    'media',
    80,
    [vs('kk', [3, 6, 9, 12, 15]), v('p', 5, 300, 5)],
    ['abs(p)'],
    '1',
    '0',
    'A partire dal codone \\({{p}}\\) di un gene si perdono \\({{kk}}\\) basi consecutive. Che cosa accade alla proteina?',
    'Le basi perse sono un multiplo di tre: la cornice di lettura resta la stessa, e la proteina perde \\({{kk/3}}\\) amminoacidi, con un effetto che dipende dalla loro importanza.',
    choices=[
        ('perde \\({{kk/3}}\\) amminoacidi e il resto resta uguale', None),
        ('cambia tutta dopo il punto della delezione', 'Con un multiplo di tre la cornice resta la stessa.'),
        ('perde \\({{kk}}\\) amminoacidi', 'Ogni amminoacido corrisponde a tre basi.'),
        ('si interrompe sempre', 'Un arresto comparirebbe soltanto per caso.'),
        ('resta identica', 'Alcuni amminoacidi vanno perduti.'),
    ],
)

m(
    'pb12-duplicazione',
    'duplicazione genica e trasposoni',
    [k('duplicazione genica'), k('trasposone')],
    'media',
    80,
    [v('n', 2, 30)],
    ['abs(n)'],
    '1',
    '0',
    'Un genoma contiene \\({{n}}\\) copie quasi identiche di un gene, nate da duplicazioni successive. Perché le duplicazioni sono importanti per l’evoluzione?',
    'Una copia continua a svolgere la funzione originale, e l’altra è libera di accumulare mutazioni e di acquistarne una nuova. Anche i trasposoni, tratti che si spostano o si copiano nel genoma, producono mutazioni su grande scala.',
    choices=[
        ('una copia mantiene la funzione e l’altra può acquistarne una nuova', None),
        (
            'raddoppiano la precisione della replicazione',
            'Le duplicazioni cambiano il genoma senza migliorare la copiatura.',
        ),
        ('eliminano le mutazioni dannose', 'Le copie accumulano mutazioni.'),
        ('sono sempre letali', 'Molte duplicazioni sono tollerate.'),
        ('impediscono l’azione dei trasposoni', 'I trasposoni sono un’altra sorgente di mutazioni.'),
    ],
)

m(
    'pb12-depurinazione',
    'danni spontanei: la depurinazione',
    [k('depurinazione')],
    'media',
    90,
    [v('r', 2000, 10000, 100), v('d', 2, 365)],
    ['abs(r)'],
    'r*d',
    'risposta-r*d',
    'In una cellula umana, a temperatura corporea, si perdono circa \\({{r}}\\) purine al giorno per depurinazione. Quante se ne perdono in \\({{d}}\\) giorni, se nessuna venisse riparata?',
    'Il legame fra la base e lo zucchero si spezza di tanto in tanto: in \\({{d}}\\) giorni si perdono \\({{risposta}}\\) purine. I sistemi di riparazione le sostituiscono continuamente.',
    format='\\({{valore}}\\)',
    distractors=[
        ('r*d*2', 'Il ritmo è già riferito all’intera cellula.'),
        ('r+d', 'Il numero cresce in proporzione al tempo.'),
        ('r*d*24', 'Il ritmo è al giorno.'),
        ('r*d*365', 'Il conto è già fatto in giorni.'),
    ],
)

m(
    'pb12-deamminazione',
    'la deamminazione',
    [k('deamminazione'), k('escissione di base')],
    'media',
    80,
    [v('n', 100, 900, 20)],
    ['abs(n)'],
    '1',
    '0',
    'Ogni giorno, in una cellula, circa \\({{n}}\\) citosine perdono il gruppo amminico. Quale base ne risulta, e quale sistema la ripara?',
    'La citosina deamminata diventa uracile, che nel DNA è fuori posto. La riparazione per escissione di base riconosce l’uracile, lo stacca dallo zucchero e fa sostituire il nucleotide.',
    choices=[
        ('uracile, riparato per escissione di base', None),
        ('timina, riparata dalla fotoliasi', 'La fotoliasi rompe i dimeri di timina.'),
        ('guanina, che non viene riparata', 'La deamminazione della citosina dà uracile.'),
        ('adenina, riparata dalla primasi', 'La primasi fa gli inneschi.'),
        ('8-ossoguanina, riparata dalla luce', 'L’8-ossoguanina viene dall’ossidazione della guanina.'),
    ],
)

m(
    'pb12-dimero',
    'dimeri di timina e fotoliasi',
    [k('dimero di timina'), k('fotoliasi')],
    'base',
    70,
    [v('l', 260, 320, 2)],
    ['abs(l)'],
    '1',
    '0',
    'Luce ultravioletta di \\({{l}}\\ \\mathrm{nm}\\) colpisce il DNA di un batterio. Quale danno produce, e come lo ripara la fotoliasi?',
    'L’ultravioletto unisce due timine adiacenti della stessa catena in un dimero, che deforma l’elica e blocca le polimerasi. La fotoliasi usa l’energia della luce blu per rompere il legame fra le due timine.',
    choices=[
        ('un dimero di timina, spezzato dalla fotoliasi con la luce blu', None),
        ('una rottura del doppio filamento, riparata dalla fotoliasi', 'La fotoliasi agisce sui dimeri di timina.'),
        ('una deamminazione, riparata con la luce rossa', 'L’ultravioletto unisce timine adiacenti.'),
        ('una mutazione sinonima', 'Il danno deforma l’elica e blocca le polimerasi.'),
        ('un’inserzione di timine', 'Le due timine sono già nella catena e vengono unite.'),
    ],
)

m(
    'pb12-marte',
    'rotture del doppio filamento su Marte',
    [k('rottura del doppio filamento')],
    'media',
    90,
    [v('D', 500, 20000, 500), v('r', 0.15, 0.30, 0.01)],
    ['abs(D)'],
    'D/(r*1e-3*365.25)',
    'risposta/(D/(r*1e-3*365.25))-1',
    'Sulla superficie di Marte la dose assorbita è di circa \\({{r|2}}\\ \\mathrm{mGy}\\) al giorno. In quanti anni un organismo dormiente, che non ripara il DNA, accumula \\({{D}}\\ \\mathrm{Gy}\\)?',
    'In un anno la dose è \\({{r|2}}\\cdot10^{-3}\\cdot365{,}25\\simeq{{r*1e-3*365.25|3}}\\ \\mathrm{Gy}\\); servono \\('
    + sci('risposta')
    + '\\) anni. Le radiazioni ionizzanti producono rotture del doppio filamento, il danno più difficile da riparare.',
    format='\\(' + sci('valore') + '\\) anni',
    distractors=[
        ('D/(r*365.25)', 'La dose giornaliera è in milligray.'),
        ('D/(r*1e-3)', 'Quello è il numero di giorni.'),
        ('D*r*1e-3*365.25', 'Il tempo è la dose totale divisa per la dose annua.'),
        ('D/(r*1e-3*365.25)/24', 'La dose è già al giorno.'),
    ],
)

m(
    'pb12-filtri',
    'tre controlli in serie',
    [k('appaiamenti scorretti')],
    'media',
    100,
    [v('e', 1.0, 9.0, 0.5), vs('b', [4, 5]), vs('R', [100, 300, 1000])],
    ['abs(e)'],
    'R/(e*pow(10,-b)*0.01)',
    'risposta/(R/(e*pow(10,-b)*0.01))-1',
    'Una polimerasi sbaglia con frequenza \\({{e|1}}\\cdot10^{-{{b}}}\\); la correzione delle bozze rimuove il 99% degli errori, e la riparazione degli appaiamenti scorretti riduce i restanti di altre \\({{R}}\\) volte. In media, dopo quanti nucleotidi copiati compare un errore?',
    'I tre controlli agiscono in serie e i fattori si moltiplicano: la frequenza finale è \\({{e|1}}\\cdot10^{-{{b}}}\\cdot0{,}01/{{R}}\\), cioè un errore ogni \\('
    + sci('risposta')
    + '\\) nucleotidi.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('R/(e*pow(10,-b)*0.1)', 'La correzione lascia passare l’1% degli errori, un fattore 0,01.'),
        ('R/(e*pow(10,-b))', 'Va considerata anche la correzione delle bozze.'),
        ('1/(e*pow(10,-b)*0.01)', 'Va considerata anche la riparazione degli appaiamenti.'),
        ('R*e*pow(10,-b)*0.01', 'Il numero di nucleotidi per errore è l’inverso della frequenza.'),
    ],
)

m(
    'pb12-figlio',
    'il tasso di mutazione',
    [k('tasso di mutazione')],
    'base',
    80,
    [v('u', 0.5, 2.5, 0.1), v('G', 2.5, 3.5, 0.1)],
    ['abs(u)'],
    'u*1e-8*2*G*1e9',
    'risposta-u*1e-8*2*G*1e9',
    'Con un tasso di \\({{u|1}}\\cdot10^{-8}\\) mutazioni per nucleotide per generazione e due corredi di \\({{G|1}}\\cdot10^9\\) coppie di basi, quante mutazioni nuove porta in media un figlio?',
    'In media \\({{u|1}}\\cdot10^{-8}\\cdot2\\cdot{{G|1}}\\cdot10^9\\simeq{{risposta|0}}\\) mutazioni, quasi tutte in regioni dove non hanno effetti visibili.',
    format='\\({{valore|0}}\\)',
    distractors=[
        ('u*1e-8*G*1e9', 'Ogni cellula porta due corredi di cromosomi.'),
        ('u*1e-8*2*G*1e10', 'Il genoma conta miliardi di coppie, cioè \\(10^9\\).'),
        ('u*2*G', 'Il tasso è per \\(10^{-8}\\) e il genoma per \\(10^9\\): il prodotto delle potenze vale dieci.'),
        ('u*1e-8*4*G*1e9', 'Ogni corredo conta una volta.'),
    ],
)

m(
    'pb12-drake',
    'la regolarità di Drake',
    [k('regolarità di Drake')],
    'media',
    90,
    [v('a', 1.0, 9.9, 0.1), v('b', 4, 9)],
    ['abs(a)'],
    '0.003/(a*pow(10,b))',
    'risposta/(0.003/(a*pow(10,b)))-1',
    'Secondo la regolarità di Drake i microrganismi a DNA accumulano circa \\(0{,}003\\) mutazioni per genoma per replicazione. Quale tasso per nucleotide ci si aspetta per un genoma di \\({{a|1}}\\cdot10^{ {{b}} }\\) coppie di basi?',
    'Il tasso per nucleotide è \\(0{,}003/({{a|1}}\\cdot10^{ {{b}} })\\simeq'
    + sci('risposta')
    + '\\): genomi più lunghi sono copiati con più precisione, e il prodotto resta quasi costante.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('0.003*a*pow(10,b)', 'Il tasso per nucleotide è il numero per genoma diviso per la lunghezza.'),
        ('0.003/(a*pow(10,b-3))', 'La lunghezza è \\(a\\cdot10^b\\).'),
        ('0.03/(a*pow(10,b))', 'La costante di Drake è 0,003.'),
        ('1/(a*pow(10,b))', 'Il numero per genoma è 0,003.'),
    ],
)

m(
    'pb12-almeno',
    'almeno un errore',
    [k('tasso di mutazione'), k('mutazione')],
    'media',
    90,
    [v('e', 1, 9), vs('b', [3, 4, 5]), v('n', 100, 20000, 100)],
    ['max(0,(1-pow(1-e*pow(10,-b),n))*100-6)', 'max(0,99-(1-pow(1-e*pow(10,-b),n))*100)'],
    '(1-pow(1-e*pow(10,-b),n))*100',
    'risposta-(1-pow(1-e*pow(10,-b),n))*100',
    'Con probabilità di errore \\({{e}}\\cdot10^{-{{b}}}\\) per sito, qual è la probabilità che una copia di \\({{n}}\\) siti contenga almeno un errore?',
    'La probabilità di nessun errore è \\((1-\\mu)^n\\simeq{{pow(1-e*pow(10,-b),n)|3}}\\), e quella di almeno un errore il complemento: \\({{risposta|1}}\\%\\).',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('pow(1-e*pow(10,-b),n)*100', 'Quella è la probabilità di nessun errore.'),
        (
            'n*e*pow(10,-b)*100',
            'Le probabilità dei siti si combinano con il prodotto, e il risultato resta sotto il cento per cento.',
        ),
        ('(1-pow(1-e*pow(10,-b),n))', 'La probabilità va espressa in percento.'),
        ('(1-pow(1-e*pow(10,-b),n/2))*100', 'Ogni sito conta una volta.'),
    ],
)

m(
    'pb12-poisson',
    'la distribuzione di Poisson',
    [k('distribuzione di Poisson')],
    'alta',
    110,
    [v('lam', 0.1, 3.0, 0.1), vs('kk', [0, 1, 2])],
    ['abs(lam-1)'],
    'pow(lam,kk)*exp(-lam)/(1+kk*(kk-1)/2)*100',
    'risposta-pow(lam,kk)*exp(-lam)/(1+kk*(kk-1)/2)*100',
    'In media una copia contiene \\(n\\mu={{lam|1}}\\) errori. Con la distribuzione di Poisson, qual è la probabilità che una copia ne contenga esattamente \\({{kk}}\\)?',
    'Con \\(P(k)=\\lambda^k e^{-\\lambda}/k!\\) e \\(\\lambda={{lam|1}}\\): \\({{risposta|1}}\\%\\). La frazione di copie perfette è \\(e^{-\\lambda}\\).',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('exp(-lam)*100', 'Quella è la probabilità di zero errori.'),
        ('pow(lam,kk)*exp(-lam)*100', 'Al denominatore compare \\(k!\\).'),
        ('(1-exp(-lam))*100', 'Quella è la probabilità di almeno un errore.'),
        ('pow(lam,kk)/(1+kk*(kk-1)/2)*100', 'Manca il fattore \\(e^{-\\lambda}\\).'),
    ],
    avanzato=True,
)

m(
    'pb12-soglia',
    'la soglia d’errore',
    [k('soglia d')],
    'alta',
    110,
    [vs('s', [2, 3, 5, 10, 20, 100, 1000]), v('a', 1, 9), vs('b', [2, 3, 4, 5, 6])],
    ['abs(a)'],
    'ln(s)/(a*pow(10,-b))',
    'risposta/(ln(s)/(a*pow(10,-b)))-1',
    'Con un vantaggio selettivo \\(\\sigma={{s}}\\) della sequenza maestra e un tasso \\(\\mu={{a}}\\cdot10^{-{{b}}}\\) per nucleotide, qual è la lunghezza massima del genoma, \\(L<\\ln\\sigma/\\mu\\)?',
    'Si ha \\(\\ln{{s}}\\simeq{{ln(s)|3}}\\), e \\(L<'
    + sci('risposta')
    + '\\) nucleotidi. La lunghezza massima è inversamente proporzionale al tasso di errore e cresce soltanto con il logaritmo del vantaggio.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('s/(a*pow(10,-b))', 'Il vantaggio entra con il suo logaritmo.'),
        ('log10(s)/(a*pow(10,-b))', 'La soglia usa il logaritmo naturale.'),
        ('ln(s)*a*pow(10,-b)', 'La lunghezza è inversamente proporzionale al tasso.'),
        ('1/(a*pow(10,-b))', 'Va considerato anche il vantaggio selettivo.'),
    ],
    avanzato=True,
)

m(
    'pb12-maestra',
    'la catastrofe d’errore',
    [k('catastrofe d')],
    'alta',
    120,
    [vs('s', [5, 10, 20, 50]), v('x', 0.2, 2.2, 0.1)],
    ['max(0,s*exp(-x)-1.05)'],
    '(s*exp(-x)-1)/(s-1)*100',
    'risposta-(s*exp(-x)-1)/(s-1)*100',
    'In una quasispecie con \\(\\sigma={{s}}\\) il numero medio di errori per copia è \\(\\mu L={{x|1}}\\). Quale frazione della popolazione è formata dalla sequenza maestra, \\(x=(\\sigma Q-1)/(\\sigma-1)\\) con \\(Q=e^{-\\mu L}\\)?',
    'Si ha \\(Q=e^{-{{x|1}}}\\simeq{{exp(-x)|3}}\\) e \\(x\\simeq{{risposta|1}}\\%\\). Quando \\(\\mu L\\) supera \\(\\ln\\sigma\\) la sequenza maestra scompare: è la catastrofe d’errore.',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('exp(-x)*100', 'Quella è la frazione di copie perfette, prima della selezione.'),
        ('(s*exp(-x)-1)/s*100', 'Al denominatore va \\(\\sigma-1\\).'),
        ('s*exp(-x)/(s-1)*100', 'Al numeratore va \\(\\sigma Q-1\\).'),
        ('(s*exp(-x/2)-1)/(s-1)*100', 'L’esponente è \\(-\\mu L\\).'),
    ],
    avanzato=True,
)

m(
    'pb12-mutagenesi',
    'la mutagenesi letale',
    [k('catastrofe d')],
    'media',
    80,
    [v('f', 2, 20, 0.5)],
    ['abs(f)'],
    '1',
    '0',
    'Un farmaco aumenta di \\({{f|1}}\\) volte il tasso di errore della polimerasi di un virus a RNA, che vive già vicino alla soglia. Che cosa accade alla popolazione virale?',
    'Spinta oltre la soglia, la popolazione perde la sequenza maestra e diventa una nube di varianti difettose: è la mutagenesi letale, come mostrò nel 2001 lo studio sulla ribavirina e il poliovirus.',
    choices=[
        ('precipita nella catastrofe d’errore e perde la funzione', None),
        ('evolve più in fretta e diventa più pericolosa', 'Oltre la soglia l’informazione si perde.'),
        ('resta identica', 'Il tasso di errore conta per la conservazione della sequenza.'),
        ('diventa resistente a tutti i farmaci', 'Le copie accumulano errori e perdono la funzione.'),
        ('si trasforma in un virus a DNA', 'Il farmaco aumenta gli errori, senza cambiare la natura del genoma.'),
    ],
)

m(
    'pb12-viroide',
    'il vantaggio minimo',
    [k('soglia d')],
    'alta',
    110,
    [v('L', 100, 500, 1), v('c', 100, 1000, 10)],
    ['abs(L)'],
    'exp(L/c)',
    'risposta-exp(L/c)',
    'Un RNA di \\({{L}}\\) nucleotidi viene copiato con un errore ogni \\({{c}}\\) nucleotidi. Quale vantaggio selettivo minimo serve perché la sequenza maestra si conservi, cioè \\(\\sigma Q>1\\) con \\(Q\\simeq e^{-L/{{c}}}\\)?',
    'La frazione di copie perfette è \\(Q\\simeq e^{-{{L/c|3}}}\\simeq{{exp(-L/c)|3}}\\), e serve \\(\\sigma>1/Q\\simeq{{risposta|2}}\\).',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('exp(-L/c)', 'Quella è la frazione di copie perfette.'),
        ('L/c', 'Il vantaggio minimo è \\(1/Q=e^{L/c}\\).'),
        ('1+L/c', 'La frazione di copie perfette segue una legge esponenziale.'),
        ('exp(L/c)*2', 'La condizione è \\(\\sigma Q>1\\), senza altri fattori.'),
    ],
    avanzato=True,
)

m(
    'pb12-luria',
    'mutazioni casuali',
    [k('mutazione vantaggiosa'), k('distribuzione di Poisson')],
    'alta',
    100,
    [v('g', 15, 30), v('u', 1, 9), vs('b', [6, 7, 8, 9])],
    ['max(0,pow(2,g)*u*pow(10,-b)-0.06)', 'max(0,5-pow(2,g)*u*pow(10,-b))'],
    '(1-exp(-pow(2,g)*u*pow(10,-b)))*100',
    'risposta-(1-exp(-pow(2,g)*u*pow(10,-b)))*100',
    'Una coltura cresce da una cellula a \\(2^{ {{g}} }\\) cellule, con circa altrettante divisioni, e la probabilità di mutazione verso la resistenza è \\({{u}}\\cdot10^{-{{b}}}\\) per divisione. Quale percentuale delle colture contiene almeno un mutante?',
    'Gli eventi attesi sono \\(m=2^{ {{g}} }\\cdot{{u}}\\cdot10^{-{{b}}}\\simeq{{pow(2,g)*u*pow(10,-b)|3}}\\); con la distribuzione di Poisson la probabilità di almeno un evento è \\(1-e^{-m}\\simeq{{risposta|1}}\\%\\). Le mutazioni compaiono indipendentemente dalla loro utilità.',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('exp(-pow(2,g)*u*pow(10,-b))*100', 'Quella è la frazione di colture senza mutanti.'),
        ('pow(2,g)*u*pow(10,-b)*100', 'Gli eventi si distribuiscono secondo Poisson: serve \\(1-e^{-m}\\).'),
        ('pow(2,g)*u*pow(10,-b)', 'Quello è il numero medio di eventi, da trasformare in probabilità.'),
        (
            '(1-exp(-pow(2,g)*u*pow(10,-b)/2))*100',
            'Il numero di divisioni è circa uguale a quello delle cellule finali.',
        ),
    ],
    avanzato=True,
)

m(
    'pb12-lenski',
    'mutazioni vantaggiose',
    [k('mutazione vantaggiosa')],
    'base',
    70,
    [v('n', 30000, 80000, 1000)],
    ['abs(n)'],
    '1',
    '0',
    'Dopo \\({{n}}\\) generazioni nell’esperimento di Lenski, le dodici popolazioni di \\(\\textit{E. coli}\\) crescono più in fretta delle ancestrali, e una ha imparato a usare il citrato. Che cosa mostra l’esperimento?',
    'Mutazioni casuali, per lo più neutre o dannose, comprendono una piccola parte di mutazioni vantaggiose, che la selezione fa prevalere; una novità come l’uso del citrato ha richiesto una serie di mutazioni successive.',
    choices=[
        ('che la selezione fa prevalere le rare mutazioni vantaggiose', None),
        (
            'che le mutazioni compaiono quando servono',
            'Luria e Delbrück mostrarono che le mutazioni sono casuali rispetto al bisogno.',
        ),
        ('che tutte le mutazioni sono vantaggiose', 'La maggior parte è neutra o dannosa.'),
        ('che i batteri non evolvono in laboratorio', 'Le popolazioni sono cambiate in modo misurabile.'),
        ('che il citrato causa le mutazioni', 'La capacità è comparsa per mutazioni casuali.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-12')
