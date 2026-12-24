# Banca di biology-07 «Miller-Urey e la sintesi prebiotica» (2.6.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('biology-07')
k = lambda *p: cerca(C, *p)
B = Banca('biology-07', 81, 'Biologia', 'base', 'Miller-Urey e la sintesi prebiotica · modelli parametrici')
m = B.modello


def sci(x, d=2):
    return '{{' + f'{x}/pow(10,floor(log10({x})))|{d}' + '}}\\cdot10^{' + '{{' + f'floor(log10({x}))' + '}}' + '}'


m(
    'pb07-oparin',
    'l’ipotesi di Oparin e Haldane',
    [k('Oparin')],
    'base',
    70,
    [v('a', 1924, 1960)],
    ['abs(a)'],
    '1',
    '0',
    'Nel \\({{a}}\\) uno studente rilegge Oparin e Haldane. Quale condizione dell’atmosfera primitiva era il punto chiave della loro ipotesi?',
    'L’atmosfera doveva essere priva di ossigeno libero e ricca di gas ridotti: l’ossigeno ossida le molecole organiche, e una «zuppa calda e diluita» si sarebbe accumulata soltanto senza di esso. Le rocce antiche confermano che l’ossigeno comparve circa 2,4 miliardi di anni fa.',
    choices=[
        ('l’assenza di ossigeno libero', None),
        ('un’atmosfera ricca di ossigeno', 'L’ossigeno distrugge le molecole organiche.'),
        ('un’atmosfera di solo elio', 'L’ipotesi parlava di metano, ammoniaca e idrogeno.'),
        ('la presenza di uno strato di ozono', 'L’ozono si forma dall’ossigeno, allora assente.'),
        ('l’assenza di acqua liquida', 'Le molecole si accumulavano negli oceani.'),
    ],
)

m(
    'pb07-glicina',
    'le rese di Miller',
    [k('esperimento di Miller')],
    'alta',
    110,
    [v('mc', 1, 50), v('f', 1.0, 3.0, 0.1)],
    ['abs(mc)'],
    'mc*12.011/16.043*f/100*75.07/24.022',
    'risposta-mc*12.011/16.043*f/100*75.07/24.022',
    'In un esperimento di tipo Miller il \\({{f|1}}\\%\\) del carbonio del metano finisce nella glicina, \\(\\mathrm{C_2H_5NO_2}\\), \\(75{,}07\\ \\mathrm{g/mol}\\). Quanti grammi di glicina si ottengono da \\({{mc}}\\ \\mathrm g\\) di metano, \\(16{,}043\\ \\mathrm{g/mol}\\)?',
    'Il carbonio del metano è \\({{mc}}\\cdot12{,}011/16{,}043\\simeq{{mc*12.011/16.043|2}}\\ \\mathrm g\\); nella glicina ne va il \\({{f|1}}\\%\\), e la glicina contiene \\(24{,}022\\ \\mathrm g\\) di carbonio ogni \\(75{,}07\\ \\mathrm g\\): \\({{risposta|2}}\\ \\mathrm g\\).',
    format='\\({{valore|2}}\\ \\mathrm g\\)',
    distractors=[
        ('mc*12.011/16.043*f/100', 'Quella è la massa del carbonio nella glicina.'),
        ('mc*f/100*75.07/24.022', 'Solo una parte della massa del metano è carbonio.'),
        ('mc*12.011/16.043*f/100*75.07/12.011', 'La glicina contiene due atomi di carbonio.'),
        ('mc*12.011/16.043*f*75.07/24.022', 'La percentuale va divisa per cento.'),
    ],
)

m(
    'pb07-miller',
    'l’esperimento del 1953',
    [k('esperimento di Miller')],
    'base',
    70,
    [v('V', 2, 12, 0.5)],
    ['abs(V)'],
    '1',
    '0',
    'In un apparecchio di Miller il pallone dei gas misura \\({{V|1}}\\ \\mathrm L\\). Che cosa rappresentano le sue parti?',
    'L’acqua bollente rappresenta l’oceano, il pallone con i gas e gli elettrodi l’atmosfera con i suoi fulmini, il condensatore la pioggia che riporta nell’oceano le molecole formate nelle scariche.',
    choices=[
        ('oceano, atmosfera con fulmini e pioggia', None),
        ('una cellula con il suo nucleo', 'L’apparecchio simula il ciclo dell’acqua di un pianeta.'),
        ('il mantello e il nucleo della Terra', 'L’apparecchio simula l’oceano e l’atmosfera.'),
        ('una sorgente idrotermale profonda', 'La sorgente di energia sono le scariche elettriche.'),
        ('una nube interstellare', 'L’apparecchio contiene acqua liquida e un’atmosfera.'),
    ],
)

m(
    'pb07-riducente',
    'atmosfera riducente',
    [k('atmosfera riducente')],
    'base',
    70,
    [v('h', 5, 40)],
    ['abs(h)'],
    '1',
    '0',
    'Un’atmosfera contiene metano, ammoniaca, vapore acqueo e il \\({{h}}\\%\\) di idrogeno. Come si classifica, e quali rese di amminoacidi dà una scarica elettrica?',
    'Idrogeno, metano e ammoniaca rendono l’atmosfera fortemente riducente, come quella scelta da Urey e Miller: le scariche producono amminoacidi pari a pochi per cento del carbonio e una grande varietà di molecole.',
    choices=[
        ('riducente, con rese alte e molte molecole diverse', None),
        ('neutra, con quasi soltanto glicina', 'Metano, ammoniaca e idrogeno sono gas ridotti.'),
        ('ossidante, senza amminoacidi', 'Manca l’ossigeno libero.'),
        ('riducente, senza alcuna molecola organica', 'Proprio questa miscela diede gli amminoacidi di Miller.'),
        ('neutra, con rese uguali a quelle del metano', 'La composizione cambia molto le rese.'),
    ],
)

m(
    'pb07-neutra',
    'atmosfera neutra',
    [k('atmosfera neutra')],
    'media',
    80,
    [v('c', 5, 60)],
    ['abs(c)'],
    '1',
    '0',
    'Una scarica attraversa un’atmosfera di azoto con il \\({{c}}\\%\\) di diossido di carbonio e poco idrogeno, sopra un’acqua tamponata con carbonato di calcio. Che cosa mostrò lo studio del 2008?',
    'Nelle miscele neutre le scariche producono nitriti e nitrati che acidificano la soluzione e ossidano i prodotti; con un tampone di carbonato di calcio, come quello fornito dalle rocce, anche queste miscele danno quantità apprezzabili di amminoacidi.',
    choices=[
        ('con il tampone si formano quantità apprezzabili di amminoacidi', None),
        ('nessuna molecola organica si forma mai', 'Anche senza tampone si formava glicina.'),
        ('si formano più amminoacidi che con il metano', 'Le rese restano più basse di quelle con il metano.'),
        ('il carbonato blocca tutte le reazioni', 'Il carbonato neutralizza l’acidità prodotta.'),
        ('l’azoto si trasforma in ossigeno', 'L’azoto forma nitriti e nitrati, che il tampone neutralizza.'),
    ],
)

AM = '(14.027*n+61.04)'
AL = '(14.027*n+15.999)'
m(
    'pb07-strecker',
    'la sintesi di Strecker',
    [k('sintesi di Strecker'), k('aldeidi')],
    'media',
    100,
    [v('n', 1, 5), v('g', 1.0, 20.0, 0.5)],
    ['abs(g)'],
    f'g*{AM}/{AL}',
    f'risposta-g*{AM}/{AL}',
    'Un’aldeide di formula \\(\\mathrm{C_{{{n}}}H_{{{2*n}}}O}\\), \\({{'
    + AL
    + '|2}}\\ \\mathrm{g/mol}\\), reagisce con ammoniaca, acido cianidrico e acqua nella sintesi di Strecker: \\(\\mathrm{RCHO+HCN+H_2O\\to}\\) amminoacido. Quanti grammi di amminoacido si ottengono al massimo da \\({{g|1}}\\ \\mathrm g\\) di aldeide?',
    'L’amminoacido ha la massa dell’aldeide più quella di HCN, \\(27{,}03\\), e dell’acqua, \\(18{,}02\\ \\mathrm{g/mol}\\): \\({{'
    + AM
    + '|2}}\\ \\mathrm{g/mol}\\). Mole per mole si ottengono \\({{risposta|2}}\\ \\mathrm g\\). La catena laterale viene dall’aldeide: la formaldeide dà la glicina.',
    format='\\({{valore|2}}\\ \\mathrm g\\)',
    distractors=[
        ('g', 'La massa cresce, perché si aggiungono HCN e acqua.'),
        (f'g*{AL}/{AM}', 'Il rapporto fra le masse molari è rovesciato.'),
        (f'g*(14.027*n+43.02)/{AL}', 'Nella sintesi entra anche una molecola d’acqua.'),
        (f'g*{AM}/27.026', 'Il rapporto si fa con la massa molare dell’aldeide.'),
    ],
)

m(
    'pb07-amminonitrile',
    'l’amminonitrile',
    [k('amminonitrile')],
    'media',
    80,
    [v('t', 2, 60, 2)],
    ['abs(t)'],
    '1',
    '0',
    'Nella sintesi di Strecker si forma dopo \\({{t}}\\) minuti un intermedio con un gruppo amminico e un gruppo nitrile, \\(\\mathrm{C{\\equiv}N}\\), sullo stesso carbonio. Che cosa lo trasforma poi in un amminoacido?',
    'L’intermedio è un amminonitrile. Nella seconda tappa, più lenta, il gruppo nitrile reagisce con due molecole d’acqua e diventa un gruppo carbossilico, liberando ammoniaca.',
    choices=[
        ('l’idrolisi del nitrile con due molecole d’acqua', None),
        ('una scarica elettrica', 'La seconda tappa è un’idrolisi in acqua.'),
        ('l’ossidazione con ossigeno', 'L’ambiente è privo di ossigeno libero.'),
        ('l’aggiunta di un’altra aldeide', 'L’aldeide è già entrata nella prima tappa.'),
        ('un enzima', 'La reazione avviene senza catalizzatori biologici.'),
    ],
)

m(
    'pb07-adenina',
    'adenina da acido cianidrico',
    [k('adenina da'), k('acido cianidrico')],
    'media',
    90,
    [v('g', 10, 200, 5), v('y', 0.5, 5.0, 0.1)],
    ['abs(g)'],
    'g*y/100',
    'risposta-g*y/100',
    'L’adenina, \\(\\mathrm{C_5H_5N_5}\\), ha la composizione di cinque molecole di HCN. Se il \\({{y|1}}\\%\\) di \\({{g}}\\ \\mathrm g\\) di acido cianidrico si trasforma in adenina, quanti grammi se ne ottengono?',
    'Cinque molecole di HCN, \\(5\\cdot27{,}03=135{,}13\\ \\mathrm{g/mol}\\), hanno la stessa massa di una molecola di adenina: la massa si conserva, e si ottengono \\({{risposta|2}}\\ \\mathrm g\\).',
    format='\\({{valore|2}}\\ \\mathrm g\\)',
    distractors=[
        ('g*y/100/5', 'Cinque molecole di HCN hanno la stessa massa di una di adenina.'),
        ('g*y/100*5', 'La massa si conserva nella reazione.'),
        ('g*y/100*135.13', 'La massa si conserva: basta la massa iniziale.'),
        ('g*y', 'La percentuale va divisa per cento.'),
    ],
)

m(
    'pb07-ghiaccio',
    'acido cianidrico nel freddo',
    [k('acido cianidrico')],
    'media',
    80,
    [v('T', -80, -5)],
    ['abs(T)'],
    '1',
    '0',
    'Una soluzione diluita di cianuro di ammonio viene conservata a \\({{T}}\\ ^\\circ\\mathrm C\\) per anni. Perché può formare adenina, che a quella diluizione in acqua liquida tiepida non si formerebbe?',
    'A basse concentrazioni HCN si idrolizza più in fretta di quanto si unisca a se stesso. Nel ghiaccio i soluti si concentrano nelle vene di liquido fra i cristalli, e il freddo rallenta la decomposizione dei prodotti: le fiale di Miller del 1972 contenevano adenina, guanina e amminoacidi.',
    choices=[
        ('il ghiaccio concentra i soluti fra i cristalli e il freddo rallenta la decomposizione', None),
        ('il freddo accelera tutte le reazioni', 'Il freddo rallenta le reazioni, e soprattutto la decomposizione.'),
        ('il ghiaccio produce scariche elettriche', 'La spiegazione è la concentrazione dei soluti.'),
        (
            'a basse temperature HCN diventa adenina in un solo passo',
            'La reazione passa per dimeri, trimeri e tetrameri.',
        ),
        ('il ghiaccio contiene ossigeno che catalizza la reazione', 'La reazione avviene senza ossigeno.'),
    ],
)

m(
    'pb07-formammide',
    'la formammide',
    [k('formammide')],
    'media',
    90,
    [v('g', 1, 200)],
    ['abs(g)'],
    'g*45.041/27.026',
    'risposta-g*45.041/27.026',
    'In acqua l’acido cianidrico, \\(27{,}026\\ \\mathrm{g/mol}\\), si idrata a formammide, \\(\\mathrm{HCONH_2}\\), \\(45{,}041\\ \\mathrm{g/mol}\\). Quanti grammi di formammide si formano al massimo da \\({{g}}\\ \\mathrm g\\) di HCN?',
    'Ogni molecola di HCN acquista una molecola d’acqua: \\({{g}}\\cdot45{,}041/27{,}026\\simeq{{risposta|1}}\\ \\mathrm g\\). La formammide può chiudere il secondo anello dell’adenina, e da sola è un solvente prebiotico studiato.',
    format='\\({{valore|1}}\\ \\mathrm g\\)',
    distractors=[
        ('g*27.026/45.041', 'Il rapporto fra le masse molari è rovesciato.'),
        ('g', 'Il prodotto incorpora una molecola d’acqua.'),
        ('g*45.041/27.026/2', 'Da una mole di HCN si forma una mole di formammide.'),
        ('g+18.015', 'Le masse si sommano mole per mole, in proporzione.'),
    ],
)

m(
    'pb07-formosio',
    'la reazione del formosio',
    [k('reazione del formosio'), k('glicolaldeide')],
    'media',
    90,
    [v('a', 1, 20), v('n', 3, 12)],
    ['abs(a)'],
    'a*pow(2,n)',
    'risposta-a*pow(2,n)',
    'Nella reazione del formosio ogni giro del ciclo autocatalitico produce due molecole di glicolaldeide al posto di una. Partendo da \\({{a}}\\ \\mathrm{\\mu mol}\\) di glicolaldeide, quante micromoli ce ne sono dopo \\({{n}}\\) giri, finché la formaldeide abbonda?',
    'A ogni giro la quantità raddoppia: \\({{a}}\\cdot2^{ {{n}} }={{risposta}}\\ \\mathrm{\\mu mol}\\). Per questo la reazione accelera finché la formaldeide si esaurisce.',
    format='\\({{valore}}\\ \\mathrm{\\mu mol}\\)',
    distractors=[
        ('a*2*n', 'La quantità raddoppia a ogni giro: cresce come una potenza.'),
        ('a*pow(2,n-1)', 'I giri sono \\(n\\), e ciascuno raddoppia la quantità.'),
        ('a*pow(2,n+1)', 'Si parte da \\(a\\) e si raddoppia \\(n\\) volte.'),
        ('a+2*n', 'La crescita è moltiplicativa.'),
    ],
)

m(
    'pb07-zuccheri',
    'il ribosio nel formosio',
    [k('reazione del formosio'), k('ribosio')],
    'base',
    70,
    [v('g', 2, 100, 2)],
    ['abs(g)'],
    '1',
    '0',
    'Da \\({{g}}\\ \\mathrm g\\) di formaldeide la reazione del formosio produce una miscela di zuccheri. Perché il risultato è deludente per l’origine dell’RNA?',
    'La miscela contiene decine di zuccheri, ramificati e lineari, nelle due forme speculari, e il ribosio ne è meno dell’uno per cento; se la reazione prosegue, gli zuccheri si trasformano in un materiale bruno e catramoso.',
    choices=[
        ('il ribosio è meno dell’uno per cento di una miscela di decine di zuccheri', None),
        ('si forma soltanto glucosio', 'Si forma una miscela di decine di zuccheri.'),
        ('si forma soltanto ribosio, ma nella forma L', 'Il ribosio è una piccola frazione, nelle due forme.'),
        ('la reazione richiede enzimi', 'La reazione avviene con idrossido di calcio, senza enzimi.'),
        ('gli zuccheri prodotti contengono azoto', 'Formaldeide e zuccheri contengono soltanto C, H e O.'),
    ],
)

m(
    'pb07-borato',
    'il borato',
    [k('borato')],
    'media',
    80,
    [v('d', 1, 30)],
    ['abs(d)'],
    '1',
    '0',
    'In un lago arido, a \\({{d}}\\ \\mathrm{km}\\) da un vulcano, l’acqua contiene borato. Che effetto ha sui prodotti della reazione del formosio?',
    'Il borato si lega al ribosio e agli altri zuccheri a cinque atomi di carbonio e li stabilizza, rallentandone la decomposizione: attenua il problema della fragilità del ribosio.',
    choices=[
        ('stabilizza il ribosio e gli altri zuccheri a cinque atomi di carbonio', None),
        ('distrugge il ribosio', 'Il borato rallenta la decomposizione.'),
        ('trasforma gli zuccheri in amminoacidi', 'Gli zuccheri sono privi di azoto.'),
        ('produce formaldeide dal diossido di carbonio', 'Il borato agisce sugli zuccheri già formati.'),
        ('rende la reazione chirale', 'Il borato stabilizza le due forme allo stesso modo.'),
    ],
)

m(
    'pb07-ribosio',
    'il ribosio, una molecola fragile',
    [k('ribosio'), k('tempo di dimezzamento')],
    'media',
    90,
    [v('h', 0.5, 5.0, 0.1)],
    ['max(0,abs(pow(0.5,h*60/73)*100-50)-3)', 'max(0,abs(pow(0.5,h)*100-100+pow(0.5,h*60/73)*100)-2)'],
    'pow(0.5,h*60/73)*100',
    'risposta-pow(0.5,h*60/73)*100',
    'A \\(100\\ ^\\circ\\mathrm C\\) e pH neutro il ribosio ha un tempo di dimezzamento di \\(73\\) minuti. Quale percentuale ne resta dopo \\({{h|1}}\\) ore?',
    'In \\({{h|1}}\\) ore passano \\({{h*60/73|2}}\\) tempi di dimezzamento: resta \\(0{,}5^{ {{h*60/73|2}} }\\), cioè il \\({{risposta|1}}\\%\\). A \\(0\\ ^\\circ\\mathrm C\\) il tempo di dimezzamento sale a 44 anni.',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('pow(0.5,h/73)*100', 'Il tempo va convertito in minuti.'),
        ('(1-h*60/73/10)*100', 'Il decadimento segue una legge esponenziale.'),
        ('100-pow(0.5,h*60/73)*100', 'Quella è la percentuale già decomposta.'),
        ('pow(0.5,h)*100', 'Il tempo di dimezzamento è di 73 minuti.'),
    ],
)

m(
    'pb07-temperatura',
    'la legge di Arrhenius e il ribosio',
    [k('legge di Arrhenius'), k('ribosio')],
    'alta',
    120,
    [v('T', 5, 90)],
    ['abs(T)'],
    '44*365.25*exp(107000/8.314*(1/(T+273.15)-1/273.15))',
    'risposta/(44*365.25*exp(107000/8.314*(1/(T+273.15)-1/273.15)))-1',
    'Il ribosio ha un tempo di dimezzamento di 44 anni a \\(0\\ ^\\circ\\mathrm C\\) e un’energia di attivazione di circa \\(107\\ \\mathrm{kJ/mol}\\). Con la legge di Arrhenius, quanti giorni dura il suo tempo di dimezzamento a \\({{T}}\\ ^\\circ\\mathrm C\\)?',
    'Il tempo di dimezzamento scala come \\(e^{E_a/(RT)}\\): \\(t_{1/2}(T)=44\\ \\mathrm{anni}\\cdot\\exp[\\frac{E_a}{R}(\\frac1T-\\frac1{273{,}15})]\\), con \\(T={{T+273.15|2}}\\ \\mathrm K\\). Si ottiene \\('
    + sci('risposta')
    + '\\) giorni.',
    format='\\(' + sci('valore') + '\\) giorni',
    distractors=[
        ('44*365.25*exp(107000/8.314*(1/T-1/273.15))', 'La temperatura va in kelvin.'),
        (
            '44*365.25*exp(-107000/8.314*(1/(T+273.15)-1/273.15))',
            'Scaldando il ribosio si decompone più in fretta, e il tempo cala.',
        ),
        ('44*365.25*exp(107/8.314*(1/(T+273.15)-1/273.15))', 'L’energia va in joule per mole.'),
        ('44*365.25*(273.15/(T+273.15))', 'La dipendenza dalla temperatura è esponenziale.'),
    ],
    avanzato=True,
)

m(
    'pb07-nucleotidi',
    'il problema dei nucleotidi',
    [k('nucleotidi')],
    'media',
    80,
    [v('a', 2009, 2030)],
    ['abs(a)'],
    '1',
    '0',
    'Nel \\({{a}}\\) una tesi riassume il lavoro di Powner, Gerland e Sutherland del 2009. Come ottennero nucleotidi pirimidinici attivati?',
    'Costruirono insieme zucchero e base a partire da cianammide, cianoacetilene, glicolaldeide, gliceraldeide e fosfato, passando per un intermedio che conteneva già il legame fra i due: senza mai formare il ribosio libero né le basi libere.',
    choices=[
        ('costruendo zucchero e base insieme, senza ribosio libero né basi libere', None),
        (
            'unendo ribosio, base e fosfato già formati',
            'Il legame con le pirimidine non si forma in acqua per condensazione.',
        ),
        ('estraendoli da un meteorite', 'Si tratta di una sintesi di laboratorio.'),
        ('con enzimi moderni', 'Lo scopo era una via senza enzimi.'),
        ('facendo scoccare scintille nel metano', 'La sintesi partiva da molecole come cianammide e cianoacetilene.'),
    ],
)

m(
    'pb07-cianosolfidica',
    'la chimica cianosolfidica',
    [k('cianosolfidica')],
    'media',
    80,
    [v('l', 200, 300, 2)],
    ['abs(l)'],
    '1',
    '0',
    'Nella chimica cianosolfidica una pozza viene illuminata con luce ultravioletta di \\({{l}}\\ \\mathrm{nm}\\). Da quali reagenti parte, e che cosa produce?',
    'Da acido cianidrico e acido solfidrico, con luce ultravioletta e sali di rame, una rete di reazioni produce insieme i precursori dei nucleotidi, di molti amminoacidi e del glicerolo-fosfato dei lipidi.',
    choices=[
        ('da HCN e acido solfidrico, i precursori di nucleotidi, amminoacidi e lipidi', None),
        ('da metano e ammoniaca, soltanto amminoacidi', 'Quella è la miscela di Miller.'),
        ('da formaldeide, soltanto zuccheri', 'Quella è la reazione del formosio.'),
        ('da glucosio, proteine complete', 'La rete parte da molecole semplicissime.'),
        ('da ossigeno e azoto, nitrati', 'La rete si basa su cianuri e solfuri.'),
    ],
)

m(
    'pb07-evaporazione',
    'cicli di bagnato e asciutto',
    [k('cicli di bagnato'), k('ambienti che concentrano')],
    'base',
    80,
    [v('c', 0.5, 20.0, 0.5), v('V1', 100, 1000, 50), v('V2', 1, 50)],
    ['abs(c)'],
    'c*V1/V2',
    'risposta-c*V1/V2',
    'Una pozza contiene \\({{V1}}\\ \\mathrm L\\) d’acqua con \\({{c|1}}\\ \\mathrm{\\mu mol/L}\\) di un amminoacido. Evaporando si riduce a \\({{V2}}\\ \\mathrm L\\), senza perdere molecole. Quale concentrazione raggiunge?',
    'Le molecole restano, il volume si riduce di \\({{V1/V2|1}}\\) volte: \\(c={{c|1}}\\cdot{{V1}}/{{V2}}\\simeq{{risposta|1}}\\ \\mathrm{\\mu mol/L}\\). I cicli di bagnato e asciutto concentrano i soluti e favoriscono le condensazioni.',
    format='\\({{valore|1}}\\ \\mathrm{\\mu mol/L}\\)',
    distractors=[
        ('c*V1/(V1-V2)', 'Il volume finale è quello rimasto dopo l’evaporazione.'),
        ('c*(V1-V2)', 'La concentrazione cresce in proporzione al rapporto dei volumi.'),
        ('c*sqrt(V1/V2)', 'La concentrazione cresce in proporzione al rapporto dei volumi.'),
        ('c*V1/V2/2', 'La quantità di soluto resta la stessa.'),
    ],
)

m(
    'pb07-stazionario',
    'il valore stazionario',
    [k('valore stazionario')],
    'media',
    90,
    [v('P', 0.1, 10.0, 0.1), v('t', 1, 100)],
    ['abs(P)'],
    'P*t/ln(2)',
    'risposta-P*t/ln(2)',
    'Una molecola viene prodotta al ritmo di \\({{P|1}}\\ \\mathrm{\\mu mol/(L\\,anno)}\\) e si decompone con un tempo di dimezzamento di \\({{t}}\\) anni. Quale concentrazione stazionaria raggiunge?',
    'Il valore stazionario è \\(c_\\infty=P\\,t_{1/2}/\\ln2\\simeq{{risposta|1}}\\ \\mathrm{\\mu mol/L}\\): raddoppiare la produzione o la stabilità ha lo stesso effetto.',
    format='\\({{valore|1}}\\ \\mathrm{\\mu mol/L}\\)',
    distractors=[
        ('P*t', 'La costante di decomposizione è \\(\\ln2/t_{1/2}\\).'),
        ('P*t*ln(2)', 'Il tempo di dimezzamento va diviso per \\(\\ln2\\).'),
        ('P*t/ln(10)', 'La costante di decomposizione è \\(\\ln2/t_{1/2}\\).'),
        ('P*t/ln(2)/2', 'La metà del valore si raggiunge dopo un tempo di dimezzamento.'),
    ],
)

m(
    'pb07-accumulo',
    'decomposizione del primo ordine',
    [k('decomposizione del primo'), k('valore stazionario')],
    'alta',
    110,
    [v('t', 5, 100, 5), v('T', 5, 200, 5)],
    ['max(0,abs(exp(-ln(2)*T/t)*100-50)-3)', 'max(0,92-(1-exp(-ln(2)*T/t))*100)'],
    '(1-exp(-ln(2)*T/t))*100',
    'risposta-(1-exp(-ln(2)*T/t))*100',
    'Con produzione costante e decomposizione del primo ordine, \\(c(t)=c_\\infty(1-e^{-kt})\\), con \\(k=\\ln2/t_{1/2}\\). Se \\(t_{1/2}={{t}}\\) anni, quale percentuale del valore stazionario si raggiunge dopo \\({{T}}\\) anni?',
    'Si ha \\(kt=\\ln2\\cdot{{T}}/{{t}}\\simeq{{ln(2)*T/t|2}}\\), e \\(1-e^{-kt}\\simeq{{risposta|1}}\\%\\). Dopo un tempo di dimezzamento si è a metà, dopo 3,32 al 90%.',
    format='\\({{valore|1}}\\%\\)',
    distractors=[
        ('exp(-ln(2)*T/t)*100', 'Quella è la frazione che manca al valore stazionario.'),
        ('(1-exp(-ln(2)*T/t))*50', 'Il valore stazionario corrisponde al cento per cento.'),
        ('(1-exp(-T/t))*100', 'La costante è \\(\\ln2/t_{1/2}\\).'),
        (
            '(1-pow(0.25,T/t))*100',
            'In un tempo di dimezzamento si percorre metà della distanza dal valore stazionario.',
        ),
    ],
    avanzato=True,
)

m(
    'pb07-dimezzamento',
    'il tempo di dimezzamento',
    [k('tempo di dimezzamento'), k('decomposizione del primo')],
    'alta',
    110,
    [vs('f', [0.5, 0.75, 0.8, 0.9, 0.95, 0.99]), v('t', 1, 100)],
    ['abs(t)'],
    't*log2(1/(1-f))',
    'risposta-t*log2(1/(1-f))',
    'Una molecola con tempo di dimezzamento di \\({{t}}\\) anni viene prodotta a ritmo costante in un lago. Dopo quanti anni la concentrazione raggiunge il \\({{f*100}}\\%\\) del valore stazionario?',
    'Serve \\(1-e^{-kt}={{f}}\\), cioè \\(2^{-t/t_{1/2}}={{1-f|2}}\\): \\(t=t_{1/2}\\log_2(1/{{1-f|2}})\\simeq{{risposta|1}}\\) anni.',
    format='\\({{valore|1}}\\) anni',
    distractors=[
        ('t*f', 'L’avvicinamento è esponenziale.'),
        ('t*ln(1/(1-f))', 'Con il tempo di dimezzamento si usa il logaritmo in base due.'),
        ('t/(1-f)', 'Il tempo dipende dal logaritmo del rapporto.'),
        ('t*log10(1/(1-f))', 'Con il tempo di dimezzamento si usa il logaritmo in base due.'),
    ],
    avanzato=True,
)

m(
    'pb07-ricambio',
    'ambienti che concentrano',
    [k('ambienti che concentrano'), k('valore stazionario')],
    'alta',
    100,
    [v('P', 0.5, 10.0, 0.5), v('t', 5, 100, 5), v('q', 0.01, 0.50, 0.01)],
    ['max(0,q*t/ln(2)-0.3)*max(0,3-q*t/ln(2))'],
    'P/(ln(2)/t+q)',
    'risposta-P/(ln(2)/t+q)',
    'Un lago riceve \\({{P|1}}\\ \\mathrm{\\mu mol/(L\\,anno)}\\) di una molecola con tempo di dimezzamento di \\({{t}}\\) anni, e un ricambio d’acqua ne porta via una frazione \\(q={{q|2}}\\) all’anno. Quale concentrazione stazionaria raggiunge?',
    'Il ricambio si somma alla decomposizione: \\(c_\\infty=P/(k+q)\\), con \\(k=\\ln2/{{t}}\\simeq{{ln(2)/t|3}}\\): \\({{risposta|1}}\\ \\mathrm{\\mu mol/L}\\).',
    format='\\({{valore|1}}\\ \\mathrm{\\mu mol/L}\\)',
    distractors=[
        ('P*t/ln(2)', 'Il ricambio porta via molecole e abbassa il valore stazionario.'),
        ('P/q', 'Va considerata anche la decomposizione.'),
        ('P*t/ln(2)+P/q', 'Le due perdite si sommano nel denominatore.'),
        ('P*t/ln(2)*q', 'Il ricambio si somma alla costante di decomposizione.'),
    ],
)

m(
    'pb07-termoforesi',
    'la termoforesi',
    [k('termoforesi')],
    'media',
    80,
    [v('dT', 5, 60)],
    ['abs(dT)'],
    '1',
    '0',
    'Una fessura stretta in una roccia porosa è attraversata da una differenza di temperatura di \\({{dT}}\\ ^\\circ\\mathrm C\\). Che cosa accade alle molecole organiche grandi disciolte nell’acqua?',
    'La convezione e la termoforesi, il moto delle molecole lungo il gradiente di temperatura, le accumulano nella parte fredda della fessura, anche di migliaia di volte.',
    choices=[
        ('si concentrano nella parte fredda della fessura', None),
        ('si concentrano nella parte calda', 'Le molecole grandi migrano verso il freddo.'),
        ('restano distribuite in modo uniforme', 'Il gradiente sposta le molecole.'),
        ('si decompongono tutte', 'Il gradiente le sposta e le concentra.'),
        ('evaporano', 'Le molecole grandi restano in soluzione.'),
    ],
)

m(
    'pb07-montmorillonite',
    'la montmorillonite',
    [k('montmorillonite')],
    'media',
    80,
    [v('n', 10, 50, 2)],
    ['abs(n)'],
    '1',
    '0',
    'Su un’argilla comune si formano catene di RNA lunghe fino a \\({{n}}\\) nucleotidi a partire da nucleotidi attivati, come negli esperimenti di Ferris del 1996. Di quale argilla si tratta, e che ruolo ha?',
    'È la montmorillonite: adsorbe le molecole organiche sulle sue superfici, le concentra e catalizza la polimerizzazione dei nucleotidi attivati.',
    choices=[
        ('montmorillonite, che adsorbe i nucleotidi e ne catalizza la polimerizzazione', None),
        ('calcite, che rende chirali le catene', 'Le catene di Ferris si formarono sulla montmorillonite.'),
        ('quarzo, che fornisce fosfato', 'Il quarzo è silice, priva di fosfato.'),
        ('ghiaccio, che concentra i soluti', 'Il ghiaccio non è un’argilla.'),
        ('magnetite, che produce idrogeno', 'L’argilla di Ferris è la montmorillonite.'),
    ],
)

m(
    'pb07-freddo',
    'il vantaggio del freddo',
    [k('legge di Arrhenius')],
    'alta',
    110,
    [v('Ea', 60, 130, 2), v('T', 15, 60)],
    ['abs(T)'],
    'exp(Ea*1000/8.314*(1/273.15-1/(T+273.15)))',
    'risposta-exp(Ea*1000/8.314*(1/273.15-1/(T+273.15)))',
    'Una molecola si decompone con energia di attivazione di \\({{Ea}}\\ \\mathrm{kJ/mol}\\). Quante volte più a lungo vive a \\(0\\ ^\\circ\\mathrm C\\) che a \\({{T}}\\ ^\\circ\\mathrm C\\)?',
    'Il rapporto dei tempi di dimezzamento è \\(\\exp[\\frac{E_a}{R}(\\frac1{273{,}15}-\\frac1{ {{T+273.15|2}} })]\\simeq{{risposta|1}}\\). Per il ribosio, con 107 kJ/mol, il freddo allunga la vita di cinquanta volte rispetto a 25 °C.',
    format='\\({{valore|1}}\\)',
    distractors=[
        ('exp(Ea/8.314*(1/273.15-1/(T+273.15)))', 'L’energia va in joule per mole.'),
        ('(T+273.15)/273.15', 'La dipendenza dalla temperatura è esponenziale.'),
        (
            'exp(Ea*1000/8.314*(1/273.15-1/(T+273.15)))/2',
            'Il rapporto dei tempi è il rapporto delle costanti, senza fattori.',
        ),
        ('Ea*1000/8.314*(1/273.15-1/(T+273.15))', 'Il rapporto è l’esponenziale di questo numero.'),
    ],
    avanzato=True,
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('biology-07')
