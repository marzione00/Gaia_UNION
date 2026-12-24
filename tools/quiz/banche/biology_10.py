# Banca di biology-10 «Il mondo a RNA» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('biology-10')
k = lambda *p: cerca(C, *p)
B = Banca('biology-10', 84, 'Biologia', 'base', 'Il mondo a RNA · modelli parametrici')
m = B.modello


def sci(x, d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


m(
    'pb10-nucleotide',
    'il nucleotide',
    [k('nucleotide'), k('RNA')],
    'base',
    70,
    [v('n', 20, 400, 10)],
    ['abs(n)'],
    '1',
    '0',
    'Una catena di RNA contiene \\({{n}}\\) nucleotidi. Di che cosa è fatto ciascuno di essi?',
    'Ogni nucleotide dell’RNA è formato da uno zucchero a cinque atomi di carbonio, il ribosio, da un gruppo fosfato e da una base azotata: adenina, guanina, citosina o uracile.',
    choices=[
        ('ribosio, gruppo fosfato e base azotata', None),
        ('desossiribosio, gruppo fosfato e timina', 'Quelli sono componenti del DNA.'),
        ('un amminoacido e un gruppo fosfato', 'Gli amminoacidi formano le proteine.'),
        ('glucosio e una base azotata', 'Lo zucchero dell’RNA ha cinque atomi di carbonio.'),
        ('un acido grasso e una base azotata', 'Gli acidi grassi formano le membrane.'),
    ],
)

m(
    'pb10-dna',
    'RNA e DNA',
    [k('RNA')],
    'media',
    80,
    [v('a', 2, 60)],
    ['abs(a)'],
    '1',
    '0',
    'Un RNA conservato per \\({{a}}\\) giorni in acqua si spezza, mentre un DNA della stessa sequenza resta intatto. Quale differenza chimica lo spiega?',
    'Il ribosio dell’RNA porta un ossidrile in posizione 2′, che può attaccare il fosfato vicino e spezzare la catena. Il desossiribosio del DNA ne è privo: per questo il DNA è adatto a un archivio permanente.',
    choices=[
        ('l’ossidrile in posizione 2′ del ribosio', None),
        ('la timina al posto dell’uracile', 'La timina aiuta la riparazione, senza rendere più stabile la catena.'),
        ('il numero di gruppi fosfato', 'Entrambi hanno un fosfato per nucleotide.'),
        ('la presenza di zolfo nell’RNA', 'L’RNA contiene C, H, O, N e P.'),
        ('la doppia elica dell’RNA', 'Nelle cellule l’RNA è quasi sempre a filamento singolo.'),
    ],
)

m(
    'pb10-legami',
    'il legame fosfodiesterico',
    [k('legame fosfodiesterico')],
    'base',
    70,
    [v('n', 5, 40)],
    ['abs(n)'],
    'n-1',
    'risposta-n+1',
    'Una catena lineare di RNA contiene \\({{n}}\\) nucleotidi. Quanti legami fosfodiesterici la tengono unita, e quante molecole d’acqua si sono liberate formandola?',
    'Ogni legame unisce il fosfato sul carbonio 5′ di un nucleotide all’ossidrile 3′ del precedente, liberando una molecola d’acqua: in una catena lineare i legami sono uno meno dei nucleotidi, cioè \\({{risposta}}\\), e altrettante le molecole d’acqua.',
    format='\\({{valore}}\\)',
    distractors=[
        ('n', 'In una catena lineare i legami sono uno meno dei nucleotidi.'),
        ('2*n', 'Ogni legame unisce due nucleotidi vicini.'),
        ('n+1', 'Le due estremità della catena sono libere.'),
        ('n-2', 'Fra \\(n\\) nucleotidi in fila ci sono \\(n-1\\) legami.'),
    ],
)

m(
    'pb10-forcina',
    'forcine e appaiamento delle basi',
    [k('appaiamento delle basi'), k('forcina')],
    'base',
    80,
    [v('gc', 1, 12), v('au', 1, 12)],
    ['abs(gc-au)'],
    '3*gc+2*au',
    'risposta-3*gc-2*au',
    'Lo stelo di una forcina di RNA contiene \\({{gc}}\\) coppie G–C e \\({{au}}\\) coppie A–U. Quanti legami a idrogeno tengono unito lo stelo?',
    'Ogni coppia G–C ha tre legami a idrogeno, ogni coppia A–U due: \\(3\\cdot{{gc}}+2\\cdot{{au}}={{risposta}}\\). Per questo gli stampi ricchi di G e C trattengono meglio i monomeri nella copiatura senza enzimi.',
    format='\\({{valore}}\\)',
    distractors=[
        ('2*gc+3*au', 'G–C ha tre legami, A–U due.'),
        ('2*(gc+au)', 'Le coppie G–C hanno un legame in più.'),
        ('gc+au', 'Ogni coppia ha più di un legame a idrogeno.'),
        ('3*(gc+au)', 'Le coppie A–U hanno due legami.'),
    ],
)

m(
    'pb10-ribozima',
    'la scoperta dei ribozimi',
    [k('ribozima')],
    'media',
    80,
    [v('a', 1982, 2030)],
    ['abs(a)'],
    '1',
    '0',
    'Nel \\({{a}}\\) un corso ricostruisce l’esperimento di Cech sull’introne di \\(\\textit{Tetrahymena}\\). Quale controllo escluse che il taglio fosse opera di una proteina contaminante?',
    'Il gruppo produsse l’RNA in provetta, con un enzima batterico, a partire da un DNA clonato: un RNA mai stato a contatto con le proteine del protozoo. Anche così l’introne si staccava: l’RNA era un catalizzatore, un ribozima.',
    choices=[
        ('l’RNA, prodotto in provetta e mai a contatto con le proteine del protozoo, si tagliava lo stesso', None),
        (
            'l’RNA si tagliava soltanto in presenza delle proteine del nucleo',
            'Il taglio avveniva in assenza di proteine.',
        ),
        ('si aggiunsero enzimi che digeriscono l’RNA', 'Il controllo riguardava le proteine.'),
        ('si scaldò l’RNA fino a distruggerlo', 'Un RNA distrutto non si sarebbe potuto tagliare.'),
        ('si usò DNA al posto dell’RNA', 'L’esperimento riguardava l’RNA dell’introne.'),
    ],
)

m(
    'pb10-ribosoma',
    'il ribosoma',
    [k('ribosoma')],
    'media',
    90,
    [v('M', 2.0, 4.5, 0.1)],
    ['abs(M)'],
    'M*1e6*2/3/330',
    'risposta-M*1e6*2/3/330',
    'Un ribosoma batterico ha massa di circa \\({{M|1}}\\ \\mathrm{MDa}\\), e l’RNA ne costituisce circa due terzi. Con una massa media di \\(330\\ \\mathrm{Da}\\) per nucleotide, quanti nucleotidi contiene in tutto il suo RNA?',
    'La massa dell’RNA è \\({{M|1}}\\cdot10^6\\cdot2/3\\ \\mathrm{Da}\\), e divisa per 330 dà circa \\({{risposta|0}}\\) nucleotidi, distribuiti in tre molecole di RNA ribosomiale.',
    format='\\({{valore|0}}\\)',
    distractors=[
        ('M*1e6/330', 'Soltanto due terzi della massa sono RNA.'),
        ('M*1e6/3/330', 'L’RNA costituisce due terzi della massa.'),
        ('M*1e3*2/3/330', 'Un megadalton vale un milione di dalton.'),
        ('M*1e6*2/3/110', 'La massa media di un nucleotide è 330 Da.'),
    ],
)

m(
    'pb10-peptidil',
    'il centro della peptidil transferasi',
    [k('peptidil transferasi')],
    'media',
    80,
    [v('d', 1.0, 3.0, 0.1)],
    ['abs(d)'],
    '1',
    '0',
    'Nella struttura del ribosoma del 2000 nessuna proteina si avvicina a meno di circa \\({{d|1}}\\ \\mathrm{nm}\\) dal punto in cui si forma il legame peptidico. Che cosa se ne conclude?',
    'Il centro della peptidil transferasi è circondato soltanto da RNA: il legame peptidico, da cui dipendono tutte le proteine, è catalizzato da RNA, e il ribosoma è un ribozima.',
    choices=[
        ('il legame peptidico è catalizzato dall’RNA', None),
        ('le proteine del ribosoma fanno tutto il lavoro chimico', 'Nessuna proteina è abbastanza vicina al sito.'),
        ('il ribosoma è privo di RNA', 'L’RNA costituisce circa due terzi della massa.'),
        ('il legame peptidico si forma senza catalizzatore', 'Il ribosoma accelera molto la reazione.'),
        ('il DNA catalizza la sintesi delle proteine', 'Il DNA è assente dal ribosoma.'),
    ],
)

m(
    'pb10-fossili',
    'fossili molecolari',
    [k('fossili molecolari')],
    'media',
    80,
    [v('n', 5, 30)],
    ['abs(n)'],
    '1',
    '0',
    'La replicazione del DNA comincia sempre da un breve innesco di RNA di circa \\({{n}}\\) nucleotidi. Perché questo fatto è considerato un fossile molecolare?',
    'Le DNA polimerasi allungano una catena ma non sanno cominciarla, e l’inizio spetta all’RNA. Come la sintesi dei desossiribonucleotidi dai ribonucleotidi e della timina dall’uracile, suggerisce che il DNA sia un derivato dell’RNA, aggiunto in un secondo tempo.',
    choices=[
        ('suggerisce che il DNA sia venuto dopo l’RNA', None),
        ('dimostra che il DNA è più antico dell’RNA', 'L’innesco di RNA indica il contrario.'),
        ('è un errore della cellula senza significato', 'Accade in tutti i viventi, in modo regolare.'),
        ('mostra che l’RNA è più stabile del DNA', 'L’RNA è meno stabile del DNA.'),
        ('prova che le proteine sono inutili', 'Le DNA polimerasi sono proteine indispensabili.'),
    ],
)

m(
    'pb10-viroidi',
    'i viroidi',
    [k('viroidi')],
    'base',
    70,
    [v('n', 240, 400, 2)],
    ['abs(n)'],
    '1',
    '0',
    'Un viroide è un RNA circolare di \\({{n}}\\) nucleotidi che infetta una pianta. Che cosa lo distingue da un virus?',
    'Un viroide è privo di geni per proteine e di involucro: si fa copiare dagli enzimi della cellula ospite, e alcuni contengono ribozimi a testa di martello che tagliano le copie alla lunghezza giusta. Diener li propose come relitti di un’epoca precellulare.',
    choices=[
        ('è RNA nudo che non codifica alcuna proteina', None),
        ('è un DNA a doppio filamento', 'Il viroide è un RNA circolare.'),
        ('ha un involucro di proteine più grande di quello di un virus', 'Il viroide è privo di involucro.'),
        ('ha un metabolismo proprio', 'Si fa copiare dagli enzimi della pianta.'),
        ('è un batterio molto piccolo', 'È una molecola di RNA, senza cellula.'),
    ],
)

m(
    'pb10-stampo',
    'copiatura su stampo',
    [k('copiatura su stampo')],
    'media',
    80,
    [v('p', 20, 90)],
    ['abs(p)'],
    '1',
    '0',
    'Uno stampo di RNA con il \\({{p}}\\%\\) di basi A e U viene copiato senza enzimi. Quali ostacoli rendono difficile la copiatura?',
    'Le coppie A–U, con due soli legami a idrogeno, trattengono poco i monomeri; gli errori sono frequenti; e la doppia elica formata tende a restare unita, perché le catene si riappaiano più in fretta di quanto si copi un nuovo filamento.',
    choices=[
        ('A–U trattiene poco i monomeri e la doppia elica resta unita', None),
        (
            'l’RNA si copia soltanto con enzimi proteici',
            'Copie senza enzimi sono state ottenute con nucleotidi attivati.',
        ),
        ('le coppie A–U sono troppo stabili', 'A–U ha meno legami di G–C.'),
        ('lo stampo si consuma a ogni copia', 'Lo stampo resta e può essere riusato.'),
        ('le basi A e U non si appaiano mai', 'A e U si appaiano con due legami a idrogeno.'),
    ],
)

m(
    'pb10-attivati',
    'nucleotidi attivati',
    [k('nucleotidi attivati')],
    'media',
    80,
    [v('n', 5, 40)],
    ['abs(n)'],
    '1',
    '0',
    'Su uno stampo di citosine, nucleotidi di guanina si uniscono spontaneamente in catene di circa \\({{n}}\\) unità. Che cosa fornisce loro l’energia per formare i legami in acqua?',
    'L’unione in acqua è sfavorevole, perché libera una molecola d’acqua. I nucleotidi attivati portano un gruppo imidazolico legato al fosfato, come il 2-metilimidazolo, e reagiscono spontaneamente con l’ossidrile del vicino.',
    choices=[
        ('un gruppo imidazolico legato al fosfato', None),
        ('la luce del Sole assorbita dalle basi', 'L’energia è chimica, portata dal nucleotide stesso.'),
        ('il calore dello stampo', 'L’energia viene dal gruppo attivante.'),
        ('un enzima polimerasi', 'Gli esperimenti di Orgel sono senza enzimi.'),
        (
            'l’ossidrile in 2′ del ribosio',
            'Il legame si forma con l’ossidrile 3′, e l’energia viene dal gruppo attivante.',
        ),
    ],
)

m(
    'pb10-geometrica',
    'crescita geometrica',
    [k('crescita geometrica')],
    'media',
    90,
    [v('f', 0.1, 1.0, 0.05), v('n', 3, 25), v('N0', 1, 20)],
    ['abs(f)'],
    'N0*pow(1+f,n)',
    'risposta/(N0*pow(1+f,n))-1',
    'In ogni ciclo una frazione \\(f={{f|2}}\\) delle molecole presenti produce una copia. Partendo da \\({{N0}}\\) molecole, quante ce ne sono dopo \\({{n}}\\) cicli, senza limiti di risorse?',
    'Ogni ciclo moltiplica la popolazione per \\(1+f\\): \\(N={{N0}}\\cdot{{1+f|2}}^{ {{n}} }\\simeq'
    + sci('risposta')
    + '\\).',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('N0*pow(2,n)', 'Ogni molecola si copia con probabilità \\(f\\), e il fattore è \\(1+f\\).'),
        ('N0*(1+f*n)', 'La crescita è moltiplicativa, ciclo dopo ciclo.'),
        ('N0*pow(f,n)', 'A ogni ciclo si aggiungono le copie alle molecole già presenti.'),
        ('N0*pow(1+f,n-1)', 'Il fattore si applica in ciascuno degli \\(n\\) cicli.'),
    ],
)

m(
    'pb10-raddoppio',
    'il tempo di raddoppio',
    [k('crescita geometrica')],
    'alta',
    100,
    [v('f', 0.05, 0.95, 0.01)],
    ['abs(f)'],
    'ln(2)/ln(1+f)',
    'risposta-ln(2)/ln(1+f)',
    'Un replicatore copia a ogni ciclo una frazione \\(f={{f|2}}\\) delle molecole. Quanti cicli servono per raddoppiare la popolazione?',
    'Da \\((1+f)^{n_2}=2\\) si ricava \\(n_2=\\ln2/\\ln(1+f)\\simeq{{risposta|2}}\\) cicli. Con \\(f=0{,}5\\) servono circa 1,7 cicli.',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('1/f', 'La crescita è composta: si usa il logaritmo.'),
        ('ln(1+f)/ln(2)', 'Il rapporto è rovesciato.'),
        ('ln(2)/f', 'Quella è un’approssimazione valida soltanto per \\(f\\) piccolo.'),
        ('log10(2)/ln(1+f)', 'Numeratore e denominatore vanno nella stessa base.'),
    ],
    avanzato=True,
)

m(
    'pb10-mille',
    'quanti cicli per mille copie',
    [k('crescita geometrica')],
    'alta',
    100,
    [v('f', 0.2, 1.0, 0.05), vs('X', [100, 500, 1000, 5000, 10000])],
    ['abs(ln(X)/ln(1+f)-round(ln(X)/ln(1+f)))'],
    'ceil(ln(X)/ln(1+f))',
    'risposta-ceil(ln(X)/ln(1+f))',
    'Partendo da una molecola, con \\(f={{f|2}}\\), quanti cicli servono per superare le \\({{X}}\\) molecole?',
    'Serve \\((1+f)^n>{{X}}\\), cioè \\(n>\\ln{{X}}/\\ln{{1+f|2}}\\simeq{{ln(X)/ln(1+f)|2}}\\): \\({{risposta}}\\) cicli.',
    format='\\({{valore}}\\)',
    distractors=[
        ('floor(ln(X)/ln(1+f))', 'Con un ciclo in meno la popolazione resta sotto la soglia.'),
        ('ceil(X/(1+f)/100)', 'La crescita è esponenziale: si usa il logaritmo.'),
        ('ceil(ln(X)/ln(2))', 'Il fattore per ciclo è \\(1+f\\).'),
        ('ceil(ln(X)/ln(1+f))+2', 'Basta il primo intero che supera il valore richiesto.'),
    ],
    avanzato=True,
)

m(
    'pb10-parabolica',
    'crescita parabolica',
    [k('crescita parabolica')],
    'media',
    100,
    [v('N0', 1, 25), v('kk', 0.1, 2.0, 0.1), v('t', 2, 30)],
    ['max(0,8-kk*t)'],
    'pow(sqrt(N0)+kk*t/2,2)',
    'risposta-pow(sqrt(N0)+kk*t/2,2)',
    'Un replicatore i cui prodotti restano appaiati cresce secondo \\(\\mathrm dN/\\mathrm dt=k\\sqrt N\\), con \\(k={{kk|1}}\\) e \\(N_0={{N0}}\\). Quante molecole ci sono dopo \\(t={{t}}\\) unità di tempo?',
    'La soluzione è \\(N=(\\sqrt{N_0}+kt/2)^2=({{sqrt(N0)|2}}+{{kk*t/2|2}})^2\\simeq{{risposta|1}}\\): una crescita parabolica, molto più lenta di un’esponenziale.',
    format='\\({{valore|1}}\\)',
    distractors=[
        ('N0*exp(kk*t)', 'Quella sarebbe la crescita esponenziale.'),
        ('pow(sqrt(N0)+kk*t,2)', 'Nella soluzione compare \\(kt/2\\).'),
        ('sqrt(N0)+kk*t/2', 'La somma va elevata al quadrato.'),
        ('N0+kk*t', 'La crescita è quadratica nel tempo.'),
    ],
)

m(
    'pb10-coesistenza',
    'parabola e selezione',
    [k('crescita parabolica')],
    'media',
    80,
    [v('r', 2, 40)],
    ['abs(r)'],
    '1',
    '0',
    'Due replicatori competono per le stesse risorse, e uno si copia \\({{r}}\\) per cento più in fretta dell’altro. Che cosa accade se la loro crescita è parabolica anziché esponenziale?',
    'Con la crescita esponenziale il più veloce elimina l’altro, perché il rapporto fra le popolazioni cresce esponenzialmente. Con la crescita parabolica replicatori diversi tendono a coesistere e la selezione non sceglie, come mostrarono Szathmáry e Gladkih nel 1989.',
    choices=[
        ('tendono a coesistere, e la selezione non sceglie', None),
        ('il più veloce elimina subito l’altro', 'Così accade con la crescita esponenziale.'),
        ('il più lento elimina il più veloce', 'Il più lento non ha alcun vantaggio.'),
        ('entrambi si estinguono', 'Entrambi continuano a crescere.'),
        ('si fondono in un’unica molecola', 'Restano due popolazioni distinte.'),
    ],
)

m(
    'pb10-spiegelman',
    'evoluzione in provetta',
    [k('evoluzione in provetta')],
    'alta',
    100,
    [vs('r', [3, 4, 5, 6, 8, 10, 12, 15, 20, 25]), v('kk', 3, 12)],
    ['abs(kk/log10(r)-round(kk/log10(r)))'],
    'ceil(kk/log10(r))',
    'risposta-ceil(kk/log10(r))',
    'In un esperimento come quello di Spiegelman, a ogni trasferimento il rapporto fra una variante veloce e le molecole originali aumenta di \\({{r}}\\) volte. Partendo da una variante ogni \\(10^{ {{kk}} }\\) molecole, dopo quanti trasferimenti la variante supera le originali?',
    'Serve \\(10^{-{{kk}}}\\cdot{{r}}^n>1\\), cioè \\(n>{{kk}}/\\log_{10}{{r}}\\simeq{{kk/log10(r)|2}}\\): \\({{risposta}}\\) trasferimenti. Conta soltanto la velocità di copiatura, e vince la variante più corta.',
    format='\\({{valore}}\\)',
    distractors=[
        ('floor(kk/log10(r))', 'Con un trasferimento in meno la variante resta minoritaria.'),
        ('kk', 'Il numero di trasferimenti è \\(k/\\log_{10}r\\).'),
        ('ceil(kk/r)', 'Il rapporto cresce in modo moltiplicativo.'),
        ('ceil(kk/log10(r))*2', 'Basta il primo intero che supera il valore richiesto.'),
    ],
    avanzato=True,
)

m(
    'pb10-aptamero',
    'gli aptameri',
    [k('aptamero')],
    'base',
    70,
    [v('c', 4, 25)],
    ['abs(c)'],
    '1',
    '0',
    'Dopo \\({{c}}\\) cicli di selezione su una colonna che porta una molecola bersaglio, una miscela di RNA casuali è dominata da poche sequenze che la legano in modo specifico. Come si chiamano?',
    'Sono aptameri: acidi nucleici ottenuti per selezione in provetta, capaci di legare in modo specifico una molecola bersaglio. I primi furono ottenuti nel 1990 dai gruppi di Gold e di Szostak.',
    choices=[
        ('aptameri', None),
        ('viroidi', 'I viroidi sono RNA infettivi delle piante.'),
        ('ribosomi', 'I ribosomi sono macchine di RNA e proteine.'),
        ('inneschi', 'Gli inneschi avviano la replicazione del DNA.'),
        ('cofattori', 'I cofattori sono piccole molecole degli enzimi.'),
    ],
)

m(
    'pb10-spazio',
    'lo spazio delle sequenze',
    [k('spazio delle sequenze')],
    'media',
    90,
    [v('L', 10, 60)],
    ['abs(L)'],
    'pow(4,L)',
    'risposta/pow(4,L)-1',
    'Quante sequenze diverse di RNA lunghe \\({{L}}\\) nucleotidi esistono?',
    'Ogni posizione può avere quattro basi: \\(4^{ {{L}} }\\simeq'
    + sci('risposta')
    + '\\). Una miscela di \\(10^{15}\\) molecole esplora tutte le sequenze di 20 nucleotidi, e una frazione infinitesima di quelle di 220.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('4*L', 'Le scelte delle posizioni si moltiplicano.'),
        ('pow(L,4)', 'Le basi sono quattro e le posizioni \\(L\\): \\(4^L\\).'),
        ('pow(2,L)', 'Le basi possibili sono quattro.'),
        ('pow(20,L)', 'Gli amminoacidi sono venti, le basi quattro.'),
    ],
)

m(
    'pb10-miscela',
    'una miscela di sequenze',
    [k('spazio delle sequenze'), k('evoluzione in provetta')],
    'media',
    100,
    [v('e', 12, 16), v('L', 50, 300, 10)],
    ['abs(L)'],
    'pow(10,e)/6.022e23*L*330*1e6',
    'risposta/(pow(10,e)/6.022e23*L*330*1e6)-1',
    'Una miscela contiene \\(10^{ {{e}} }\\) molecole di RNA lunghe \\({{L}}\\) nucleotidi, con \\(330\\ \\mathrm{g/mol}\\) per nucleotide. Quanti microgrammi pesa?',
    'Le moli sono \\(10^{ {{e}} }/6{,}022\\cdot10^{23}\\), la massa molare di una molecola \\({{L*330}}\\ \\mathrm{g/mol}\\): la massa è \\('
    + sci('risposta')
    + '\\ \\mathrm{\\mu g}\\). Un milione di miliardi di sequenze diverse sta in una goccia.',
    format='\\(' + sci('valore') + '\\ \\mathrm{\\mu g}\\)',
    distractors=[
        ('pow(10,e)/6.022e23*330*1e6', 'Ogni molecola contiene \\(L\\) nucleotidi.'),
        ('pow(10,e)*L*330*1e6', 'Le molecole vanno divise per il numero di Avogadro.'),
        ('pow(10,e)/6.022e23*L*330', 'Quella è la massa in grammi.'),
        ('pow(10,e)/6.022e23*L*330*1e3', 'Un grammo vale un milione di microgrammi.'),
    ],
)

m(
    'pb10-ligasi',
    'la ligasi di classe I',
    [k('ligasi di classe I')],
    'media',
    80,
    [v('L', 150, 250, 5)],
    ['abs(L)'],
    '1',
    '0',
    'Nel 1993 Bartel e Szostak selezionarono da circa \\(10^{15}\\) RNA con \\({{L}}\\) nucleotidi casuali una famiglia di ribozimi molto attiva. Che cosa fa la ligasi di classe I?',
    'Unisce due catene di RNA con un legame fosfodiesterico, la reazione fondamentale della copiatura, milioni di volte più in fretta della reazione senza catalizzatore. Il suo nucleo catalitico conta circa novanta nucleotidi, emersi da sequenze casuali in una decina di cicli.',
    choices=[
        ('unisce due catene di RNA con un legame fosfodiesterico', None),
        ('taglia l’RNA in un punto preciso', 'Così fa il ribozima a testa di martello.'),
        ('forma legami peptidici', 'Quello è il lavoro del ribosoma.'),
        ('lega una molecola bersaglio senza trasformarla', 'Così fanno gli aptameri.'),
        ('trasforma l’RNA in DNA', 'La trascrittasi inversa è un enzima proteico dei retrovirus.'),
    ],
)

m(
    'pb10-precisione',
    'la precisione di copiatura',
    [k('precisione di copiatura')],
    'media',
    100,
    [v('c', 960, 1095), vs('t', [1100]), v('L', 20, 220, 5)],
    [
        'max(0,pow(c/t,L)*100-0.5)',
        'max(0,abs(pow(c/t,L)*100-50)-4)',
        'max(0,abs(100-pow(c/t,L)*100-c/t*100)-2)',
        'max(0,abs(pow(c/t,L/2)*100-100+pow(c/t,L)*100)-2)',
        'max(0,abs((1-c/t)*L*100-100+pow(c/t,L)*100)-2)',
    ],
    'pow(c/t,L)*100',
    'risposta-pow(c/t,L)*100',
    'Di \\({{t}}\\) nucleotidi aggiunti da un ribozima polimerasi, \\({{c}}\\) corrispondono allo stampo. Con quale probabilità il ribozima copia senza errori un RNA di \\({{L}}\\) nucleotidi?',
    'La precisione per nucleotide è \\(q={{c}}/{{t}}\\simeq{{c/t|4}}\\), e la probabilità di una copia esatta è \\(q^L\\simeq{{risposta|1}}\\%\\). Nel 2001, con 1088 su 1100, un RNA di 200 nucleotidi riusciva in un caso su nove.',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('c/t*100', 'Quella è la precisione per un solo nucleotide.'),
        ('(1-c/t)*L*100', 'Quello è il numero medio di errori per copia, moltiplicato per cento.'),
        ('pow(c/t,L/2)*100', 'Ogni nucleotide della catena conta una volta.'),
        ('(1-pow(c/t,L))*100', 'Quella è la probabilità di almeno un errore.'),
    ],
)

m(
    'pb10-esatte',
    'copie esatte in una popolazione',
    [k('precisione di copiatura'), k('soglia d')],
    'alta',
    100,
    [v('q', 0.980, 0.999, 0.001), v('L', 20, 200, 5), v('n', 5, 15)],
    ['max(0,0.985-pow((1+pow(q,L))/2,n))', 'max(0,0.985-pow(q,L))', 'max(0,0.985-pow((1+q)/2,n))'],
    'pow(1+pow(q,L),n)',
    'risposta-pow(1+pow(q,L),n)',
    'Un ribozima di \\({{L}}\\) nucleotidi è copiato a ogni ciclo con precisione \\(q={{q|3}}\\) per nucleotide e \\(f=1\\). Partendo da una molecola, quante copie esatte ci sono dopo \\({{n}}\\) cicli?',
    'La probabilità di una copia esatta è \\(Q=q^L\\simeq{{pow(q,L)|3}}\\), e le copie esatte crescono come \\((1+Q)^n\\simeq{{risposta|1}}\\), mentre la popolazione totale arriva a \\(2^{ {{n}} }\\).',
    format='\\({{valore|1}}\\)',
    distractors=[
        ('pow(2,n)', 'Quella è la popolazione totale, con errori compresi.'),
        ('pow(2,n)*pow(q,L)', 'Le copie esatte di copie esatte si accumulano ciclo dopo ciclo.'),
        ('pow(1+q,n)', 'Conta la probabilità di copiare esatta l’intera molecola.'),
        ('pow(1+pow(q,L),n-1)', 'Il fattore si applica in ciascuno degli \\(n\\) cicli.'),
    ],
)

m(
    'pb10-soglia',
    'la soglia d’errore',
    [k('soglia d')],
    'alta',
    110,
    [v('q', 0.980, 0.9995, 0.0005), vs('s', [2, 5, 10, 20, 50])],
    ['abs(s)'],
    'ln(s)/(-ln(q))',
    'risposta-ln(s)/(-ln(q))',
    'Un replicatore è copiato con precisione \\(q={{q|4}}\\) per nucleotide, e le copie esatte hanno un vantaggio selettivo \\(s={{s}}\\). Quale lunghezza massima può conservare la popolazione, secondo la soglia d’errore di Eigen?',
    'La condizione è \\(L<\\ln s/(-\\ln q)\\simeq{{ln(s)|3}}/{{abs(ln(q))|4}}\\simeq{{risposta|0}}\\) nucleotidi. Ogni miglioramento della precisione allarga molto l’informazione conservabile.',
    format='\\({{valore|0}}\\)',
    distractors=[
        ('s/(1-q)', 'Il vantaggio selettivo entra con il suo logaritmo.'),
        ('ln(s)/(1-q)/2', 'La condizione è \\(\\ln s/(-\\ln q)\\), senza altri fattori.'),
        ('log10(s)/(-ln(q))', 'Numeratore e denominatore usano lo stesso logaritmo.'),
        ('ln(s)/(-log10(q))', 'Numeratore e denominatore usano lo stesso logaritmo.'),
    ],
    avanzato=True,
)

m(
    'pb10-polimerasi',
    'il ribozima polimerasi',
    [k('ribozima polimerasi')],
    'media',
    80,
    [v('a', 2001, 2024)],
    ['abs(a)'],
    '1',
    '0',
    'Una cronologia riassume i ribozimi polimerasi fino al \\({{a}}\\). Quale risultato del 2024, del gruppo di Joyce, è considerato un passaggio decisivo?',
    'Una polimerasi a RNA più precisa copiò ripetutamente un ribozima a testa di martello e il suo complementare, e in otto cicli di evoluzione catalizzata soltanto da RNA comparvero varianti ancora attive: l’evoluzione darwiniana con il solo RNA. Con una polimerasi meno precisa la funzione si perdeva.',
    choices=[
        ('un’evoluzione darwiniana di un ribozima catalizzata soltanto da RNA', None),
        (
            'la scoperta di una polimerasi a RNA in un batterio naturale',
            'Una polimerasi di questo tipo non è mai stata trovata in natura.',
        ),
        ('la copia di un intero genoma batterico', 'Le catene copiate sono di centinaia di nucleotidi.'),
        ('la sintesi di una proteina senza ribosoma', 'Il risultato riguarda la copiatura dell’RNA.'),
        ('la prova che l’RNA non può evolvere', 'Le varianti comparse erano attive e più facili da copiare.'),
    ],
)

m(
    'pb10-tna',
    'il TNA',
    [k('TNA')],
    'media',
    80,
    [v('n', 4, 30)],
    ['abs(n)'],
    '1',
    '0',
    'Un polimero di \\({{n}}\\) unità sostituisce il ribosio con il treosio e forma doppie eliche con l’RNA. Come si chiama, e perché interessa?',
    'È il TNA: il treosio ha quattro atomi di carbonio ed è più facile da formare del ribosio. Il TNA si appaia con l’RNA e può evolvere aptameri in provetta: potrebbe aver preceduto l’RNA, ma nessuna sua traccia sopravvive nelle cellule.',
    choices=[
        ('TNA, un possibile precursore più semplice dell’RNA', None),
        (
            'PNA, con uno scheletro simile a quello delle proteine',
            'Il PNA sostituisce lo scheletro di zuccheri e fosfati.',
        ),
        ('DNA, con il desossiribosio', 'Il treosio ha quattro atomi di carbonio.'),
        ('un viroide', 'I viroidi sono RNA naturali.'),
        ('un cofattore', 'I cofattori sono piccole molecole.'),
    ],
)

m(
    'pb10-pna',
    'il PNA',
    [k('PNA')],
    'media',
    80,
    [v('n', 6, 40)],
    ['abs(n)'],
    '1',
    '0',
    'Un polimero sintetico di \\({{n}}\\) basi ha uno scheletro simile a quello delle proteine al posto di zuccheri e fosfati, e si appaia con l’RNA. Di che cosa si tratta?',
    'È il PNA, uno dei candidati come polimero genetico precedente all’RNA: forma doppie eliche con l’RNA e potrebbe avergli trasmesso l’informazione. La sua esistenza nel passato resta un’ipotesi.',
    choices=[
        ('PNA', None),
        ('TNA', 'Il TNA conserva uno zucchero, il treosio.'),
        ('una proteina', 'Il PNA porta basi azotate che si appaiano.'),
        ('un aptamero', 'Gli aptameri sono acidi nucleici ottenuti per selezione.'),
        ('ATP', 'L’ATP è un singolo nucleotide.'),
    ],
)

m(
    'pb10-mondo',
    'il mondo a RNA',
    [k('mondo a RNA')],
    'base',
    70,
    [v('a', 1986, 2030)],
    ['abs(a)'],
    '1',
    '0',
    'Nel \\({{a}}\\) un manuale presenta l’ipotesi del mondo a RNA, così chiamata da Walter Gilbert nel 1986. Che cosa afferma?',
    'Nelle prime forme di vita l’RNA avrebbe svolto insieme il ruolo dei geni, portando informazione copiabile, e quello degli enzimi, catalizzando reazioni; DNA e proteine sarebbero arrivati dopo.',
    choices=[
        ('l’RNA fece insieme da gene e da enzima prima di DNA e proteine', None),
        ('il DNA comparve prima dell’RNA', 'Le prove indicano il DNA come derivato dell’RNA.'),
        ('le proteine si copiano da sole', 'Le proteine non si copiano per complementarità.'),
        ('la vita nacque su un mondo fatto di RNA solido', 'È un’ipotesi sulla chimica delle prime cellule.'),
        ('l’RNA è stabile come il DNA', 'L’RNA è meno stabile.'),
    ],
)

m(
    'pb10-compartimento',
    'la compartimentazione',
    [k('compartimentazione')],
    'media',
    80,
    [v('n', 2, 50)],
    ['abs(n)'],
    '1',
    '0',
    'In una soluzione libera una variante migliore di ribozima polimerasi copia anche \\({{n}}\\) sequenze parassite che non fanno nulla. Perché la selezione richiede un compartimento?',
    'Senza contenitore le copie si disperdono, e il vantaggio di una variante aiuta tutta la popolazione invece che la propria discendenza. Una vescicola tiene il vantaggio con chi lo produce; le vescicole di acidi grassi si formano, crescono e si dividono con una chimica semplice.',
    choices=[
        ('perché il vantaggio resti con la discendenza di chi lo produce', None),
        ('perché l’RNA si copia soltanto dentro le cellule moderne', 'L’RNA si copia anche in provetta.'),
        ('perché il compartimento fornisce l’energia', 'Il compartimento tiene insieme le molecole.'),
        ('perché le membrane catalizzano la copiatura', 'Il ruolo della membrana è di separare.'),
        ('perché le vescicole proteggono dalla luce', 'Il punto è la selezione delle varianti.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-10')
