# Banca di biology-15 «L'albero universale e LUCA» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v

C = carta('biology-15')
k = lambda *p: cerca(C, *p)
B = Banca('biology-15', 89, 'Biologia', 'base', "L'albero universale e LUCA · modelli parametrici")
m = B.modello

JC = '(-0.75*ln(1-4*p/3))'

m(
    'pb15-albero',
    'leggere un albero',
    [k('albero filogenetico'), k('punta'), k('nodo'), k('radice')],
    'base',
    70,
    [v('n', 4, 40)],
    ['abs(n)'],
    '1',
    '0',
    'Un albero filogenetico radicato ha \\({{n}}\\) punte. Che cosa rappresentano i nodi interni e la radice?',
    'Le punte sono gli organismi studiati; ogni nodo interno è l’antenato comune dei gruppi che da esso si separano, e la radice l’antenato di tutti. Ruotare un ramo attorno al suo nodo non cambia l’albero.',
    choices=[
        ('i nodi gli antenati comuni, la radice l’antenato di tutti', None),
        ('i nodi le specie attuali più evolute', 'Le specie attuali stanno sulle punte, e nessuna è più evoluta.'),
        ('la radice la specie più semplice vivente oggi', 'La radice è un antenato.'),
        ('i nodi gli incroci fra specie', 'Un nodo è una separazione.'),
        ('l’ordine delle punte da sinistra a destra', 'L’ordine delle punte è arbitrario.'),
    ],
)

m(
    'pb15-fratelli',
    'gruppi fratelli',
    [k('gruppo fratello')],
    'base',
    70,
    [v('a', 1, 40)],
    ['abs(a)'],
    '1',
    '0',
    'In un albero la radice si divide in due rami: il primo porta a un nodo da cui escono A e B, il secondo a un nodo da cui escono C e D. Nel disegno A è a \\({{a}}\\ \\mathrm{mm}\\) da C. Con chi è più strettamente imparentato A?',
    'A e B escono dallo stesso nodo: sono gruppi fratelli e condividono un antenato più recente di quello che A ha con C o D. La distanza nel disegno non conta, perché ruotando i rami le punte cambiano posizione.',
    choices=[
        ('con B', None),
        ('con C, perché è più vicino nel disegno', 'La vicinanza nel disegno è arbitraria.'),
        ('con D', 'D esce dal nodo del secondo ramo.'),
        ('allo stesso modo con B, C e D', 'A e B hanno un antenato comune più recente.'),
        ('con nessuno, perché A è l’antenato', 'Le punte sono organismi attuali.'),
    ],
)

m(
    'pb15-ramo',
    'la lunghezza dei rami',
    [k('lunghezza del ramo')],
    'media',
    80,
    [v('x', 2, 20, 0.5)],
    ['abs(x)'],
    '1',
    '0',
    'In un albero il ramo che porta a una specie è \\({{x|1}}\\) volte più lungo di quello della sua specie sorella. Che cosa indica?',
    'La lunghezza del ramo indica il numero di cambiamenti accumulati: la prima specie ha cambiato più in fretta. Entrambe hanno alle spalle lo stesso tempo dalla separazione, e nessuna è più evoluta dell’altra.',
    choices=[
        ('che la prima linea ha accumulato più cambiamenti nello stesso tempo', None),
        ('che la prima specie è più antica', 'Le specie sorelle si sono separate nello stesso nodo.'),
        ('che la prima specie è l’antenata della seconda', 'Entrambe discendono dal nodo comune.'),
        ('che la prima specie è più evoluta', 'Le due linee hanno lo stesso tempo di evoluzione.'),
        ('nulla, perché la lunghezza è arbitraria', 'In molti alberi la lunghezza misura i cambiamenti.'),
    ],
)

m(
    'pb15-allineamento',
    'sequenze omologhe e allineamento',
    [k('sequenza omologa'), k('allineamento')],
    'media',
    80,
    [v('n', 3, 30)],
    ['abs(n)'],
    '1',
    '0',
    'Si confrontano le copie dello stesso gene in \\({{n}}\\) specie. Perché, nell’allineamento, si inseriscono spazi in alcune sequenze?',
    'Le sequenze omologhe derivano da una sequenza ancestrale comune. Nell’allineamento le basi derivate dalla stessa posizione ancestrale vanno nella stessa colonna, e gli spazi compensano le basi perse o guadagnate nelle singole linee.',
    choices=[
        ('per mettere in colonna le basi derivate dalla stessa posizione ancestrale', None),
        ('per rendere tutte le sequenze uguali', 'Le differenze sono proprio l’informazione da misurare.'),
        ('per eliminare le mutazioni', 'Gli spazi rappresentano inserzioni e delezioni.'),
        ('perché le sequenze omologhe hanno sempre lunghezze uguali', 'Inserzioni e delezioni cambiano le lunghezze.'),
        ('per ottenere un multiplo di tre', 'L’allineamento riguarda la storia delle posizioni.'),
    ],
)

m(
    'pb15-jukes',
    'il modello di Jukes e Cantor',
    [k('modello di Jukes')],
    'alta',
    100,
    [v('d', 0.05, 3.0, 0.05), v('L', 50, 2000, 50)],
    ['abs(d)'],
    'L*0.75*(1-exp(-4*d/3))',
    'risposta-L*0.75*(1-exp(-4*d/3))',
    'Due sequenze di \\({{L}}\\) siti sono separate da \\(d={{d|2}}\\) sostituzioni per sito. Quante differenze si attendono, con \\(p=\\frac34(1-e^{-4d/3})\\)?',
    'La frazione attesa di siti diversi è \\(p\\simeq{{0.75*(1-exp(-4*d/3))|3}}\\), e le differenze \\(Lp\\simeq{{risposta|1}}\\). Le sostituzioni multiple nello stesso sito restano nascoste, e \\(p\\) non supera mai 3/4.',
    format='\\({{valore|1}}\\)',
    distractors=[
        ('L*min(d,9)', 'Sostituzioni successive nello stesso sito si nascondono a vicenda.'),
        ('L*(1-exp(-4*d/3))', 'Il limite è 3/4: due basi casuali coincidono in un caso su quattro.'),
        ('L*0.75*exp(-4*d/3)', 'La frazione di siti diversi cresce con \\(d\\).'),
        ('L*0.75*(1-exp(-d))', 'L’esponente è \\(-4d/3\\).'),
    ],
    avanzato=True,
)

m(
    'pb15-distanza',
    'la distanza evolutiva',
    [k('distanza evolutiva')],
    'alta',
    110,
    [v('p', 0.02, 0.70, 0.01)],
    ['abs(p)'],
    JC,
    'risposta-' + JC,
    'Due sequenze differiscono nel \\({{p*100|0}}\\%\\) dei siti. Quanto vale la distanza evolutiva stimata con il modello di Jukes e Cantor, \\(d=-\\frac34\\ln(1-\\frac{4p}{3})\\)?',
    'Si ha \\(1-4p/3\\simeq{{1-4*p/3|3}}\\) e \\(d\\simeq{{risposta|3}}\\) sostituzioni per sito. Per sequenze vicine la correzione è piccola; vicino a 3/4 la distanza cresce molto più delle differenze.',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('p', 'Quella è la frazione osservata, senza correzione.'),
        ('-ln(1-p)', 'Il modello usa \\(1-4p/3\\) e il fattore 3/4.'),
        ('-0.75*log10(1-4*p/3)', 'La formula usa il logaritmo naturale.'),
        ('0.75*(1-exp(-4*p/3))', 'Quella formula dà la frazione attesa a partire dalla distanza.'),
    ],
    avanzato=True,
)

m(
    'pb15-saturazione',
    'la saturazione',
    [k('saturazione')],
    'alta',
    110,
    [v('p', 0.05, 0.72, 0.01), v('e', 0.005, 0.03, 0.005)],
    ['abs(p)'],
    'e/(1-4*p/3)',
    'risposta-e/(1-4*p/3)',
    'Una frazione di siti diversi \\(p={{p|2}}\\) è misurata con un’incertezza di \\(\\pm{{e|3}}\\). Quale incertezza ne risulta sulla distanza di Jukes e Cantor, usando la derivata \\(\\mathrm dd/\\mathrm dp=1/(1-4p/3)\\)?',
    'L’incertezza si moltiplica per \\(1/(1-4p/3)\\simeq{{1/(1-4*p/3)|2}}\\): \\(\\pm{{risposta|3}}\\) sostituzioni per sito. Vicino al limite di 3/4 la derivata diverge: è la saturazione.',
    format='\\(\\pm{{valore|3}}\\)',
    distractors=[
        ('e', 'Lontano dalla saturazione è quasi così; vicino a 3/4 l’incertezza cresce.'),
        ('e*(1-4*p/3)', 'L’incertezza va divisa per \\(1-4p/3\\).'),
        ('e/(1-p)', 'La derivata è \\(1/(1-4p/3)\\).'),
        ('e/(1-4*p/3)*0.75', 'La derivata di \\(-\\frac34\\ln(1-\\frac{4p}{3})\\) è già \\(1/(1-4p/3)\\).'),
    ],
    avanzato=True,
)

m(
    'pb15-upgma',
    'un metodo di distanza',
    [k('metodo di distanza')],
    'media',
    100,
    [v('ab', 0.02, 0.20, 0.01), v('ac', 0.21, 0.50, 0.01), v('bc', 0.21, 0.50, 0.01)],
    ['abs(ac-bc)'],
    '(ac+bc)/4',
    'risposta-(ac+bc)/4',
    'Le distanze fra tre specie sono A–B \\({{ab|2}}\\), A–C \\({{ac|2}}\\) e B–C \\({{bc|2}}\\). Con il metodo UPGMA, a quale altezza sta il nodo che unisce C al gruppo AB?',
    'UPGMA unisce prima A e B, con il nodo a \\({{ab/2|3}}\\). La distanza del gruppo AB da C è la media, \\({{(ac+bc)/2|3}}\\), e il nodo sta a metà: \\({{risposta|3}}\\).',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('(ac+bc)/2', 'L’altezza del nodo è metà della distanza.'),
        ('ab/2', 'Quella è l’altezza del nodo di A e B.'),
        ('min(ac,bc)/2', 'La distanza del gruppo AB da C è la media delle due.'),
        ('(ab+ac+bc)/6', 'Il nodo di C dipende dalle distanze A–C e B–C.'),
    ],
)

m(
    'pb15-parsimonia',
    'massima parsimonia',
    [k('massima parsimonia')],
    'media',
    80,
    [v('n', 4, 30)],
    ['abs(n)'],
    '1',
    '0',
    'Per \\({{n}}\\) sequenze allineate si confrontano tutti gli alberi possibili. Quale criterio usa la massima parsimonia per scegliere il migliore?',
    'La massima parsimonia sceglie l’albero che spiega le sequenze osservate con il minor numero di cambiamenti. Il numero di alberi cresce in modo esplosivo con le specie, e i programmi usano strategie di ricerca.',
    choices=[
        ('il minor numero di cambiamenti necessari', None),
        (
            'la massima probabilità secondo un modello di sostituzione',
            'Quello è il criterio della massima verosimiglianza.',
        ),
        ('l’unione successiva delle coppie più vicine', 'Quello è un metodo di distanza.'),
        ('l’albero con più rami lunghi', 'Si cercano meno cambiamenti possibile.'),
        ('l’ordine alfabetico delle specie', 'L’ordine delle punte è arbitrario.'),
    ],
)

m(
    'pb15-verosimiglianza',
    'massima verosimiglianza',
    [k('massima verosimiglianza')],
    'media',
    80,
    [v('n', 4, 30)],
    ['abs(n)'],
    '1',
    '0',
    'Un programma valuta alberi di \\({{n}}\\) specie calcolando, per ciascuno, la probabilità di osservare le sequenze date secondo un modello di sostituzione. Quale metodo usa?',
    'È la massima verosimiglianza: sceglie l’albero, con le lunghezze dei rami, che rende più probabili le sequenze osservate secondo un modello esplicito delle sostituzioni.',
    choices=[
        ('massima verosimiglianza', None),
        ('massima parsimonia', 'La parsimonia conta i cambiamenti, senza un modello probabilistico.'),
        ('UPGMA', 'UPGMA è un metodo di distanza.'),
        ('orologio molecolare', 'L’orologio data i nodi, e lascia la topologia ad altri metodi.'),
        ('bootstrap', 'Il bootstrap misura il sostegno dei nodi.'),
    ],
)

m(
    'pb15-sostegno',
    'il sostegno dei rami',
    [k('sostegno dei rami')],
    'media',
    80,
    [v('b', 40, 100)],
    ['abs(b)'],
    '1',
    '0',
    'Un nodo di un albero ha un valore di bootstrap di \\({{b}}\\). Come si ottiene questa misura di sostegno?',
    'Si ricostruisce l’albero da molti allineamenti ricampionati, scegliendo a caso le colonne con reinserimento, e si conta in quale percentuale delle ricostruzioni compare quel nodo. Un albero è un’ipotesi, e ogni nodo ha il suo sostegno.',
    choices=[
        ('ricostruendo l’albero da molti allineamenti ricampionati', None),
        ('contando le specie sotto il nodo', 'Il valore misura quante ricostruzioni ritrovano il nodo.'),
        ('misurando l’età del nodo con i fossili', 'Quella è la calibrazione dell’orologio.'),
        ('sommando le lunghezze dei rami', 'Il sostegno riguarda la solidità della topologia.'),
        ('con un solo calcolo esatto', 'Il bootstrap ripete la ricostruzione molte volte.'),
    ],
)

m(
    'pb15-orologio',
    'l’orologio dell’RNA ribosomiale',
    [k('orologio molecolare')],
    'media',
    90,
    [v('p', 0.5, 10.0, 0.5), v('r', 30, 80, 5)],
    ['abs(p)'],
    'p*r',
    'risposta-p*r',
    'Nei batteri le sequenze dell’RNA ribosomiale 16S divergono di circa l’1% ogni \\({{r}}\\) milioni di anni. Due batteri differiscono nel \\({{p|1}}\\%\\) dei siti. Senza correzioni, da quanti milioni di anni si sono separati?',
    'Il tempo è proporzionale alla divergenza: \\({{p|1}}\\cdot{{r}}={{risposta|0}}\\) milioni di anni. Per divergenze piccole la correzione di Jukes e Cantor cambia poco la stima.',
    format='\\({{valore|0}}\\) milioni di anni',
    distractors=[
        ('p*r/2', 'Il ritmo è già riferito alla divergenza fra le due sequenze.'),
        ('r/p', 'Il tempo cresce con la divergenza.'),
        ('p*r*2', 'L’1% ogni \\(r\\) milioni di anni vale per la coppia.'),
        ('p+r', 'Il tempo è il prodotto della divergenza per il ritmo.'),
    ],
)

m(
    'pb15-separazione',
    'datare una separazione',
    [k('orologio molecolare'), k('distanza evolutiva')],
    'alta',
    110,
    [v('p', 0.05, 0.60, 0.01), v('r', 0.5, 5.0, 0.1)],
    ['abs(p)'],
    JC + '/(2*r*1e-10)/1e9',
    'risposta-' + JC + '/(2*r*1e-10)/1e9',
    'In regioni conservate dell’RNA ribosomiale due linee differiscono nel \\({{p*100|0}}\\%\\) dei siti. Con un tasso di \\({{r|1}}\\cdot10^{-10}\\) sostituzioni per sito per anno in ciascuna linea, quanti miliardi di anni fa si sono separate, correggendo con Jukes e Cantor?',
    'La distanza corretta è \\(d\\simeq{{'
    + JC
    + '|3}}\\); le due linee accumulano sostituzioni insieme, \\(d=2rt\\), e \\(t\\simeq{{risposta|2}}\\) miliardi di anni.',
    format='\\({{valore|2}}\\) miliardi di anni',
    distractors=[
        ('p/(2*r*1e-10)/1e9', 'Va usata la distanza corretta per le sostituzioni multiple.'),
        (JC + '/(r*1e-10)/1e9', 'Le due linee accumulano sostituzioni entrambe.'),
        (JC + '/(2*r*1e-10)/1e6', 'Un miliardo di anni vale \\(10^9\\) anni.'),
        (JC + '*(2*r*1e-10)*1e9', 'Il tempo è la distanza divisa per il doppio del tasso.'),
    ],
    avanzato=True,
)

m(
    'pb15-rrna',
    'perché l’RNA ribosomiale',
    [k('RNA ribosomiale')],
    'media',
    80,
    [v('a', 1970, 1990)],
    ['abs(a)'],
    '1',
    '0',
    'Nel \\({{a}}\\) Woese confrontava l’RNA ribosomiale di organismi diversissimi. Perché questa molecola è adatta a un albero di tutti i viventi?',
    'È presente in tutti gli organismi con la stessa funzione, cambia abbastanza lentamente da restare lontana dalla saturazione su miliardi di anni, ha anche regioni variabili, e passa raramente da un organismo all’altro per trasferimento orizzontale.',
    choices=[
        ('è universale, cambia lentamente e viene trasferita di rado fra organismi', None),
        (
            'è la molecola che cambia più in fretta',
            'Una molecola veloce si saturerebbe su distanze di miliardi di anni.',
        ),
        ('si trova soltanto nei batteri', 'Si trova in tutti i viventi.'),
        (
            'codifica tutte le proteine della cellula',
            'L’RNA ribosomiale fa parte del ribosoma, senza codificare proteine.',
        ),
        ('passa spesso fra specie lontane', 'Al contrario, il trasferimento orizzontale è raro.'),
    ],
)

m(
    'pb15-archei',
    'i tre domini',
    [k('dominio'), k('archei')],
    'base',
    70,
    [v('T', 20, 110, 2)],
    ['abs(T)'],
    '1',
    '0',
    'Un microrganismo senza nucleo, isolato a \\({{T}}\\ ^\\circ\\mathrm C\\), ha membrane di isoprenoidi legati al glicerolo con legami etere e una parete priva di peptidoglicano. A quale dominio appartiene?',
    'Membrane con legami etere e pareti senza peptidoglicano sono caratteri degli archei, procarioti come i batteri ma con RNA polimerasi e ribosomi più simili a quelli degli eucarioti.',
    choices=[
        ('Archaea', None),
        ('Bacteria', 'I batteri hanno lipidi con legami estere e pareti di peptidoglicano.'),
        ('Eucarya', 'Gli eucarioti hanno un nucleo.'),
        ('virus', 'I virus sono privi di metabolismo e di membrane cellulari.'),
        ('nessuno, perché manca il nucleo', 'Batteri e archei sono entrambi privi di nucleo.'),
    ],
)

m(
    'pb15-batteri',
    'batteri ed eucarioti',
    [k('batteri'), k('eucarioti')],
    'base',
    70,
    [v('d', 1, 50)],
    ['abs(d)'],
    '1',
    '0',
    'Una cellula di \\({{d}}\\ \\mathrm{\\mu m}\\) ha un nucleo delimitato da membrane e mitocondri. Un’altra, senza nucleo, ha una parete di peptidoglicano e lipidi con legami estere. A quali domini appartengono?',
    'La prima è un eucariote, con nucleo e organelli; la seconda un batterio, riconoscibile dalla parete di peptidoglicano e dai lipidi con legami estere.',
    choices=[
        ('eucariote la prima, batterio la seconda', None),
        ('batterio la prima, archeo la seconda', 'Il nucleo indica un eucariote.'),
        ('archeo la prima, eucariote la seconda', 'Il nucleo indica un eucariote, il peptidoglicano un batterio.'),
        ('entrambe eucarioti', 'La seconda è priva di nucleo.'),
        ('entrambe archei', 'Gli archei sono privi di nucleo e di peptidoglicano.'),
    ],
)

m(
    'pb15-radice',
    'radicare l’albero universale',
    [k('radicamento con geni duplicati')],
    'alta',
    100,
    [v('a', 1989, 2030)],
    ['abs(a)'],
    '1',
    '0',
    'Nel \\({{a}}\\) un corso spiega come Gogarten e Iwabe radicarono l’albero universale nel 1989, senza un gruppo esterno alla vita. Quale fu l’idea?',
    'Usarono geni duplicati prima di LUCA, come i due fattori di allungamento della traduzione: le due copie formano alberi paralleli, e ciascuna fa da gruppo esterno per l’altra. La radice cadde fra i Batteri e gli altri domini.',
    choices=[
        ('usare geni duplicati prima di LUCA, una copia come gruppo esterno dell’altra', None),
        ('usare un virus come gruppo esterno', 'I virus derivano i loro geni dalle cellule.'),
        ('mettere la radice sul ramo più lungo', 'La lunghezza di un ramo non indica la radice.'),
        ('usare i fossili più antichi', 'I fossili dei primi microrganismi sono pochi e discussi.'),
        ('scegliere la specie più semplice', 'Nessuna specie attuale è un antenato.'),
    ],
)

m(
    'pb15-orizzontale',
    'il trasferimento genico orizzontale',
    [k('trasferimento genico orizzontale')],
    'base',
    70,
    [v('n', 2, 30)],
    ['abs(n)'],
    '1',
    '0',
    'Lo stesso gene di resistenza a un antibiotico compare in \\({{n}}\\) specie batteriche lontane fra loro. Come ci è arrivato, con ogni probabilità?',
    'Per trasferimento genico orizzontale: i batteri assorbono DNA dall’ambiente, lo ricevono da altre cellule per contatto o da virus. Un gene trasferito ha una storia diversa da quella dell’organismo che lo porta.',
    choices=[
        ('per trasferimento genico orizzontale fra cellule', None),
        ('per mutazioni identiche comparse indipendentemente', 'È molto più probabile un trasferimento.'),
        ('dall’ultimo antenato comune', 'Il gene si diffonde in fretta fra specie lontane.'),
        ('per deriva genetica', 'La deriva cambia le frequenze, senza trasportare geni fra specie.'),
        ('dall’antibiotico stesso', 'L’antibiotico seleziona i resistenti senza creare il gene.'),
    ],
)

m(
    'pb15-asgard',
    'due domini o tre',
    [k('ipotesi dei due domini')],
    'media',
    80,
    [v('a', 2015, 2035)],
    ['abs(a)'],
    '1',
    '0',
    'Nel \\({{a}}\\) un articolo discute gli archei di Asgard. Che cosa sostiene l’ipotesi dei due domini?',
    'Gli eucarioti nascono all’interno degli archei, vicino agli Heimdallarchaeia del gruppo di Asgard: i domini primari sono Batteri e Archei, e gli eucarioti sono archei che hanno incorporato un batterio, il futuro mitocondrio.',
    choices=[
        ('che gli eucarioti nascono all’interno degli archei', None),
        ('che gli archei nascono all’interno dei batteri', 'L’ipotesi riguarda la posizione degli eucarioti.'),
        ('che gli eucarioti sono il gruppo più antico', 'La radice sta fra Batteri e Archei.'),
        ('che i virus formano il terzo dominio', 'I virus restano fuori dall’albero cellulare.'),
        ('che batteri e archei sono lo stesso dominio', 'Batteri e Archei sono i due domini primari.'),
    ],
)

m(
    'pb15-luca',
    'che cosa sappiamo di LUCA',
    [k('LUCA')],
    'media',
    80,
    [v('p', 2000, 3000, 20)],
    ['abs(p)'],
    '1',
    '0',
    'Una ricostruzione del 2024 attribuisce a LUCA circa \\({{p}}\\) proteine. Quale caratteristica è condivisa da tutti i suoi discendenti, e quindi gli appartiene con certezza?',
    'Tutti i viventi usano DNA, ribosomi, il codice genetico universale, L-amminoacidi e ATP: LUCA li aveva. Viveva in un ecosistema con altri organismi, e la sua storia era già lunga.',
    choices=[
        ('DNA, ribosomi e codice genetico universale', None),
        ('un nucleo e mitocondri', 'Quelli sono caratteri degli eucarioti.'),
        ('la fotosintesi ossigenica', 'La fotosintesi ossigenica comparve molto dopo.'),
        ('un genoma di RNA', 'LUCA aveva già il DNA.'),
        ('la respirazione con l’ossigeno', 'L’ossigeno libero comparve molto più tardi.'),
    ],
)

m(
    'pb15-quando',
    'quando visse LUCA',
    [k('LUCA')],
    'base',
    80,
    [v('a', 4.38, 4.45, 0.01), v('l', 4.09, 4.33, 0.01)],
    ['max(0,a-l-0.03)'],
    '(a-l)*1000',
    'risposta-(a-l)*1000',
    'Gli zirconi indicano acqua liquida sulla Terra da circa \\({{a|2}}\\) miliardi di anni fa, e una stima colloca LUCA a \\({{l|2}}\\) miliardi di anni fa. Quanti milioni di anni restano per l’evoluzione che precede LUCA?',
    'L’intervallo è \\(({{a|2}}-{{l|2}})\\cdot1000={{risposta|0}}\\) milioni di anni: breve rispetto alla storia della Terra, se le datazioni sono corrette.',
    format='\\({{valore|0}}\\)',
    distractors=[
        ('(a-l)*100', 'Un miliardo di anni vale mille milioni.'),
        ('(a+l)*1000', 'Si chiede la differenza fra le due date.'),
        ('l*1000', 'Quella è l’età di LUCA, in milioni di anni.'),
        ('(4.57-l)*1000', 'Il riferimento è la comparsa dell’acqua liquida.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-15')
