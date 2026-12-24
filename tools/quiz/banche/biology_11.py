# Banca di biology-11 «DNA, codice genetico ed espressione» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('biology-11')
k = lambda *p: cerca(C, *p)
B = Banca('biology-11', 85, 'Biologia', 'base', 'DNA, codice genetico ed espressione · modelli parametrici')
m = B.modello


def sci(x, d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


m(
    'pb11-chargaff',
    'le regole di Chargaff',
    [k('regole di Chargaff'), k('appaiamento delle basi')],
    'base',
    80,
    [v('A', 10.0, 40.0, 0.5)],
    ['abs(A-25)'],
    '50-A',
    'risposta-50+A',
    'In un DNA a doppio filamento il \\({{A|1}}\\%\\) delle basi è adenina. Quale percentuale è guanina?',
    'Per le regole di Chargaff la timina è uguale all’adenina, \\({{A|1}}\\%\\); restano \\({{100-2*A|1}}\\%\\) di guanina e citosina, uguali fra loro: \\({{risposta|1}}\\%\\) ciascuna.',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('A', 'Quella è la percentuale della timina.'),
        ('100-A', 'La timina è uguale all’adenina, e va sottratta anch’essa.'),
        ('100-2*A', 'Guanina e citosina si dividono quella percentuale in parti uguali.'),
        ('(100-A)/2', 'Anche la timina vale \\(A\\%\\).'),
    ],
)

m(
    'pb11-antiparallele',
    'catene antiparallele',
    [k('catene antiparallele')],
    'media',
    80,
    [v('n', 100, 3000, 100)],
    ['abs(n)'],
    '1',
    '0',
    'In una forcella di replicazione una delle nuove catene viene costruita a frammenti di circa \\({{n}}\\) nucleotidi. Perché?',
    'Le due catene della doppia elica corrono in versi opposti, e le DNA polimerasi aggiungono nucleotidi soltanto all’estremità 3′. Una catena, la guida, cresce in modo continuo nel verso della forcella; l’altra, la ritardata, a tratti, i frammenti di Okazaki.',
    choices=[
        ('perché le catene sono antiparallele e la polimerasi allunga soltanto l’estremità 3′', None),
        ('perché il DNA si spezza durante la replicazione', 'I frammenti nascono dalla direzione di sintesi.'),
        ('perché una catena è di RNA', 'Entrambe le catene sono di DNA.'),
        (
            'perché la polimerasi si stanca dopo pochi nucleotidi',
            'La polimerasi della catena guida procede senza interruzioni.',
        ),
        ('perché le basi di una catena sono diverse', 'Le basi sono le stesse quattro.'),
    ],
)

m(
    'pb11-solco',
    'il solco maggiore',
    [k('solco maggiore')],
    'media',
    80,
    [v('n', 6, 30)],
    ['abs(n)'],
    '1',
    '0',
    'Una proteina riconosce una sequenza di \\({{n}}\\) coppie di basi senza aprire la doppia elica. Come ci riesce?',
    'L’avvolgimento della doppia elica lascia sulla superficie due solchi, maggiore e minore; nel solco maggiore i bordi delle basi sono esposti, e le proteine leggono la sequenza senza separare le catene.',
    choices=[
        ('legge i bordi delle basi esposti nel solco maggiore', None),
        ('taglia il DNA e lo ricuce', 'La proteina riconosce la sequenza senza tagli.'),
        ('legge lo scheletro di zuccheri e fosfati', 'Lo scheletro è uguale per ogni sequenza.'),
        ('trasforma il DNA in RNA', 'La lettura avviene sul DNA a doppio filamento.'),
        ('conta i gruppi fosfato', 'I fosfati sono uguali in ogni nucleotide.'),
    ],
)

m(
    'pb11-lunghezza',
    'la lunghezza del DNA',
    [k('DNA'), k('doppia elica')],
    'media',
    90,
    [v('a', 1.0, 9.9, 0.1), v('b', 6, 10), vs('c', [1, 2])],
    ['abs(a)'],
    'c*a*pow(10,b)*0.34e-9',
    'risposta/(c*a*pow(10,b)*0.34e-9)-1',
    'Un genoma conta \\({{a|1}}\\cdot10^{ {{b}} }\\) coppie di basi per corredo, e la cellula ne ha \\({{c}}\\). Quanto è lungo in tutto il suo DNA disteso, se le coppie distano \\(0{,}34\\ \\mathrm{nm}\\)?',
    'La lunghezza è \\({{c}}\\cdot{{a|1}}\\cdot10^{ {{b}} }\\cdot0{,}34\\cdot10^{-9}\\ \\mathrm m\\simeq'
    + sci('risposta')
    + '\\ \\mathrm m\\). Nella doppia elica un giro conta circa dieci coppie e misura 3,4 nm.',
    format='\\(' + sci('valore') + '\\ \\mathrm m\\)',
    distractors=[
        ('c*a*pow(10,b)*0.34e-6', 'Un nanometro vale \\(10^{-9}\\ \\mathrm m\\).'),
        ('c*a*pow(10,b)*3.4e-9', 'Le coppie distano 0,34 nm; 3,4 nm è un giro intero.'),
        ('c*a*pow(10,b)*0.34e-9*2', 'Le coppie di basi contano una volta sola.'),
        ('c*a*pow(10,b)*0.34e-12', 'Un nanometro vale \\(10^{-9}\\ \\mathrm m\\).'),
    ],
)

m(
    'pb11-desossiribosio',
    'il desossiribosio',
    [k('desossiribosio')],
    'base',
    70,
    [v('t', 10, 900, 10)],
    ['abs(t)'],
    '1',
    '0',
    'Un DNA conservato per \\({{t}}\\) anni in una grotta fredda è ancora leggibile, mentre l’RNA si sarebbe spezzato. Quale caratteristica del suo zucchero lo spiega?',
    'Il desossiribosio è privo dell’ossidrile in posizione 2′, che nell’RNA può attaccare il fosfato vicino e spezzare la catena: per questo il DNA è un archivio stabile.',
    choices=[
        ('il desossiribosio è privo dell’ossidrile in posizione 2′', None),
        ('il desossiribosio ha sei atomi di carbonio', 'Ha cinque atomi di carbonio, come il ribosio.'),
        ('il desossiribosio contiene zolfo', 'Contiene carbonio, idrogeno e ossigeno.'),
        ('il desossiribosio ha un ossidrile in più', 'Ne ha uno in meno, proprio in posizione 2′.'),
        (
            'il desossiribosio è legato alla timina con legami covalenti doppi',
            'La differenza decisiva riguarda la posizione 2′.',
        ),
    ],
)

m(
    'pb11-meselson',
    'replicazione semiconservativa',
    [k('replicazione semiconservativa')],
    'media',
    90,
    [v('g', 2, 10), v('b', 1, 50)],
    ['abs(g)'],
    '200/pow(2,g)',
    'risposta-200/pow(2,g)',
    'Una coltura di \\({{b}}\\) milioni di batteri con DNA pesante, marcato con azoto-15, viene trasferita in un terreno con azoto-14. Dopo \\({{g}}\\) generazioni, quale percentuale delle molecole di DNA è ibrida, con una catena pesante e una leggera?',
    'Ogni doppia elica figlia conserva una catena vecchia: le due catene pesanti originali restano sempre in due molecole ibride, su \\(2^{ {{g}} }={{pow(2,g)}}\\) molecole, cioè il \\({{risposta|2}}\\%\\).',
    format='\\({{valore|2}}\\%\\)',
    distractors=[
        ('100/pow(2,g)', 'Le catene pesanti originali sono due, in due molecole diverse.'),
        ('100-200/pow(2,g)', 'Quella è la percentuale delle molecole tutte leggere.'),
        ('200/g', 'Il numero di molecole raddoppia a ogni generazione.'),
        ('100/g', 'Il numero di molecole raddoppia a ogni generazione.'),
    ],
)

m(
    'pb11-forcella',
    'la forcella di replicazione',
    [k('forcella di replicazione')],
    'media',
    90,
    [v('a', 1.0, 9.0, 0.1), vs('f', [2]), v('vv', 200, 1200, 50)],
    ['abs(a)'],
    'a*1e6/2/vv/60',
    'risposta-a*1e6/2/vv/60',
    'Un cromosoma batterico circolare di \\({{a|1}}\\cdot10^6\\) coppie di basi viene copiato da due forcelle che partono da un’unica origine e avanzano di \\({{vv}}\\) nucleotidi al secondo. Quanti minuti dura la replicazione?',
    'Ogni forcella copia metà del cromosoma, \\({{a/2|2}}\\cdot10^6\\) coppie, in \\({{a*1e6/2/vv|0}}\\ \\mathrm s\\), cioè \\({{risposta|1}}\\ \\mathrm{min}\\). Per \\(\\textit{E. coli}\\) servono circa 39 minuti.',
    format='\\({{valore|1}}\\ \\mathrm{min}\\)',
    distractors=[
        ('a*1e6/vv/60', 'Le forcelle sono due e lavorano insieme.'),
        ('a*1e6/2/vv', 'Quel tempo è in secondi.'),
        ('a*1e6/4/vv/60', 'Ogni forcella copia metà del cromosoma.'),
        ('a*1e6/2/vv/3600', 'Un minuto dura sessanta secondi.'),
    ],
)

m(
    'pb11-polimerasi',
    'la DNA polimerasi',
    [k('DNA polimerasi')],
    'base',
    70,
    [v('n', 5, 30)],
    ['abs(n)'],
    '1',
    '0',
    'Prima che una DNA polimerasi cominci a lavorare, un altro enzima sintetizza un innesco di circa \\({{n}}\\) nucleotidi di RNA. Perché serve?',
    'Le DNA polimerasi aggiungono nucleotidi soltanto all’estremità 3′ di una catena già esistente e sono incapaci di cominciarne una da zero: la primasi fornisce l’innesco da cui la polimerasi parte.',
    choices=[
        ('la polimerasi allunga una catena esistente ma non la comincia', None),
        ('l’innesco apre la doppia elica', 'Ad aprire l’elica è un altro enzima.'),
        ('l’innesco corregge gli errori', 'La correzione spetta alla polimerasi e ai sistemi di riparazione.'),
        ('l’innesco fornisce l’energia', 'L’energia viene dai nucleotidi trifosfati.'),
        ('l’innesco segna la fine del gene', 'L’innesco segna l’inizio della sintesi.'),
    ],
)

m(
    'pb11-mutazioni',
    'correzione delle bozze',
    [k('correzione delle bozze')],
    'media',
    90,
    [v('G', 0.5, 12.0, 0.1), v('u', 1.0, 9.0, 0.1)],
    ['abs(G)'],
    'G*1e6*u*1e-10',
    'risposta-G*1e6*u*1e-10',
    'Grazie alla correzione delle bozze e alla riparazione degli appaiamenti, un batterio con genoma di \\({{G|1}}\\cdot10^6\\) coppie di basi accumula \\({{u|1}}\\cdot10^{-10}\\) mutazioni per nucleotide per generazione. Quante mutazioni compaiono in media nel genoma a ogni divisione?',
    'Il prodotto è \\({{G|1}}\\cdot10^6\\cdot{{u|1}}\\cdot10^{-10}\\simeq'
    + sci('risposta')
    + '\\). La polimerasi sbaglia circa una volta ogni centomila nucleotidi; la correzione delle bozze e la riparazione abbassano l’errore di centinaia di migliaia di volte.',
    format='\\(' + sci('valore') + '\\)',
    distractors=[
        ('G*1e6*u*1e-5', 'Il tasso finale è per \\(10^{-10}\\), dopo correzione e riparazione.'),
        ('G*u*1e-10', 'Il genoma conta milioni di coppie di basi.'),
        ('G*1e6*u*1e-10*2', 'Il tasso è già riferito a ogni nucleotide.'),
        ('1/(G*1e6*u*1e-10)', 'Quello è il numero di divisioni per una mutazione.'),
    ],
)

m(
    'pb11-trascrizione',
    'la trascrizione',
    [k('trascrizione')],
    'media',
    80,
    [v('p', 1, 90)],
    ['abs(p)'],
    '1',
    '0',
    'A \\({{p}}\\ \\mathrm{kb}\\) dall’origine, la catena codificante di un gene è \\(5^\\prime\\)-ATGGCTTTC-\\(3^\\prime\\). Quale mRNA viene trascritto?',
    'L’mRNA è copiato dalla catena stampo, complementare e antiparallela, e ha quindi la sequenza della catena codificante con U al posto di T: \\(5^\\prime\\)-AUGGCUUUC-\\(3^\\prime\\), che codifica metionina, alanina e fenilalanina.',
    choices=[
        ('\\(5^\\prime\\)-AUGGCUUUC-\\(3^\\prime\\)', None),
        ('\\(5^\\prime\\)-UACCGAAAG-\\(3^\\prime\\)', 'Quella è la complementare scritta senza invertire il verso.'),
        ('\\(5^\\prime\\)-GAAAGCCAU-\\(3^\\prime\\)', 'Quella è la complementare della catena codificante, con U.'),
        ('\\(5^\\prime\\)-ATGGCTTTC-\\(3^\\prime\\)', 'L’RNA contiene uracile al posto della timina.'),
        ('\\(5^\\prime\\)-CUUUCGGUA-\\(3^\\prime\\)', 'La sequenza è stata letta al contrario.'),
    ],
)

m(
    'pb11-stazionario',
    'quanto RNA messaggero',
    [k('RNA messaggero')],
    'media',
    90,
    [v('al', 1, 30), v('de', 0.05, 1.0, 0.05)],
    ['abs(de)'],
    'al/de',
    'risposta-al/de',
    'Un gene produce \\({{al}}\\) molecole di mRNA al minuto, e ciascuna si degrada con costante \\(\\delta={{de|2}}\\ \\mathrm{min^{-1}}\\). Quante molecole ci sono allo stato stazionario?',
    'Allo stato stazionario produzione e degradazione si bilanciano: \\(\\alpha=\\delta m\\), cioè \\(m={{al}}/{{de|2}}\\simeq{{risposta|1}}\\). Il tempo di dimezzamento di un mRNA è \\(\\ln2/\\delta\\simeq{{ln(2)/de|1}}\\ \\mathrm{min}\\).',
    format='\\({{valore|1}}\\)',
    distractors=[
        ('al*de', 'Il valore stazionario è il rapporto fra produzione e degradazione.'),
        ('al/de*2', 'Allo stato stazionario la produzione eguaglia la degradazione, \\(\\alpha=\\delta m\\).'),
        ('al*ln(2)/de', 'Il valore stazionario è \\(\\alpha/\\delta\\), senza \\(\\ln2\\).'),
        ('al/de/2', 'Metà del valore si raggiunge prima, dopo un tempo di dimezzamento.'),
    ],
)

m(
    'pb11-risposta',
    'il tempo di risposta',
    [k('tempo di risposta')],
    'alta',
    110,
    [v('al', 1, 30), v('de', 0.05, 1.0, 0.05), v('t', 1, 30)],
    ['max(0,abs(1-exp(-de*t))-0.03)*max(0,0.97-(1-exp(-de*t)))'],
    'al/de*(1-exp(-de*t))',
    'risposta-al/de*(1-exp(-de*t))',
    'Un gene spento viene acceso e produce \\({{al}}\\) mRNA al minuto, con \\(\\delta={{de|2}}\\ \\mathrm{min^{-1}}\\). Quante molecole ci sono \\({{t}}\\) minuti dopo l’accensione, con \\(m(t)=\\frac{\\alpha}{\\delta}(1-e^{-\\delta t})\\)?',
    'Il valore stazionario è \\({{al/de|1}}\\), e dopo \\({{t}}\\) minuti si è alla frazione \\(1-e^{-{{de*t|2}}}\\simeq{{1-exp(-de*t)|3}}\\): \\({{risposta|1}}\\) molecole. Il 90% si raggiunge dopo \\(\\ln10/\\delta\\), indipendentemente da \\(\\alpha\\).',
    format='\\({{valore|1}}\\)',
    distractors=[
        ('al/de', 'Quello è il valore stazionario, raggiunto soltanto dopo molto tempo.'),
        ('al*t', 'Va considerata anche la degradazione.'),
        ('al/de*exp(-de*t)', 'Quella è la frazione che manca allo stato stazionario.'),
        ('al/de*(1-exp(-de*t/2))', 'L’esponente è \\(-\\delta t\\).'),
    ],
    avanzato=True,
)

m(
    'pb11-spegnimento',
    'spegnere un gene',
    [k('tempo di risposta'), k('regolazione genica')],
    'alta',
    110,
    [v('m0', 5, 200, 5), v('de', 0.05, 1.0, 0.05)],
    ['abs(m0)'],
    'ln(m0)/de',
    'risposta-ln(m0)/de',
    'Un gene con \\({{m0}}\\) mRNA stazionari e \\(\\delta={{de|2}}\\ \\mathrm{min^{-1}}\\) viene spento. Dopo quanti minuti il numero medio di molecole scende a una?',
    'Il numero decresce come \\({{m0}}\\,e^{-\\delta t}\\), e vale 1 per \\(t=\\ln{{m0}}/\\delta\\simeq{{risposta|1}}\\ \\mathrm{min}\\). Un mRNA che si degrada in fretta permette di cambiare idea in fretta.',
    format='\\({{valore|1}}\\ \\mathrm{min}\\)',
    distractors=[
        ('m0/de', 'Il numero decresce in modo esponenziale.'),
        ('ln(2)/de', 'Quello è il tempo di dimezzamento.'),
        ('log10(m0)/de', 'Con \\(e^{-\\delta t}\\) si usa il logaritmo naturale.'),
        ('ln(m0)*de', 'Il tempo è il logaritmo diviso per \\(\\delta\\).'),
    ],
    avanzato=True,
)

m(
    'pb11-maturazione',
    'la maturazione dell’RNA',
    [k('maturazione')],
    'media',
    80,
    [v('n', 2, 40)],
    ['abs(n)'],
    '1',
    '0',
    'Il trascritto primario di un gene umano contiene \\({{n}}\\) introni. Che cosa gli accade prima che esca dal nucleo?',
    'Negli eucarioti il trascritto riceve un cappuccio chimico all’estremità 5′ e una coda di adenine all’estremità 3′, e perde gli introni con lo splicing, catalizzato dallo spliceosoma, il cui centro catalitico è fatto di RNA.',
    choices=[
        ('riceve cappuccio e coda di adenine e perde gli introni', None),
        ('viene tradotto subito, introni compresi', 'Gli introni vengono rimossi prima della traduzione.'),
        ('perde gli esoni e conserva gli introni', 'Si conservano gli esoni.'),
        ('viene trasformato in DNA', 'Il trascritto resta RNA.'),
        ('viene raddoppiato', 'La maturazione modifica il trascritto senza copiarlo.'),
    ],
)

m(
    'pb11-traduzione',
    'la traduzione',
    [k('traduzione'), k('codone')],
    'media',
    90,
    [v('L', 300, 3000, 3)],
    ['abs(L)'],
    '(L/3-1)*110/1000',
    'risposta-(L/3-1)*110/1000',
    'Il tratto codificante di un gene batterico è lungo \\({{L}}\\) nucleotidi, compreso il codone di arresto. Quale massa ha la proteina, con circa \\(110\\ \\mathrm{Da}\\) per amminoacido?',
    'I codoni sono \\({{L/3}}\\), uno dei quali di arresto: la proteina ha \\({{L/3-1}}\\) amminoacidi e una massa di circa \\({{risposta|1}}\\ \\mathrm{kDa}\\).',
    format='\\({{valore|1}}\\ \\mathrm{kDa}\\)',
    distractors=[
        ('L*110/1000', 'Ogni amminoacido corrisponde a tre nucleotidi.'),
        ('(L/3-1)*18/1000', 'La massa media di un amminoacido è 110 Da; 18 è quella dell’acqua.'),
        ('(L/3-1)*110/1000/2', 'La massa media di un amminoacido è 110 Da.'),
        ('(L/3-1)*110', 'Quella massa è in dalton.'),
    ],
)

m(
    'pb11-codice',
    'il codice genetico',
    [k('codice genetico'), k('codone')],
    'base',
    80,
    [v('M', 5, 60)],
    ['max(0,M-4)'],
    'ceil(ln(M)/ln(4))',
    'risposta-ceil(ln(M)/ln(4))',
    'Un ipotetico codice deve distinguere \\({{M}}\\) significati con parole fatte di basi scelte fra quattro. Qual è la lunghezza minima delle parole?',
    'Con parole di \\(k\\) basi si hanno \\(4^k\\) combinazioni: serve \\(4^k\\ge{{M}}\\), cioè \\(k={{risposta}}\\). Il codice terrestre usa triplette, 64 combinazioni per 21 significati: le coppie, 16, sarebbero troppo poche.',
    format='\\({{valore}}\\)',
    distractors=[
        ('ceil(ln(M)/ln(4))+1', 'Basta la lunghezza minima che fornisce abbastanza combinazioni.'),
        ('ceil(ln(M)/ln(4))-1', 'Con una base in meno le combinazioni non bastano.'),
        ('ceil(M/4)', 'Le combinazioni crescono come una potenza di quattro.'),
        ('ceil(ln(M)/ln(2))', 'Ogni posizione ha quattro scelte.'),
    ],
)

m(
    'pb11-degenerazione',
    'la degenerazione del codice',
    [k('degenerazione')],
    'media',
    80,
    [v('p', 100, 900, 10)],
    ['abs(p)'],
    '1',
    '0',
    'In un gene, il codone \\({{p}}\\)-esimo, GCU, diventa GCC per una mutazione. Entrambi i codoni indicano alanina. Che cosa accade alla proteina?',
    'Il codice è degenerato: 61 codoni di senso per 20 amminoacidi, e spesso la terza base è indifferente. La mutazione è silenziosa: la proteina resta la stessa.',
    choices=[
        ('resta la stessa: la mutazione è silenziosa', None),
        ('si interrompe in quel punto', 'I codoni di arresto sono UAA, UAG e UGA.'),
        ('cambia tutta la sequenza successiva', 'La cornice di lettura resta la stessa.'),
        ('riceve un amminoacido diverso', 'GCU e GCC indicano lo stesso amminoacido.'),
        ('diventa più lunga di un amminoacido', 'La sostituzione mantiene la lunghezza.'),
    ],
)

m(
    'pb11-trna',
    'l’RNA di trasporto',
    [k('RNA di trasporto')],
    'base',
    70,
    [v('n', 70, 95)],
    ['abs(n)'],
    '1',
    '0',
    'Un RNA di trasporto di circa \\({{n}}\\) nucleotidi porta un amminoacido al ribosoma. Come riconosce il codone giusto sull’mRNA?',
    'Il tRNA ha un anticodone, tre basi complementari al codone, e all’altra estremità porta l’amminoacido corrispondente, attaccato da un enzima specifico: è l’adattatore che legge il codice.',
    choices=[
        ('con un anticodone di tre basi complementari al codone', None),
        ('con l’amminoacido che si appaia al codone', 'Gli amminoacidi non si appaiano alle basi.'),
        ('leggendo il DNA del nucleo', 'Il tRNA lavora sul ribosoma, con l’mRNA.'),
        ('con un enzima che taglia l’mRNA', 'Il riconoscimento avviene per appaiamento.'),
        ('in modo casuale', 'L’appaiamento codone-anticodone è specifico.'),
    ],
)

m(
    'pb11-lattosio',
    'l’operone del lattosio',
    [k('operone del lattosio'), k('regolazione genica')],
    'media',
    80,
    [v('L', 1, 20)],
    ['abs(L)'],
    '1',
    '0',
    'Un terreno contiene \\({{L}}\\ \\mathrm{g/L}\\) di lattosio e niente glucosio. Che cosa accade all’operone del lattosio di \\(\\textit{E. coli}\\)?',
    'Una forma modificata del lattosio si lega al repressore e lo stacca dall’operatore; senza glucosio una proteina attivatrice si lega vicino al promotore. I tre geni vengono trascritti insieme e la cellula produce gli enzimi per usare il lattosio.',
    choices=[
        ('viene trascritto molto, perché il repressore si stacca e l’attivatore si lega', None),
        ('resta spento, perché il repressore è legato', 'Il lattosio stacca il repressore.'),
        ('viene trascritto poco, perché il glucosio abbonda', 'Nel terreno manca il glucosio.'),
        ('viene eliminato dal cromosoma', 'La regolazione agisce sulla trascrizione.'),
        ('produce enzimi per il glucosio', 'L’operone contiene i geni per il lattosio.'),
    ],
)

m(
    'pb11-proteine',
    'regolazione genica e proteine',
    [k('regolazione genica')],
    'media',
    100,
    [v('pp', 5, 100, 5), v('th', 10, 120, 5)],
    ['abs(pp)'],
    'pp*th/ln(2)',
    'risposta-pp*th/ln(2)',
    'In una cellula si producono \\({{pp}}\\) proteine al minuto, e ciascuna ha un tempo di dimezzamento di \\({{th}}\\) minuti, dovuto soprattutto alla diluizione per crescita. Quante proteine ci sono allo stato stazionario?',
    'La costante di degradazione è \\(\\ln2/{{th}}\\simeq{{ln(2)/th|4}}\\ \\mathrm{min^{-1}}\\), e il valore stazionario \\({{pp}}/{{ln(2)/th|4}}\\simeq{{risposta|0}}\\). Il tempo di risposta delle proteine è molto più lungo di quello degli mRNA.',
    format='\\({{valore|0}}\\)',
    distractors=[
        ('pp*th', 'La costante di degradazione è \\(\\ln2/t_{1/2}\\).'),
        ('pp*th/ln(10)', 'La costante di degradazione è \\(\\ln2/t_{1/2}\\).'),
        ('pp*th*ln(2)', 'Il tempo di dimezzamento va diviso per \\(\\ln2\\).'),
        ('pp*th/ln(2)/2', 'Metà del valore si raggiunge dopo un tempo di dimezzamento.'),
    ],
)

m(
    'pb11-errori',
    'errori di traduzione',
    [k('traduzione')],
    'media',
    90,
    [v('e', 1.0, 10.0, 0.5), v('L', 100, 1000, 50)],
    ['max(0,pow(1-e*1e-4,L)*100-5)', 'max(0,pow(1-e*1e-3,L)*100-0.5)', 'max(0,99.5-pow(1-e*1e-4,L)*100)'],
    'pow(1-e*1e-4,L)*100',
    'risposta-pow(1-e*1e-4,L)*100',
    'Un ribosoma sbaglia amminoacido con probabilità \\({{e|1}}\\cdot10^{-4}\\) per codone. Qual è la probabilità che una proteina di \\({{L}}\\) amminoacidi sia del tutto priva di errori?',
    'Gli errori dei codoni sono indipendenti: \\((1-{{e|1}}\\cdot10^{-4})^{ {{L}} }\\simeq{{risposta|1}}\\%\\). La cellula tollera errori nelle proteine, che vengono sostituite, e pochissimi nel DNA, che viene trasmesso.',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('(1-e*1e-4)*100', 'Quella è la probabilità per un solo codone.'),
        ('(1-pow(1-e*1e-4,L))*100', 'Quella è la probabilità di almeno un errore.'),
        ('pow(1-e*1e-3,L)*100', 'La probabilità per codone è \\(e\\cdot10^{-4}\\).'),
        ('(1-e*1e-4*L/2)*100', 'Le probabilità dei codoni si moltiplicano.'),
    ],
)

m(
    'pb11-varianti',
    'varianti del codice',
    [k('varianti del codice')],
    'media',
    80,
    [v('n', 2, 40)],
    ['abs(n)'],
    '1',
    '0',
    'Nel DNA mitocondriale di un vertebrato un gene contiene il codone UGA in posizione \\({{n}}\\), in mezzo alla sequenza. Che cosa indica?',
    'Il codice è quasi universale. Nei mitocondri dei vertebrati UGA indica triptofano invece dell’arresto, AUA indica metionina, e AGA e AGG sono codoni di arresto.',
    choices=[
        ('triptofano', None),
        ('arresto della traduzione', 'Così vale nel codice standard.'),
        ('selenocisteina', 'La selenocisteina richiede un contesto particolare dell’mRNA.'),
        ('glutammina', 'Così accade per UAA e UAG in alcuni ciliati.'),
        ('l’inizio della traduzione', 'L’inizio è segnato da AUG.'),
    ],
)

m(
    'pb11-firma',
    'il codice come firma',
    [k('firma biologica')],
    'media',
    80,
    [v('d', 1, 30)],
    ['abs(d)'],
    '1',
    '0',
    'Un oceano sotto il ghiaccio, a \\({{d}}\\ \\mathrm{km}\\) di profondità, ospitasse organismi nati in modo indipendente dalla vita terrestre: che codice userebbero, con ogni probabilità?',
    'Il codice terrestre è una soluzione fra molte. Una vita nata in modo indipendente userebbe quasi certamente un codice diverso, e forse molecole diverse: il codice è una firma della storia della vita.',
    choices=[
        ('un codice diverso, forse con molecole diverse', None),
        ('esattamente il codice terrestre', 'Il codice terrestre è frutto di una storia particolare.'),
        (
            'nessun codice, perché la vita ne fa a meno',
            'Una vita con informazione ereditaria ha bisogno di una corrispondenza.',
        ),
        ('il codice dei mitocondri', 'Anche le varianti del codice derivano da quello terrestre.'),
        ('un codice a coppie di basi', 'La lunghezza delle parole dipende dalle molecole usate.'),
    ],
)

m(
    'pb11-contaminazione',
    'contaminazione o parentela',
    [k('contaminazione')],
    'media',
    80,
    [v('n', 2, 60)],
    ['abs(n)'],
    '1',
    '0',
    'Un rover trova su Marte cellule con DNA, le quattro basi terrestri, proteine di venti L-amminoacidi e il codice standard, in \\({{n}}\\) campioni. Quale conclusione è la più prudente?',
    'Organismi con gli stessi mattoni e lo stesso codice sarebbero quasi certamente imparentati con la vita terrestre: o una contaminazione portata dalle sonde, o uno scambio di materiale fra i pianeti attraverso le meteoriti.',
    choices=[
        ('sono quasi certamente imparentati con la vita terrestre: contaminazione o scambio di meteoriti', None),
        (
            'sono la prova di un’origine indipendente della vita',
            'Un’origine indipendente darebbe con ogni probabilità un codice diverso.',
        ),
        ('sono la prova che il codice è inevitabile', 'Il codice è una soluzione fra molte.'),
        ('sono artefatti senza significato', 'Il ritrovamento va spiegato, e la parentela è l’ipotesi migliore.'),
        ('sono più antichi della Terra', 'Nulla nel ritrovamento indica l’età.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-11')
