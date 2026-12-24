# Banca di chemistry-09 «Forze intermolecolari» (2.4.0).
# La legge r^-6 di London e la solubilità lungo una serie omologa vengono da approfondimento ed esercizi avanzati.
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('chemistry-09')
k = lambda *p: cerca(C, *p)

B = Banca('chemistry-09', 58, 'Chimica', 'base', 'Forze intermolecolari · modelli parametrici')
m = B.modello


def pulito(x):
    """Vale zero quando x ha più di tre decimali: le alternative restano leggibili."""
    return f'1-min(1,abs(({x})*1000-round(({x})*1000))*1000000)'


m(
    'pc09-intra-inter',
    'forze dentro e fra le molecole',
    [k('forze intramolecolari')],
    'base',
    70,
    [v('H', 15, 45, 1), v('E', 400, 480, 10)],
    ['abs(H)'],
    '1',
    '0',
    'Per far bollire una mole di un liquido molecolare servono \\({{H}}\\ \\mathrm{kJ}\\); per spezzare un legame covalente della sua molecola ne servono circa \\({{E}}\\ \\mathrm{kJ/mol}\\). Che cosa si rompe durante l’ebollizione?',
    'Il vapore contiene le stesse molecole del liquido: l’ebollizione vince le attrazioni fra le molecole, molto più deboli dei legami covalenti che tengono insieme ogni molecola.',
    choices=[
        ('le attrazioni fra le molecole, che restano intatte', None),
        (
            'i legami covalenti dentro le molecole',
            'Servirebbero circa \\({{E}}\\ \\mathrm{kJ/mol}\\) per legame, molto più dei \\({{H}}\\ \\mathrm{kJ}\\) misurati.',
        ),
        ('un legame covalente su due', 'Il vapore è fatto delle stesse molecole del liquido.'),
        ('i nuclei degli atomi', 'Le energie nucleari sono milioni di volte maggiori.'),
        (
            'niente: l’energia serve soltanto a scaldare il liquido',
            'Alla temperatura di ebollizione l’energia fornita separa le molecole a temperatura costante.',
        ),
    ],
)

m(
    'pc09-polarizzabilita',
    'forze di dispersione e polarizzabilità',
    [k('polarizzabilità')],
    'base',
    80,
    [v('M1', 30, 80, 2), v('dM', 60, 180, 10)],
    ['abs(M1)'],
    '1',
    '0',
    'Due sostanze apolari hanno molecole di massa molare \\({{M1}}\\) e \\({{M1+dM}}\\ \\mathrm{g/mol}\\). Quale bolle a temperatura più alta, e perché?',
    'La molecola più grande ha più elettroni, distribuiti in una nube più ampia e più facile da deformare: è più polarizzabile, e le forze di dispersione fra le sue molecole sono più intense.',
    choices=[
        ('quella di massa \\({{M1+dM}}\\ \\mathrm{g/mol}\\), più polarizzabile', None),
        (
            'quella di massa \\({{M1}}\\ \\mathrm{g/mol}\\), più leggera',
            'Una molecola più piccola ha meno elettroni e forze di dispersione più deboli.',
        ),
        (
            'bollono alla stessa temperatura, perché sono entrambe apolari',
            'Anche fra molecole apolari agiscono forze di dispersione, che crescono con la polarizzabilità.',
        ),
        (
            'quella di massa \\({{M1+dM}}\\ \\mathrm{g/mol}\\), perché ha un dipolo permanente',
            'Le molecole sono apolari: conta la polarizzabilità.',
        ),
        (
            'quella di massa \\({{M1}}\\ \\mathrm{g/mol}\\), perché si muove più in fretta',
            'A pari temperatura conta l’intensità delle attrazioni.',
        ),
    ],
)

m(
    'pc09-london',
    'legge di London',
    [k('forze di dispersione')],
    'alta',
    100,
    [vs('f', [2, 3, 4, 5, 10]), v('ctx', 1, 5)],
    ['abs(ctx)'],
    'pow(f,6)',
    'risposta-pow(f,6)',
    'L’energia di dispersione fra due atomi va come \\(1/r^6\\). Di quante volte diminuisce se la distanza diventa \\({{f}}\\) volte più grande (esempio \\({{ctx}}\\))?',
    'Il fattore è \\({{f}}^6={{risposta}}\\): l’attrazione di dispersione si spegne in fretta con la distanza.',
    format='\\({{valore}}\\)',
    distractors=[
        ('pow(f,3)', 'Il cubo vale per l’energia fra due dipoli permanenti allineati.'),
        ('pow(f,2)', 'La distanza entra con l’esponente sei.'),
        ('6*f', 'La distanza entra con la sesta potenza, invece di un fattore sei.'),
        ('pow(f,12)', 'La dodicesima potenza descrive la repulsione a corta distanza.'),
    ],
    avanzato=True,
)

m(
    'pc09-forma',
    'forma e superficie di contatto',
    [k('superficie di contatto')],
    'base',
    80,
    [v('T1', 28, 40), v('dT', 12, 30, 2)],
    ['abs(T1)'],
    '1',
    '0',
    'Due isomeri con la stessa formula bruta sono apolari: quello a catena lineare bolle a \\({{T1}}\\ ^\\circ\\mathrm{C}\\), quello molto ramificato, quasi sferico, a \\({{T1-dT}}\\ ^\\circ\\mathrm{C}\\). Come si spiega la differenza?',
    'Le molecole allungate si affiancano lungo tutta la catena, con una grande superficie di contatto: le forze di dispersione sono più intense che fra molecole compatte, che si toccano in pochi punti.',
    choices=[
        ('la molecola lineare offre più superficie di contatto alle vicine', None),
        (
            'la molecola ramificata ha più elettroni',
            'Gli isomeri hanno gli stessi atomi e quindi gli stessi elettroni.',
        ),
        ('la molecola lineare forma legami a idrogeno', 'Le molecole sono apolari e senza idrogeni legati a N, O o F.'),
        ('la molecola ramificata ha massa maggiore', 'Gli isomeri hanno la stessa massa.'),
        ('la molecola lineare ha un dipolo permanente', 'Entrambe le molecole sono apolari.'),
    ],
)

DEN = 46656
m(
    'pc09-dipoli',
    'attrazioni fra dipoli',
    [k('dipoli permanenti')],
    'media',
    100,
    [v('a', 2, 5), v('b', 2, 3), v('ctx', 1, 3)],
    ['abs(a)'],
    'a*a/(b*b*b)',
    'risposta*b*b*b-a*a',
    'L’energia di due dipoli allineati vale \\(E=-2\\mu^2/(4\\pi\\varepsilon_0 r^3)\\). Di quale fattore cambia se il momento dipolare diventa \\({{a}}\\) volte più grande e la distanza \\({{b}}\\) volte più grande (esempio \\({{ctx}}\\))?',
    'Il momento entra al quadrato e la distanza al cubo: il fattore è \\({{a}}^2/{{b}}^3='
    + '{{frac(a*a,b*b*b)}}'
    + '\\).',
    format='\\({{frac(round(valore*' + str(DEN) + '),' + str(DEN) + ')}}\\)',
    distractors=[
        ('a/(b*b*b)', 'Il momento dipolare entra al quadrato: \\(\\mu^2\\).'),
        ('a*a/(b*b)', 'La distanza entra al cubo.'),
        ('a*a/pow(b,6)', 'La sesta potenza vale per le forze di dispersione.'),
        ('a*a*b*b*b', 'L’energia diminuisce quando la distanza cresce.'),
    ],
)

m(
    'pc09-legami-idrogeno',
    'legame a idrogeno',
    [k('legame a idrogeno')],
    'media',
    100,
    [v('h', 1, 4), v('p', 1, 4), v('ctx', 1, 3)],
    ['abs(ctx)'],
    'min(h,p)',
    'risposta-min(h,p)',
    'Una molecola (esempio \\({{ctx}}\\)) ha atomi di idrogeno legati a ossigeno o azoto, \\({{h}}\\), e coppie solitarie su ossigeno o azoto, \\({{p}}\\). Nel liquido puro ogni legame a idrogeno unisce un idrogeno di una molecola a una coppia solitaria di un’altra. Quanti legami a idrogeno per molecola si possono formare al massimo, in media?',
    'Ogni legame richiede un donatore e un accettore, e ogni molecola ne offre \\({{h}}\\) e \\({{p}}\\). In tutto il liquido i legami sono limitati dal più scarso dei due: \\({{risposta}}\\) per molecola.',
    format='\\({{valore}}\\)',
    distractors=[
        ('h+p', 'Quelle sono le partecipazioni di una molecola; ogni legame è condiviso fra due.'),
        ('0', 'Gli idrogeni legati a ossigeno o azoto si legano alle coppie solitarie delle molecole vicine.'),
        ('h*p', 'I donatori e gli accettori si accoppiano uno a uno.'),
        ('2*min(h,p)', 'Ogni legame unisce due molecole e va contato una volta.'),
    ],
)

m(
    'pc09-ghiaccio-legami',
    'energia del legame a idrogeno nel ghiaccio',
    [k('legame a idrogeno'), k('struttura del ghiaccio')],
    'media',
    100,
    [v('H', 40, 64), v('ctx', 1, 2)],
    ['abs(H)'],
    'H/2',
    'risposta-H/2',
    'Nel ghiaccio (esempio \\({{ctx}}\\)) ogni molecola partecipa a quattro legami a idrogeno, ciascuno condiviso con una vicina. L’entalpia di sublimazione vale \\({{H}}\\ \\mathrm{kJ/mol}\\). Quanto vale, in prima stima, un legame a idrogeno?',
    'Quattro partecipazioni per molecola, ciascuna metà di un legame, fanno due legami per molecola: \\({{H}}/2={{risposta}}\\ \\mathrm{kJ/mol}\\), una stima per eccesso perché la sublimazione vince anche le forze di dispersione.',
    format='\\({{valore}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('H/4', 'Ogni legame è condiviso fra due molecole: per molecola i legami sono due.'),
        ('H', 'La sublimazione rompe due legami per molecola.'),
        ('2*H', 'L’entalpia si divide per il numero di legami.'),
        ('4*H', 'L’entalpia si divide per il numero di legami.'),
    ],
)

m(
    'pc09-ghiaccio-volume',
    'densità del ghiaccio',
    [k('struttura del ghiaccio')],
    'media',
    100,
    [v('n', 2, 40)],
    ['abs(n)'],
    '2*n',
    'risposta-2*n',
    'Una bottiglia contiene \\({{23*n}}\\ \\mathrm{g}\\) di acqua, di densità \\(1{,}00\\ \\mathrm{g/cm^3}\\). L’acqua gela e il ghiaccio ha densità \\(0{,}92\\ \\mathrm{g/cm^3}\\). Di quanto aumenta il volume?',
    'Il ghiaccio occupa \\({{23*n}}/0{,}92={{25*n}}\\ \\mathrm{cm^3}\\), l’acqua \\({{23*n}}\\ \\mathrm{cm^3}\\): l’aumento è di \\({{risposta}}\\ \\mathrm{cm^3}\\). La rete tetraedrica dei legami a idrogeno lascia molto spazio vuoto.',
    format='\\({{valore}}\\ \\mathrm{cm^3}\\)',
    distractors=[
        ('25*n', 'Quello è il volume del ghiaccio; si chiede l’aumento.'),
        ('23*n', 'Quello è il volume dell’acqua.'),
        ('-2*n', 'Il ghiaccio è meno denso dell’acqua: il volume aumenta.'),
        ('4*n', 'L’aumento è la differenza fra \\({{25*n}}\\) e \\({{23*n}}\\) centimetri cubi.'),
    ],
)

m(
    'pc09-idratazione',
    'attrazioni fra ioni e dipoli',
    [k('ioni e dipoli')],
    'media',
    90,
    [v('z', 1, 2), v('dz', 1, 2), v('r', 60, 120, 10), v('dr', 20, 60, 10)],
    ['abs(z)'],
    '1',
    '0',
    'Quale di questi cationi ha l’idratazione più esotermica, cioè attrae più fortemente le molecole d’acqua?',
    'L’attrazione fra uno ione e le estremità negative delle molecole d’acqua cresce con la carica dello ione e diminuisce con il suo raggio: vince lo ione più carico e più piccolo.',
    choices=[
        ('carica \\({{z+dz}}\\), raggio \\({{r}}\\ \\mathrm{pm}\\)', None),
        (
            'carica \\({{z}}\\), raggio \\({{r}}\\ \\mathrm{pm}\\)',
            'A parità di raggio attrae di più lo ione più carico.',
        ),
        (
            'carica \\({{z+dz}}\\), raggio \\({{r+dr}}\\ \\mathrm{pm}\\)',
            'A parità di carica attrae di più lo ione più piccolo.',
        ),
        ('carica \\({{z}}\\), raggio \\({{r+dr}}\\ \\mathrm{pm}\\)', 'Questo ione ha carica minore e raggio maggiore.'),
        (
            'carica \\({{z}}\\), raggio \\({{r+2*dr}}\\ \\mathrm{pm}\\)',
            'Questo ione ha carica minore e raggio maggiore.',
        ),
    ],
)

m(
    'pc09-orientamento',
    'idratazione',
    [k('ioni e dipoli'), k('solubilità')],
    'base',
    70,
    [v('z', 1, 3), v('r', 50, 180, 10)],
    ['abs(z)'],
    '1',
    '0',
    'Un catione di carica \\({{z}}\\) e raggio \\({{r}}\\ \\mathrm{pm}\\) passa in soluzione acquosa. Come si dispongono le molecole d’acqua più vicine?',
    'L’ossigeno porta la carica parziale negativa della molecola d’acqua, e si rivolge verso il catione; gli idrogeni, positivi, guardano verso l’esterno.',
    choices=[
        ('con l’ossigeno rivolto verso il catione', None),
        (
            'con gli idrogeni rivolti verso il catione',
            'Gli idrogeni portano la carica parziale positiva, respinta dal catione.',
        ),
        ('a caso, perché l’acqua è neutra', 'L’acqua è neutra ma polare, e i suoi dipoli si orientano.'),
        ('legate al catione con legami covalenti', 'L’attrazione fra ione e dipolo è elettrostatica.'),
        (
            'lontane dal catione, che resta circondato dal vuoto',
            'Le molecole polari circondano lo ione e ne stabilizzano la carica.',
        ),
    ],
)

m(
    'pc09-ebollizione',
    'confronto delle forze',
    [k('temperature di ebollizione'), k('dipoli permanenti')],
    'base',
    80,
    [v('M', 30, 120, 2)],
    ['abs(M)'],
    '1',
    '0',
    'Tre sostanze hanno massa molare di circa \\({{M}}\\ \\mathrm{g/mol}\\). La prima è apolare; la seconda è polare, senza idrogeni legati a N, O o F; la terza ha gruppi O-H. Quale ha la temperatura di ebollizione più alta?',
    'A massa simile le forze di dispersione si equivalgono; il dipolo permanente aggiunge attrazione, e i legami a idrogeno ancora di più. Bolle più in alto la terza.',
    choices=[
        ('la terza, che forma legami a idrogeno', None),
        ('la prima, perché apolare', 'Le molecole apolari hanno soltanto forze di dispersione.'),
        ('la seconda, perché polare', 'I legami a idrogeno della terza sono più intensi delle attrazioni fra dipoli.'),
        (
            'tutte alla stessa temperatura, perché hanno la stessa massa',
            'A parità di massa contano i dipoli e i legami a idrogeno.',
        ),
        ('la prima e la seconda insieme, prima della terza', 'Si chiede quale bolle più in alto.'),
    ],
)

m(
    'pc09-trouton',
    'regola di Trouton',
    [k('regola di Trouton')],
    'media',
    90,
    [v('T', 280, 450, 5)],
    ['abs(T)'],
    '0.088*T',
    'risposta-0.088*T',
    'Un liquido apolare bolle a \\({{T}}\\ \\mathrm{K}\\). Quanto vale la sua entalpia di vaporizzazione secondo la regola di Trouton, con \\(88\\ \\mathrm{J/(mol\\,K)}\\)?',
    'La regola dà \\(\\Delta_\\mathrm{vap}H\\simeq88\\cdot{{T}}\\ \\mathrm{J/mol}={{risposta}}\\ \\mathrm{kJ/mol}\\).',
    format='\\({{valore}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('88*T', 'Il prodotto è in joule alla mole e va portato in kilojoule.'),
        ('0.088*(T-273)', 'La regola usa la temperatura assoluta.'),
        ('0.11*T', 'Un rapporto di circa 110 spetta ai liquidi con legami a idrogeno.'),
        ('0.0088*T', 'Il rapporto vale 88 joule alla mole per kelvin.'),
    ],
)

m(
    'pc09-trouton-ordine',
    'regola di Trouton',
    [k('regola di Trouton'), k('legame a idrogeno')],
    'media',
    90,
    [v('r', 105, 112), v('T', 300, 400, 10)],
    ['abs(T)'],
    '1',
    '0',
    'Un liquido bolle a \\({{T}}\\ \\mathrm{K}\\) con entalpia di vaporizzazione di \\({{r*T/1000}}\\ \\mathrm{kJ/mol}\\). Che cosa suggerisce il rapporto fra le due grandezze?',
    'Il rapporto vale \\({{r}}\\ \\mathrm{J/(mol\\,K)}\\), più degli 85-88 della regola di Trouton: il liquido è ordinato dai legami a idrogeno, e vaporizzando perde anche quell’ordine.',
    choices=[
        ('il liquido è ordinato da legami a idrogeno', None),
        (
            'il liquido segue la regola di Trouton come un liquido apolare',
            'Il rapporto è di \\({{r}}\\ \\mathrm{J/(mol\\,K)}\\), sopra gli 85-88 tipici.',
        ),
        (
            'il liquido bolle a temperatura molto bassa, come il metano',
            'Le sostanze che bollono molto in basso hanno rapporti minori.',
        ),
        ('il vapore contiene molecole spezzate', 'La vaporizzazione separa le molecole senza spezzarle.'),
        (
            'il dato è sbagliato, perché il rapporto vale sempre 88',
            'La regola è empirica e ha eccezioni con un significato fisico.',
        ),
    ],
)

m(
    'pc09-capillarita',
    'capillarità',
    [k('capillarità')],
    'media',
    110,
    [
        vs('g', [0.02, 0.024, 0.032, 0.04, 0.048, 0.064, 0.072, 0.08]),
        vs('rho', [800, 1000]),
        vs('r', [0.1, 0.2, 0.5, 1]),
    ],
    ['abs(g)'],
    '2*g*10000/(rho*r)',
    'risposta*rho*r-2*g*10000',
    'Un liquido bagna completamente il vetro e ha tensione superficiale \\({{g}}\\ \\mathrm{N/m}\\) e densità \\({{rho}}\\ \\mathrm{kg/m^3}\\). A che altezza sale in un tubo di raggio \\({{r}}\\ \\mathrm{mm}\\), con \\(h=2\\gamma/(\\rho g r)\\) e \\(g=10\\ \\mathrm{m/s^2}\\)?',
    'Con il raggio in metri, \\(h=2\\cdot{{g}}/({{rho}}\\cdot10\\cdot{{r/1000}})\\ \\mathrm{m}\\), cioè \\({{risposta}}\\ \\mathrm{cm}\\).',
    format='\\({{valore}}\\ \\mathrm{cm}\\)',
    distractors=[
        ('g*10000/(rho*r)', 'Nella formula c’è il fattore due.'),
        ('4*g*10000/(rho*r)', 'Il fattore è due, una volta.'),
        ('2*g*1000/(rho*r)', 'Un metro vale cento centimetri.'),
        ('2*g*100000/(rho*r)', 'Un metro vale cento centimetri.'),
    ],
)

m(
    'pc09-viscosita',
    'viscosità',
    [k('viscosità')],
    'base',
    70,
    [v('T1', 5, 25), v('dT', 20, 50, 5)],
    ['abs(dT)'],
    '1',
    '0',
    'Un vasetto di miele passa da \\({{T1}}\\ ^\\circ\\mathrm{C}\\) a \\({{T1+dT}}\\ ^\\circ\\mathrm{C}\\). Che cosa accade alla sua viscosità?',
    'L’agitazione termica aiuta le molecole a superare le attrazioni delle vicine: la viscosità diminuisce rapidamente con la temperatura, e il miele scaldato scorre meglio.',
    choices=[
        ('diminuisce, perché l’agitazione termica aiuta le molecole a scorrere', None),
        (
            'aumenta, perché le molecole si muovono di più',
            'Il moto più vivace aiuta le molecole a scivolare le une sulle altre.',
        ),
        ('resta uguale, perché le molecole sono le stesse', 'La viscosità dipende dalla temperatura.'),
        ('diminuisce, perché le molecole si spezzano', 'Le molecole restano intatte.'),
        ('aumenta, perché si formano nuovi legami a idrogeno', 'Scaldando, i legami a idrogeno si rompono più spesso.'),
    ],
)

m(
    'pc09-simile',
    'solubilità e regola del simile',
    [k('regola del simile')],
    'base',
    70,
    [v('V', 50, 600, 25)],
    ['abs(V)'],
    '1',
    '0',
    'In \\({{V}}\\ \\mathrm{mL}\\) di esano, un solvente apolare, si prova a sciogliere un piccolo campione. Quale sostanza si scioglie meglio?',
    'Il simile scioglie il simile: un solvente apolare scioglie le sostanze apolari, con le quali scambia forze di dispersione simili a quelle che perde.',
    choices=[
        ('lo iodio, apolare', None),
        ('il cloruro di sodio, ionico', 'Gli ioni restano legati nel reticolo: l’esano non li stabilizza.'),
        ('il glucosio, ricco di gruppi O-H', 'I suoi legami a idrogeno lo legano ad altre molecole polari.'),
        ('il solfato di rame, ionico', 'Gli ioni non trovano nell’esano dipoli da cui farsi circondare.'),
        ('il saccarosio, ricco di gruppi O-H', 'Lo zucchero si scioglie nei solventi polari.'),
    ],
)

m(
    'pc09-serie',
    'solubilità lungo una serie omologa',
    [k('regola del simile')],
    'alta',
    110,
    [vs('s1', [8, 10, 12, 16, 20, 24, 32, 40, 48, 60, 64, 80, 96, 120]), vs('f', [2, 4, 5]), v('d', 1, 3)],
    [pulito('s1/pow(f,d)'), pulito('s1/(f*d)')],
    's1/pow(f,d)',
    'risposta*pow(f,d)-s1',
    'In una serie di alcoli ogni gruppo \\(\\mathrm{CH_2}\\) aggiunto riduce di circa \\({{f}}\\) volte la solubilità in acqua. Se un alcol scioglie \\({{s1}}\\ \\mathrm{g}\\) in \\(100\\ \\mathrm{g}\\) di acqua, quanti grammi scioglie quello con \\({{d}}\\) gruppi in più?',
    'Ogni gruppo divide per \\({{f}}\\): \\({{s1}}/{{f}}^{{{d}}}={{risposta}}\\ \\mathrm{g}\\). La catena apolare costringe l’acqua a riorganizzare i suoi legami a idrogeno.',
    format='\\({{valore}}\\ \\mathrm{g}\\)',
    distractors=[
        ('s1/(f*d)', 'I fattori si moltiplicano gruppo dopo gruppo: \\(f^d\\).'),
        ('s1*pow(f,d)', 'La catena apolare più lunga riduce la solubilità.'),
        ('s1/f', 'Ogni gruppo aggiunto divide di nuovo.'),
        ('s1-f*d', 'Il fattore divide la solubilità, invece di sottrarsi.'),
    ],
    avanzato=True,
)

m(
    'pc09-micelle',
    'micelle e membrane',
    [k('micelle')],
    'base',
    70,
    [v('n', 10, 20), v('ctx', 1, 3)],
    ['abs(n)'],
    '1',
    '0',
    'Una molecola di sapone ha una testa ionica e una coda di \\({{n}}\\) atomi di carbonio (esempio \\({{ctx}}\\)). Come si dispongono molte di queste molecole in acqua?',
    'Le code apolari sfuggono all’acqua e si raccolgono al centro di una sfera, la micella; le teste ioniche restano all’esterno, a contatto con l’acqua. Allo stesso modo i fosfolipidi formano il doppio strato delle membrane.',
    choices=[
        ('in sfere con le code all’interno e le teste verso l’acqua', None),
        (
            'in sfere con le teste all’interno e le code verso l’acqua',
            'Le code apolari sono quelle che sfuggono all’acqua.',
        ),
        (
            'disperse una per una, ciascuna circondata dall’acqua',
            'Le code apolari costano energia all’acqua che le circonda, e si raggruppano.',
        ),
        ('legate fra loro con legami covalenti fra le code', 'Le code si attraggono con forze di dispersione.'),
        ('in uno strato sul fondo del recipiente', 'Le molecole si organizzano dentro la soluzione.'),
    ],
)

m(
    'pc09-mole',
    'energia per coppia ed energia per mole',
    [k('confronto con RT')],
    'media',
    90,
    [v('x', 1.0, 9.9, 0.1)],
    ['abs(x)'],
    '0.6*x',
    'risposta-0.6*x',
    'L’attrazione fra due molecole vale \\({{x}}\\cdot10^{-21}\\ \\mathrm{J}\\) per coppia. Quanto vale per una mole di coppie, con \\(N_A\\simeq6{,}0\\cdot10^{23}\\)?',
    'Si moltiplica per la costante di Avogadro: \\({{x}}\\cdot10^{-21}\\cdot6{,}0\\cdot10^{23}={{600*x}}\\ \\mathrm{J/mol}={{risposta}}\\ \\mathrm{kJ/mol}\\).',
    format='\\({{valore}}\\ \\mathrm{kJ/mol}\\)',
    distractors=[
        ('600*x', 'Quel valore è in joule alla mole.'),
        ('6*x', 'Il prodotto delle potenze di dieci vale \\(10^2\\).'),
        ('0.06*x', 'Il prodotto delle potenze di dieci vale \\(10^2\\).'),
        ('x', 'Il valore per coppia va moltiplicato per la costante di Avogadro.'),
    ],
)

m(
    'pc09-rt',
    'energia termica e confronto con RT',
    [k('confronto con RT')],
    'media',
    90,
    [v('E', 0.4, 1.8, 0.1), v('T', 250, 400, 10)],
    ['abs(T)'],
    '1',
    '0',
    'Due atomi di un gas nobile si attraggono con un’energia di \\({{E}}\\ \\mathrm{kJ/mol}\\). A \\({{T}}\\ \\mathrm{K}\\) l’energia termica \\(RT\\) vale \\({{0.00831*T|2}}\\ \\mathrm{kJ/mol}\\). Che cosa accade alle coppie di atomi?',
    'L’attrazione è minore dell’energia termica: gli urti separano continuamente le coppie, e la sostanza resta un gas.',
    choices=[
        ('gli urti le separano continuamente, e la sostanza resta un gas', None),
        ('restano unite stabilmente, e la sostanza condensa', 'Servirebbe un’attrazione grande rispetto a \\(RT\\).'),
        (
            'formano molecole biatomiche con un legame covalente',
            'L’attrazione di dispersione è molto più debole di un legame covalente.',
        ),
        ('si respingono, perché gli atomi sono neutri', 'Fra atomi neutri agiscono forze di dispersione attrattive.'),
        ('restano unite soltanto sopra \\({{T}}\\ \\mathrm{K}\\)', 'Scaldando l’agitazione termica cresce.'),
    ],
)

m(
    'pc09-ordini',
    'ordini di grandezza',
    [k('ordini di grandezza')],
    'media',
    90,
    [v('E', 0.5, 50, 0.5)],
    ['abs(E)'],
    'floor(log10(E*1000/6.02e23))',
    'risposta-floor(log10(E*1000/6.02e23))',
    'Un’attrazione intermolecolare vale \\({{E}}\\ \\mathrm{kJ/mol}\\). Qual è l’ordine di grandezza, in joule, dell’energia per una sola coppia di molecole?',
    'Si porta in joule e si divide per la costante di Avogadro: \\({{E}}\\cdot10^3/6{,}02\\cdot10^{23}\\) è dell’ordine di \\(10^{{{risposta}}}\\ \\mathrm{J}\\).',
    format='\\(10^{{{valore}}}\\ \\mathrm{J}\\)',
    distractors=[
        ('floor(log10(E*1000/6.02e23))+1', 'Il conto va rifatto con l’energia data.'),
        ('floor(log10(E*1000/6.02e23))-1', 'Il conto va rifatto con l’energia data.'),
        ('floor(log10(E/6.02e23))', 'I kilojoule vanno portati in joule.'),
        ('floor(log10(E*1000))', 'Quella è l’energia di una mole di coppie.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('chemistry-09')
