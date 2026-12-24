# Banca di biology-16 «Le prime tracce della vita e il tempo geologico» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('biology-16')
k = lambda *p: cerca(C, *p)
B = Banca('biology-16', 90, 'Biologia', 'base', 'Le prime tracce della vita e il tempo geologico · modelli parametrici')
m = B.modello


def sci(x, d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


m(
    'pb16-dimezzamenti',
    'nuclidi padri e figli',
    [k('decadimento radioattivo'), k('nuclide padre'), k('nuclide figlio')],
    'base',
    80,
    [v('n', 1.0, 5.0, 0.1)],
    ['abs(n-round(n))'],
    'pow(2,n)-1',
    'risposta-pow(2,n)+1',
    'Un minerale nasce senza nuclidi figli. Dopo \\({{n|1}}\\) tempi di dimezzamento, quanto vale il rapporto \\(D/P\\) fra nuclidi figli e nuclidi padri?',
    'Restano \\((1/2)^{ {{n|1}} }\\simeq1/{{pow(2,n)|2}}\\) dei padri, e per ogni padre rimasto i figli sono \\(2^{ {{n|1}} }-1\\): il rapporto vale \\({{risposta|2}}\\).',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('pow(2,n)', 'I figli sono i padri decaduti: \\(2^n-1\\) per ogni padre rimasto.'),
        ('n', 'Il rapporto cresce in modo esponenziale.'),
        ('2*n', 'Ogni tempo di dimezzamento dimezza i padri.'),
        ('pow(2,n-1)', 'Per ogni padre rimasto i figli sono \\(2^n-1\\).'),
    ],
)

m(
    'pb16-costante',
    'la costante di decadimento',
    [k('costante di decadimento')],
    'media',
    90,
    [v('T', 0.5, 60.0, 0.1)],
    ['abs(T)'],
    'ln(2)/T',
    'risposta-ln(2)/T',
    'Un sistema radiometrico ha tempo di dimezzamento di \\({{T|1}}\\) miliardi di anni. Quanto vale la sua costante di decadimento, per miliardo di anni?',
    'Con \\(\\lambda=\\ln2/t_{1/2}\\): \\(0{,}693/{{T|1}}\\simeq{{risposta|3}}\\) per miliardo di anni. Il numero di nuclei padri decresce come \\(e^{-\\lambda t}\\).',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('1/T', 'La costante è \\(\\ln2/t_{1/2}\\).'),
        ('ln(2)*T', 'La costante è l’inverso di un tempo.'),
        ('log10(2)/T', 'Si usa il logaritmo naturale.'),
        ('0.5/T', 'Il fattore è \\(\\ln2\\simeq0{,}693\\).'),
    ],
)

m(
    'pb16-eta',
    'la datazione radiometrica',
    [k('datazione radiometrica')],
    'alta',
    110,
    [vs('T', [0.704, 1.248, 4.468, 49.6]), v('x', 0.01, 3.0, 0.01)],
    ['abs(x)'],
    'T/ln(2)*ln(1+x)',
    'risposta-T/ln(2)*ln(1+x)',
    'Un sistema radiometrico ha tempo di dimezzamento di \\({{T}}\\) miliardi di anni, e in un minerale chiuso il rapporto fra figli radiogenici e padri vale \\({{x|2}}\\). Quanti miliardi di anni ha il minerale?',
    'Con \\(t=\\frac{t_{1/2}}{\\ln2}\\ln(1+D/P)\\): \\({{T/ln(2)|3}}\\cdot\\ln{{1+x|2}}\\simeq{{risposta|3}}\\) miliardi di anni.',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('T*x', 'Il rapporto cresce in modo esponenziale: serve il logaritmo.'),
        ('T/ln(2)*ln(x)', 'Il rapporto fra padri iniziali e attuali è \\(1+D/P\\).'),
        ('T*ln(1+x)', 'Il tempo di dimezzamento va diviso per \\(\\ln2\\).'),
        ('T/ln(2)*log10(1+x)', 'Si usa il logaritmo naturale.'),
    ],
    avanzato=True,
)

m(
    'pb16-carbonio14',
    'il tempo di dimezzamento',
    [k('tempo di dimezzamento')],
    'media',
    90,
    [v('t', 1000, 45000, 500)],
    ['max(0,abs(pow(0.5,t/5730)*100-max(100-t/5730*50,0.5))-2)', 'max(0,abs(t-5730)-800)'],
    'pow(0.5,t/5730)*100',
    'risposta-pow(0.5,t/5730)*100',
    'Quale percentuale del carbonio-14 iniziale resta in un campione di \\({{t}}\\) anni, con un tempo di dimezzamento di 5730 anni?',
    'Sono passati \\({{t/5730|2}}\\) tempi di dimezzamento: resta \\((1/2)^{ {{t/5730|2}} }\\), cioè il \\({{risposta|2}}\\%\\). Oltre cinquantamila anni le quantità sono così piccole che basta una minima contaminazione a falsarle.',
    format='\\({{valore|2}}\\%\\)',
    distractors=[
        ('max(100-t/5730*50,0.5)', 'Il decadimento è esponenziale.'),
        ('pow(0.5,5730/t)*100', 'L’esponente è il tempo diviso per il tempo di dimezzamento.'),
        ('100-pow(0.5,t/5730)*100', 'Quella è la parte già decaduta.'),
        ('exp(-t/5730)*100', 'Il tempo di dimezzamento usa la base 1/2.'),
    ],
)

m(
    'pb16-sistema',
    'quale orologio usare',
    [k('datazione radiometrica')],
    'base',
    70,
    [v('t', 2, 45)],
    ['abs(t)'],
    '1',
    '0',
    'Si vuole datare un osso di circa \\({{t}}\\) mila anni. Quale sistema radiometrico conviene usare?',
    'Il carbonio-14, con tempo di dimezzamento di 5730 anni, è adatto fino a circa cinquantamila anni e al materiale organico. Uranio-piombo e potassio-argon servono per rocce di milioni e miliardi di anni.',
    choices=[
        ('carbonio-14', None),
        (
            'uranio-238 e piombo-206',
            'Con 4,47 miliardi di anni di dimezzamento, in poche migliaia di anni si forma troppo poco piombo.',
        ),
        ('rubidio-stronzio', 'Il rubidio-87 ha un dimezzamento di 49,6 miliardi di anni.'),
        ('potassio-argon', 'È adatto a rocce vulcaniche di milioni di anni.'),
        ('nessuno, perché l’osso è troppo recente', 'Il carbonio-14 copre proprio queste età.'),
    ],
)

m(
    'pb16-isocrona',
    'il metodo dell’isocrona',
    [k('isocrona')],
    'alta',
    110,
    [v('x1', 0.2, 1.0, 0.1), v('x2', 1.5, 4.0, 0.1), v('mm', 0.005, 0.06, 0.001)],
    ['abs(mm)'],
    '49.6/ln(2)*ln(1+mm)',
    'risposta-49.6/ln(2)*ln(1+mm)',
    'Due minerali di una roccia hanno \\(^{87}\\mathrm{Rb}/^{86}\\mathrm{Sr}\\) uguale a \\({{x1|2}}\\) e \\({{x2|2}}\\), e \\(^{87}\\mathrm{Sr}/^{86}\\mathrm{Sr}\\) che differisce di \\({{mm*(x2-x1)*1000|2}}\\cdot10^{-3}\\). Con il tempo di dimezzamento del rubidio-87, 49,6 miliardi di anni, quanti miliardi di anni ha la roccia?',
    'La pendenza dell’isocrona è \\(m\\simeq{{mm*1000|1}}\\cdot10^{-3}\\); poiché \\(m=e^{\\lambda t}-1\\), l’età è \\(t=\\frac{49{,}6}{\\ln2}\\ln(1+m)\\simeq{{risposta|2}}\\) miliardi di anni. Con due soli punti passa sempre una retta: servono più minerali allineati.',
    format='\\({{valore|2}}\\)',
    distractors=[
        ('49.6*mm', 'La pendenza vale \\(e^{\\lambda t}-1\\): serve il logaritmo.'),
        ('49.6/ln(2)*ln(1+mm)*(x2-x1)', 'La pendenza è già divisa per la differenza delle ascisse.'),
        ('49.6/ln(2)*mm*10', 'La pendenza vale \\(e^{\\lambda t}-1\\).'),
        ('4.468/ln(2)*ln(1+mm)', 'Il rubidio-87 ha un tempo di dimezzamento di 49,6 miliardi di anni.'),
    ],
    avanzato=True,
)

m(
    'pb16-chiuso',
    'il sistema chiuso',
    [k('sistema chiuso')],
    'media',
    80,
    [v('p', 5, 40)],
    ['abs(p)'],
    '1',
    '0',
    'Uno zircone perde di recente il \\({{p}}\\%\\) del suo piombo radiogenico. Che cosa accade alle età fornite dai due orologi uranio-piombo?',
    'Il metodo presuppone un sistema chiuso. Perdendo piombo, entrambi i rapporti calano e le età apparenti diventano più giovani e diverse fra loro: la discordanza dei due orologi rivela la perdita.',
    choices=[
        ('diventano più giovani e discordanti fra loro', None),
        ('restano esatte', 'La datazione presuppone un sistema chiuso.'),
        ('diventano più antiche', 'Meno figli significa un’età apparente minore.'),
        ('restano concordanti ma più antiche', 'I due orologi reagiscono in modo diverso alla perdita.'),
        ('diventano negative', 'L’età apparente resta positiva.'),
    ],
)

m(
    'pb16-zircone',
    'lo zircone',
    [k('zircone')],
    'base',
    70,
    [v('a', 4370, 4410, 2)],
    ['abs(a)'],
    '1',
    '0',
    'Un granello di zircone delle Jack Hills ha \\({{a}}\\) milioni di anni e un rapporto \\(^{18}\\mathrm O/^{16}\\mathrm O\\) un poco più alto di quello degli zirconi del mantello. Che cosa suggerisce?',
    'Lo zircone è resistente e conserva l’età della sua cristallizzazione. L’ossigeno pesante indica un magma con materiale alterato in precedenza da acqua liquida a bassa temperatura: acqua e forse crosta esistevano già fra 4,4 e 4,3 miliardi di anni fa.',
    choices=[
        ('che esisteva già acqua liquida sulla Terra', None),
        ('che lo zircone viene da Marte', 'Gli zirconi delle Jack Hills sono terrestri.'),
        ('che esisteva già la vita', 'L’ossigeno pesante indica acqua, senza dire nulla della vita.'),
        ('che la Terra non si era ancora formata', 'La Terra si formò circa 4,5 miliardi di anni fa.'),
        ('che lo zircone è stato contaminato', 'Il rapporto è una proprietà del magma originario.'),
    ],
)

m(
    'pb16-calendario',
    'la scala dei tempi geologici',
    [k('scala dei tempi')],
    'base',
    80,
    [v('t', 100, 4500, 10)],
    ['abs(t)'],
    '365*(4567-t)/4567',
    'risposta-365*(4567-t)/4567',
    'In un calendario in cui la storia del Sistema solare, 4567 milioni di anni, dura 365 giorni, in quale giorno cade un evento di \\({{t}}\\) milioni di anni fa?',
    'Il giorno è \\(g=365\\cdot(4567-{{t}})/4567\\simeq{{risposta|1}}\\). Ogni giorno corrisponde a circa 12,5 milioni di anni.',
    format='\\({{valore|1}}\\)',
    distractors=[
        ('365*t/4567', 'Si conta il tempo passato dalla formazione, \\(4567-t\\).'),
        ('(4567-t)/12.5/2', 'Ogni giorno vale circa 12,5 milioni di anni.'),
        ('365*(4567-t)/4567/7', 'Si chiede il giorno dell’anno.'),
        ('(4567-t)/365', 'Il rapporto va moltiplicato per 365.'),
    ],
)

m(
    'pb16-eoni',
    'gli eoni',
    [k('scala dei tempi')],
    'base',
    70,
    [v('t', 2600, 4000, 20)],
    ['abs(t)'],
    '1',
    '0',
    'Una roccia sedimentaria ha \\({{t}}\\) milioni di anni. A quale eone appartiene?',
    'L’Archeano va da 4031 a 2500 milioni di anni fa: è l’eone delle prime rocce sedimentarie e delle prime tracce di vita, con un’atmosfera priva di ossigeno.',
    choices=[
        ('Archeano', None),
        ('Adeano', 'L’Adeano finisce 4031 milioni di anni fa.'),
        ('Proterozoico', 'Il Proterozoico comincia 2500 milioni di anni fa.'),
        ('Fanerozoico', 'Il Fanerozoico comincia 538,8 milioni di anni fa.'),
        ('Cambriano', 'Il Cambriano apre il Fanerozoico, 538,8 milioni di anni fa.'),
    ],
)

R = '0.011113'
m(
    'pb16-delta',
    'il valore delta carbonio tredici',
    [k('delta carbonio'), k('rapporto isotopico')],
    'media',
    90,
    [v('r', 10700, 11200, 1)],
    ['max(0,abs((r*1e-6/' + R + '-1)*1000)-1)'],
    f'(r*1e-6/{R}-1)*1000',
    f'risposta-(r*1e-6/{R}-1)*1000',
    'Un frammento di kerogene ha rapporto \\(^{13}\\mathrm C/^{12}\\mathrm C={{r*1e-6|6}}\\). Con \\(R_\\mathrm{VPDB}=0{,}011113\\), quanto vale \\(\\delta^{13}\\mathrm C\\)?',
    'Si ha \\(\\delta^{13}\\mathrm C=(R/R_\\mathrm{VPDB}-1)\\cdot1000\\simeq{{risposta|1}}\\,‰\\). La materia organica biologica sta intorno a \\(-25\\,‰\\), i carbonati vicino a zero, il carbonio del mantello a \\(-5\\,‰\\).',
    format='\\({{valore|1}}\\,‰\\)',
    distractors=[
        (f'({R}/(r*1e-6)-1)*1000', 'Il campione sta al numeratore.'),
        (f'(r*1e-6/{R}-1)*100', 'La notazione delta è in parti per mille.'),
        (f'(r*1e-6-{R})*1e6', 'La differenza va divisa per il riferimento.'),
        ('(r*1e-6/0.011180-1)*1000', 'Il riferimento raccomandato è 0,011113.'),
    ],
)

m(
    'pb16-bilancio',
    'il bilancio degli isotopi',
    [k('frazionamento isotopico'), k('delta carbonio')],
    'media',
    100,
    [v('f', 0.10, 0.35, 0.01), v('o', -30, -20)],
    ['abs(f)'],
    '(-5-f*o)/(1-f)',
    'risposta-(-5-f*o)/(1-f)',
    'Il carbonio entra nel sistema superficiale dal mantello con \\(\\delta=-5\\,‰\\), e una frazione \\(f={{f|2}}\\) è sepolta come materia organica con \\(\\delta={{o}}\\,‰\\). Quale \\(\\delta^{13}\\mathrm C\\) hanno i carbonati sepolti?',
    'Dalla conservazione \\(-5=f\\,\\delta_\\mathrm{org}+(1-f)\\,\\delta_\\mathrm{carb}\\) si ricava \\(\\delta_\\mathrm{carb}=(-5-{{f|2}}\\cdot({{o}}))/{{1-f|2}}\\simeq{{risposta|2}}\\,‰\\). Più sepoltura organica sposta i carbonati verso valori positivi.',
    format='\\({{valore|2}}\\,‰\\)',
    distractors=[
        ('-5-f*o', 'Va divisa per la frazione dei carbonati, \\(1-f\\).'),
        ('(-5+f*o)/(1-f)', 'Il contributo organico si sottrae.'),
        ('(-5-f*o)/f', 'I carbonati sono la frazione \\(1-f\\).'),
        ('-5', 'Quello è il valore del carbonio che entra dal mantello.'),
    ],
)

m(
    'pb16-frazionamento',
    'il frazionamento isotopico',
    [k('frazionamento isotopico')],
    'base',
    70,
    [v('d', 15, 35)],
    ['abs(d)'],
    '1',
    '0',
    'La materia organica prodotta da organismi fotosintetici è più povera di carbonio-13 dei carbonati di circa \\({{d}}\\,‰\\). Perché?',
    'Il frazionamento è cinetico: l’anidride carbonica con il carbonio-12, un poco più leggera, reagisce un poco più in fretta nel sito attivo della RuBisCO, e la materia organica si arricchisce dell’isotopo leggero.',
    choices=[
        ('perché gli enzimi che fissano il carbonio preferiscono il carbonio-12', None),
        ('perché il carbonio-13 è radioattivo', 'Entrambi gli isotopi sono stabili.'),
        ('perché il carbonio-13 si trasforma in carbonio-12', 'Gli isotopi stabili non si trasformano.'),
        ('perché le rocce assorbono il carbonio-12', 'L’effetto nasce nella fissazione biologica.'),
        ('perché la vita produce carbonio-12', 'La vita seleziona gli isotopi, senza produrli.'),
    ],
)

m(
    'pb16-abiotico',
    'processi abiotici',
    [k('processo abiotico')],
    'media',
    80,
    [v('T', 150, 400, 10)],
    ['abs(T)'],
    '1',
    '0',
    'In un sistema idrotermale a \\({{T}}\\ ^\\circ\\mathrm C\\) anidride carbonica e idrogeno formano composti organici su minerali catalizzatori, con \\(\\delta^{13}\\mathrm C\\) negativi. Che cosa insegna l’esperimento?',
    'Reazioni di tipo Fischer-Tropsch producono senza vita materia organica impoverita in carbonio-13: un valore negativo di \\(\\delta^{13}\\mathrm C\\) è compatibile con la vita, e da solo resta lontano da una dimostrazione.',
    choices=[
        ('che un \\(\\delta^{13}\\mathrm C\\) negativo può nascere senza vita', None),
        ('che ogni \\(\\delta^{13}\\mathrm C\\) negativo prova la vita', 'Il processo è abiotico.'),
        ('che la vita è nata in quel sistema', 'L’esperimento è di laboratorio e senza organismi.'),
        ('che gli isotopi sono inutili per cercare la vita', 'Restano utili, insieme ad altre prove.'),
        ('che i carbonati sono organici', 'I carbonati sono carbonio inorganico.'),
    ],
)

m(
    'pb16-stromatoliti',
    'le stromatoliti',
    [k('stromatolite')],
    'media',
    80,
    [v('n', 3, 9), v('L', 2, 20)],
    ['abs(n)'],
    '1',
    '0',
    'In un affioramento lungo \\({{L}}\\ \\mathrm{km}\\), di 3,43 miliardi di anni, si riconoscono \\({{n}}\\) tipi di stromatoliti. Quale osservazione sostiene meglio la loro origine biologica?',
    'Forme simili alle stromatoliti possono nascere per precipitazione chimica. L’argomento più forte è l’associazione fra forma e ambiente: tipi diversi distribuiti in modo ordinato secondo la profondità, come nelle scogliere microbiche recenti.',
    choices=[
        ('la distribuzione ordinata dei tipi secondo l’ambiente', None),
        ('la forma a cupola', 'Una cupola può formarsi anche senza vita.'),
        ('le lamine perfettamente regolari', 'La regolarità da sola è compatibile con la precipitazione chimica.'),
        ('l’età molto antica', 'L’età non dice nulla sull’origine.'),
        ('il colore scuro', 'Il colore dipende dalla composizione e dalla storia della roccia.'),
    ],
)

m(
    'pb16-microfossili',
    'i microfossili e i loro imitatori',
    [k('microfossile')],
    'media',
    80,
    [v('n', 3, 15), v('l', 5, 60, 5)],
    ['abs(n)'],
    '1',
    '0',
    'Nella selce di Apex furono descritte \\({{n}}\\) specie di microfossili filamentosi lunghi fino a \\({{l}}\\ \\mathrm{\\mu m}\\), poi contestate. Perché riconoscere i microfossili più antichi è così difficile?',
    'Forme semplici, filamenti e sfere di pochi micrometri, si producono anche per processi minerali e idrotermali. Servono la composizione, il contesto, le strutture interne e la distribuzione: Brasier reinterpretò le strutture di Apex come prodotti abiotici.',
    choices=[
        ('perché forme semplici di pochi micrometri si formano anche senza vita', None),
        ('perché le cellule non lasciano mai tracce', 'Nelle selci le cellule possono conservarsi.'),
        ('perché i microscopi non vedono i micrometri', 'Il problema è interpretare ciò che si vede.'),
        ('perché le selci distruggono il carbonio', 'Le selci conservano materia carboniosa.'),
        ('perché i fossili antichi sono troppo grandi', 'Si tratta di strutture microscopiche.'),
    ],
)

m(
    'pb16-biomarcatori',
    'biomarcatori e contaminazione',
    [k('biomarcatore'), k('contaminazione')],
    'media',
    80,
    [v('a', 2.5, 3.5, 0.05)],
    ['abs(a)'],
    '1',
    '0',
    'In una roccia di \\({{a|2}}\\) miliardi di anni si trovano steroidi tipici degli eucarioti. Perché la scoperta va presa con cautela?',
    'I biomarcatori sono molecole tipiche di gruppi di organismi. Le rocce sono attraversate per miliardi di anni da fluidi che trasportano materia organica recente, e una piccola contaminazione basta a introdurre molecole più giovani della roccia.',
    choices=[
        ('le molecole possono essere arrivate dopo, per contaminazione', None),
        ('gli steroidi non si conservano mai', 'Molecole simili si conservano a lungo come derivati.'),
        ('gli eucarioti producono soltanto DNA', 'Gli eucarioti producono steroli nelle membrane.'),
        ('le rocce antiche non contengono carbonio', 'Molte rocce antiche contengono materia organica.'),
        ('gli steroidi sono minerali', 'Gli steroidi sono molecole organiche.'),
    ],
)

m(
    'pb16-miscela',
    'quanto pesa una contaminazione',
    [k('contaminazione')],
    'media',
    90,
    [v('a', -35, -15), v('b', -30, -20), v('c', 10, 40)],
    ['max(0,abs(a-b)-3)'],
    '(100-c)/100*a+c/100*b',
    'risposta-((100-c)/100*a+c/100*b)',
    'Un kerogene antico con \\(\\delta^{13}\\mathrm C={{a}}\\,‰\\) viene contaminato da carbonio moderno con \\(\\delta^{13}\\mathrm C={{b}}\\,‰\\), pari al \\({{c}}\\%\\) del carbonio totale. Quale valore si misura?',
    'Il valore misurato è la media pesata: \\({{1-c/100|2}}\\cdot({{a}})+{{c/100|2}}\\cdot({{b}})\\simeq{{risposta|1}}\\,‰\\). Per gli isotopi una piccola contaminazione sposta poco il valore; per i biomarcatori, invece, conta la presenza di molecole estranee.',
    format='\\({{valore|1}}\\,‰\\)',
    distractors=[
        ('(a+b)/2', 'I due contributi vanno pesati con le loro frazioni.'),
        ('c/100*a+(100-c)/100*b', 'Le frazioni sono scambiate.'),
        ('a+c/100*b', 'Il carbonio originale è la frazione \\(1-c\\).'),
        ('a', 'La contaminazione sposta il valore.'),
    ],
)

m(
    'pb16-criteri',
    'il criterio di biogenicità',
    [k('criterio di biogenicità'), k('contesto geologico')],
    'media',
    80,
    [v('a', 3.0, 4.1, 0.05)],
    ['abs(a)'],
    '1',
    '0',
    'Per una presunta traccia di vita di \\({{a|2}}\\) miliardi di anni si discute se sia biologica. Quale approccio è il più solido?',
    'Un criterio di biogenicità richiede un contesto geologico compatibile e ben datato, più linee di prova indipendenti, come forme, isotopi e molecole, e l’esclusione delle spiegazioni abiotiche plausibili.',
    choices=[
        ('contesto geologico compatibile, più prove indipendenti e spiegazioni abiotiche escluse', None),
        ('una sola misura isotopica molto negativa', 'Un singolo indizio ha spiegazioni abiotiche.'),
        ('la somiglianza della forma con un batterio attuale', 'Le forme semplici hanno molti imitatori.'),
        ('l’età più antica possibile', 'L’età è indipendente dall’origine.'),
        ('il parere dello scopritore', 'Le prove vanno valutate in modo indipendente.'),
    ],
)

m(
    'pb16-potassio',
    'la datazione potassio-argon',
    [k('datazione radiometrica'), k('nuclide figlio')],
    'alta',
    110,
    [v('x', 0.005, 0.2, 0.005)],
    ['abs(x)'],
    '1.248/ln(2)*ln(1+x/0.107)',
    'risposta-1.248/ln(2)*ln(1+x/0.107)',
    'In un minerale il rapporto fra argon-40 radiogenico e potassio-40 vale \\({{x|3}}\\). Il 10,7% dei decadimenti del potassio-40 produce argon, e il tempo di dimezzamento è 1,248 miliardi di anni. Quanti miliardi di anni ha il minerale?',
    'Il rapporto fra tutti i figli e il padre è \\({{x|3}}/0{,}107\\simeq{{x/0.107|3}}\\), e l’età \\(t=\\frac{1{,}248}{\\ln2}\\ln(1+{{x/0.107|3}})\\simeq{{risposta|3}}\\) miliardi di anni.',
    format='\\({{valore|3}}\\)',
    distractors=[
        ('1.248/ln(2)*ln(1+x)', 'Solo il 10,7% dei decadimenti produce argon: va corretto il rapporto.'),
        ('1.248/ln(2)*ln(1+x*0.107)', 'Il rapporto va diviso per 0,107.'),
        ('1.248*ln(1+x/0.107)', 'Il tempo di dimezzamento va diviso per \\(\\ln2\\).'),
        ('1.248*x/0.107', 'Serve il logaritmo di \\(1+D/P\\).'),
    ],
    avanzato=True,
)

m(
    'pb16-dadi',
    'decadimento con i dadi',
    [k('decadimento radioattivo'), k('tempo di dimezzamento')],
    'alta',
    100,
    [vs('f', [4, 6, 8, 10, 12, 20]), v('N', 50, 500, 10), v('n', 2, 10)],
    ['abs(N)'],
    'N*pow((f-1)/f,n)',
    'risposta-N*pow((f-1)/f,n)',
    'Si lanciano \\({{N}}\\) dadi a \\({{f}}\\) facce e a ogni lancio si tolgono quelli che mostrano una faccia scelta. Quanti dadi restano in media dopo \\({{n}}\\) lanci?',
    'Ogni dado sopravvive a un lancio con probabilità \\({{f-1}}/{{f}}\\): dopo \\({{n}}\\) lanci ne restano \\({{N}}\\cdot({{(f-1)/f|3}})^{ {{n}} }\\simeq{{risposta|1}}\\), come in un decadimento radioattivo con tempo di dimezzamento \\(\\ln2/\\ln({{f}}/{{f-1}})\\simeq{{ln(2)/ln(f/(f-1))|2}}\\) lanci.',
    format='\\({{valore|1}}\\)',
    distractors=[
        ('N*(1-1/f)', 'Il fattore di sopravvivenza si applica a ogni lancio.'),
        ('N*(1-pow((f-1)/f,n))', 'Quelli sono i dadi già tolti.'),
        ('N*pow(0.5,n)', 'Il dado sparisce con probabilità \\(1/f\\) a ogni lancio.'),
        ('N*pow((f-1)/f,n-1)', 'Il fattore di sopravvivenza si applica a ciascuno degli \\(n\\) lanci.'),
    ],
    avanzato=True,
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-16')
